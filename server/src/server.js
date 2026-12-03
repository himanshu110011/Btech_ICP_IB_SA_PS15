import { connectDatabase } from './config/database.js';
import { env, validateEnv } from './config/env.js';
import app from './app.js';

async function startServer() {
  validateEnv();
  await connectDatabase();
  app.listen(env.port, () => {
    console.log(`Angaar Labs API listening on port ${env.port}.`);
  });
}

startServer().catch((error) => {
  console.error('Unable to start the Angaar Labs API:', error);
  process.exitCode = 1;
});
