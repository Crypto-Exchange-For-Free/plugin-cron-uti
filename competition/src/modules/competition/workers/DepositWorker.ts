import logger from '@/common/logger/logger';
import RankCaculated from '@/common/types/RankCaculated';
import depositTrackingService from '@/modules/competition/services/DepositTrackingService';
import rankRepository from '@/repositories/RankRepository';
import competitionService from '@/services/CompetitionService';

import { Competitions } from '../../../databases/mysql/competition_production/entities/Competitions';
import { BaseWorker } from './BaseWorker';

export class DepositWorker extends BaseWorker {
  async processCompetition(competition: Competitions): Promise<RankCaculated[]> {
    logger.info(`Processing Deposit Worker competition ${competition.id}`);
    const timeStartCaculateRank = await competitionService.getTimeStartCaculateRank(competition);
    logger.info(
      `Time start caculate Deposit ${timeStartCaculateRank.toTimeString()}, competitionId: ${
        competition.id
      }`,
    );
    const users = await depositTrackingService.getAllUsers(
      timeStartCaculateRank,
      competition.endDate,
      competition.currencyId,
    );

    if (users.length > 0) {
      logger.info(
        `Users found for competition ${competition.id}, type: ${competition.type} : ${users.length}`,
      );
      const oldRanks = await rankRepository.getRanks(competition.id);
      await competitionService.changeToUpdating(competition.id);
      const usersCaculated = depositTrackingService.calculateRanks(users, oldRanks);
      await depositTrackingService.updateRank(usersCaculated, competition.id);
      await competitionService.changeToUpdated(competition.id);

      return usersCaculated;
    }
    logger.warn(`No users found for competition ${competition.id}, type: ${competition.type}`);
    return [];
  }
}
