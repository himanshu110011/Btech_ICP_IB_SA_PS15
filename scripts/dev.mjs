import { spawn, spawnSync } from 'node:child_process';
import fs from 'node:fs';
import net from 'node:net';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');
const serverEnvPath = path.join(rootDir, 'server', '.env');
const mongoDataDir = path.join(rootDir, 'server', '.mongodb-data');

function readMongoUri() {
  if (process.env.MONGODB_URI) return process.env.MONGODB_URI;
  if (!fs.existsSync(serverEnvPath)) return '';
  const content = fs.readFileSync(serverEnvPath, 'utf8');
  const match = content.match(/^MONGODB_URI=(.*)$/m);
  return match ? match[1].trim() : '';
}

function isLocalMongoPort(uri) {
  if (!uri) return false;
  return /^mongodb:\/\/(?:127\.0\.0\.1|localhost):27017(?:\/|$|\?)/i.test(uri);
}

function isPortOpen(port, host = '127.0.0.1') {
  return new Promise((resolve) => {
    const socket = net.connect({ port, host });
    socket.once('connect', () => {
      socket.destroy();
      resolve(true);
    });
    socket.once('error', () => resolve(false));
    socket.setTimeout(1000, () => {
      socket.destroy();
      resolve(false);
    });
  });
}

function findMongodBinary() {
  const pathLookup = spawnSync(process.platform === 'win32' ? 'where' : 'which', ['mongod'], {
    encoding: 'utf8',
  });
  if (pathLookup.status === 0 && pathLookup.stdout.trim()) {
    return pathLookup.stdout.trim().split(/\r?\n/)[0];
  }

  const cacheDir = path.join(os.homedir(), '.cache', 'mongodb-binaries');
  if (fs.existsSync(cacheDir)) {
    const entries = fs
      .readdirSync(cacheDir)
      .filter((name) => /^mongod/i.test(name))
      .sort()
      .reverse();
    if (entries.length > 0) {
      return path.join(cacheDir, entries[0]);
    }
  }

  if (process.platform === 'win32') {
    const programFilesMongo = 'C:\\Program Files\\MongoDB\\Server';
    if (fs.existsSync(programFilesMongo)) {
      const versions = fs.readdirSync(programFilesMongo).sort().reverse();
      for (const version of versions) {
        const candidate = path.join(programFilesMongo, version, 'bin', 'mongod.exe');
        if (fs.existsSync(candidate)) return candidate;
      }
    }
  }

  return null;
}

async function waitForPort(port, timeoutMs = 15000) {
  const startedAt = Date.now();
  while (Date.now() - startedAt < timeoutMs) {
    if (await isPortOpen(port)) return true;
    await new Promise((resolve) => setTimeout(resolve, 250));
  }
  return false;
}

function killProcessTree(child) {
  if (!child || child.killed || !child.pid) return;
  if (process.platform === 'win32') {
    spawnSync('taskkill', ['/pid', String(child.pid), '/T', '/F'], { stdio: 'ignore' });
  } else {
    child.kill('SIGTERM');
  }
}

async function ensureLocalMongo(children) {
  const mongoUri = readMongoUri();
  if (!isLocalMongoPort(mongoUri)) return;
  if (await isPortOpen(27017)) {
    console.log('[dev] Using existing MongoDB on 127.0.0.1:27017.');
    return;
  }

  const mongodBin = findMongodBinary();
  if (!mongodBin) {
    console.warn(
      '[dev] MongoDB is not running on 127.0.0.1:27017 and no local mongod binary was found.'
    );
    return;
  }

  fs.mkdirSync(mongoDataDir, { recursive: true });
  console.log(`[dev] Starting local MongoDB (${path.basename(mongodBin)})...`);
  const mongod = spawn(
    mongodBin,
    ['--dbpath', mongoDataDir, '--port', '27017', '--bind_ip', '127.0.0.1'],
    { cwd: rootDir, stdio: 'ignore' }
  );
  children.push(mongod);

  const ready = await waitForPort(27017);
  if (!ready) {
    throw new Error('Timed out waiting for local MongoDB to start on port 27017.');
  }
  console.log('[dev] Local MongoDB ready on 127.0.0.1:27017.');
}

function startNpmDev(prefix) {
  if (process.platform === 'win32') {
    return spawn('cmd.exe', ['/d', '/s', '/c', `npm run dev --prefix ${prefix}`], {
      cwd: rootDir,
      stdio: 'inherit',
    });
  }
  return spawn('npm', ['run', 'dev', '--prefix', prefix], {
    cwd: rootDir,
    stdio: 'inherit',
  });
}

async function main() {
  const children = [];
  let shuttingDown = false;

  const shutdown = (exitCode = 0) => {
    if (shuttingDown) return;
    shuttingDown = true;
    for (const child of children) {
      killProcessTree(child);
    }
    process.exit(exitCode);
  };

  process.on('SIGINT', () => shutdown(0));
  process.on('SIGTERM', () => shutdown(0));

  await ensureLocalMongo(children);

  const server = startNpmDev('server');
  const client = startNpmDev('client');
  children.push(server, client);

  const onChildExit = (name) => (code) => {
    if (!shuttingDown) {
      console.error(`[dev] ${name} exited with code ${code ?? 0}. Stopping remaining processes...`);
      shutdown(code ?? 1);
    }
  };

  server.on('exit', onChildExit('server'));
  client.on('exit', onChildExit('client'));
}

main().catch((error) => {
  console.error('[dev] Failed to start:', error);
  process.exit(1);
});
