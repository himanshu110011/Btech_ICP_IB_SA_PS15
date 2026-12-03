import dotenv from 'dotenv';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

// Fix __dirname for ES modules
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// Load .env from the server directory (works even if you run from root)
dotenv.config({ path: path.resolve(__dirname, '../.env') });

// Dynamic imports ensure dotenv runs BEFORE the app and config load
const { default: app } = await import('./app.js');
const { connectDatabase } = await import('./config/database.js');
const { env } = await import('./config/env.js');

async function start() {
  try {
    await connectDatabase();
    app.listen(env.PORT, () => {
      console.log(`Angaar Labs API listening on port ${env.PORT}`);
    });
  } catch (error) {
    console.error('Server startup failed:', error.message);
    process.exit(1);
  }
}

start();