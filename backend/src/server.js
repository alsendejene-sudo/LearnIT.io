import app from './app.js';
import { env, validateEnv } from './config/env.js';

try {
  validateEnv();
  app.listen(env.port, () => {
    console.log(`LangoLearning API listening on http://localhost:${env.port}`);
  });
} catch (error) {
  console.error(`Server startup failed: ${error.message}`);
  process.exit(1);
}
