import 'dotenv/config';
import "./services/agents/index.ts";
import app from './app';
import { env } from './config/env';

const server = app.listen(env.PORT, () => {
  console.log(`Server listening on port ${env.PORT} (${env.NODE_ENV})`);
});


function gracefulShutdown(signal: string): void {
  console.log(`${signal} received. Shutting down gracefully.`);
  server.close(() => {
    console.log('HTTP server closed.');
    process.exit(0);
  });

  const forceShutdown = setTimeout(() => {
    console.error('Forced shutdown after timeout.');
    process.exit(1);
  }, 10000);

  forceShutdown.unref();
}

process.on('SIGTERM', () => gracefulShutdown('SIGTERM'));
process.on('SIGINT', () => gracefulShutdown('SIGINT'));
