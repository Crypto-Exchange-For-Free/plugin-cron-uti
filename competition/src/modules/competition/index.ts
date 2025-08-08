import mysqlDatabase from '@/databases/connect/mysqlDatabase';

import { CompetitionCronjob } from './CompetitionCronjob';

let competitionCronjob: CompetitionCronjob;

export const initializeCompetitionCronjobs = async () => {
  try {
    await mysqlDatabase.connect();
    competitionCronjob = new CompetitionCronjob();
    await competitionCronjob.startCronjobs();
  } catch (error) {
    console.error('Failed to initialize competition cronjobs:', error);
    throw error;
  }
};

export const stopCompetitionCronjobs = async () => {
  // TODO: Implement cleanup logic if needed
  console.log('Competition cronjobs stopped');
};
