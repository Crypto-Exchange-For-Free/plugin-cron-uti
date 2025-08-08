import RankCaculated from '@/common/types/RankCaculated';

import { Competitions } from '../../../databases/mysql/competition_production/entities/Competitions';
import { BaseWorker } from './BaseWorker';

export class StakeWorker extends BaseWorker {
  processCompetition(competition: Competitions): Promise<RankCaculated[]> {
    return Promise.resolve([]);
  }

  addCompetition(competition: Competitions): Promise<void> {
    return Promise.resolve();
  }

  removeCompetition(competitionId: string): Promise<void> {
    return Promise.resolve();
  }
}
