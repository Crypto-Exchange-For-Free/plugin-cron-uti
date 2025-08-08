import { initializeCompetitionCronjobs } from './modules/competition';

process.on('uncaughtException', (error) => {
  console.error('UNCAUGHT EXCEPTION! 💥 Shutting down...');
  console.error(error.name, error.message);
  console.error(error.stack);
  process.exit(1);
});

process.on('unhandledRejection', (error) => {
  console.error('UNHANDLED REJECTION! 💥 Shutting down...');
  console.error(error);
  process.exit(1);
});

initializeCompetitionCronjobs().catch((error) => {
  console.error('Failed to initialize competition cronjobs:');
  console.error(error.name, error.message);
  console.error(error.stack);
  process.exit(1);
});
