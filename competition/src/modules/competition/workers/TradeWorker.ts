import logger from '@/common/logger/logger';
import RankCaculated from '@/common/types/RankCaculated';
import rankRepository from '@/repositories/RankRepository';
import competitionService from '@/services/CompetitionService';

import { Competitions } from '../../../databases/mysql/competition_production/entities/Competitions';
import tradeTrackingService from '../services/TradeTrackingService';
import { BaseWorker } from './BaseWorker';

// Group Trade ID, memberID # nhau
export class TradeWorker extends BaseWorker {
  async processCompetition(competition: Competitions): Promise<RankCaculated[]> {
    logger.info(`Processing Trade competition ${competition.id}`);
    const splitMarketIds = competition.marketIds?.split(',') ?? [];

    const timeStartCaculateRank = await competitionService.getTimeStartCaculateRank(competition);

    const users = await tradeTrackingService.getAllUsers(
      timeStartCaculateRank,
      competition.endDate,
      competition.currencyId,
      splitMarketIds,
    );

    if (users.length > 0) {
      logger.info(
        `Users found for competition Trades with Id: ${competition.id}, CurrencyId: ${competition.currencyId}, with records: ${users.length}`,
      );
      const oldRanks = await rankRepository.getRanks(competition.id);
      await competitionService.changeToUpdating(competition.id);
      const usersCaculated = tradeTrackingService.calculateRanks(users, oldRanks);
      await tradeTrackingService.updateRank(usersCaculated, competition.id);
      await competitionService.changeToUpdated(competition.id);

      return usersCaculated;
    } else {
      logger.warn(
        `No users found for update rank competition Trades with ${competition.id}, ${competition.currencyId}`,
      );
      return [];
    }
  }
}
