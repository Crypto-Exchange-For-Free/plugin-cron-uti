import { Decimal } from 'decimal.js';
import { isEmpty, sortBy } from 'lodash';

import Precision from '@/common/enum/Precision';
import { getNonUpdatedRanks } from '@/common/helpers/getNonUpdatedRanks';
import logger from '@/common/logger/logger';
import RankCaculated from '@/common/types/RankCaculated';
import { Ranks } from '@/databases/mysql/competition_production/entities/Ranks';
import { TradeOrders } from '@/databases/mysql/profit_production/entities/TradeOrders';
import profitRepository from '@/repositories/ProfitRepository';
import rankService from '@/services/RankService';

type TempRank = {
  memberId: number;
  totalVolume: Decimal;
};
export class TradeTrackingService {
  async updateRank(users: RankCaculated[], competition_id: string) {
    const updateRankWithPromise = users.map(async (rankCaculated) => {
      const rank = await rankService.updateRank(competition_id, rankCaculated);
      return {
        ...rankCaculated,
        rank,
      };
    });
    await Promise.all(updateRankWithPromise);
  }

  calculateRanks(usersUpdate: TradeOrders[], oldRanks: Ranks[]): RankCaculated[] {
    // Get ranks that don't have corresponding users in the current update
    const ranksNonUpdated = getNonUpdatedRanks(usersUpdate, oldRanks);

    const usersCaculated: Record<string, RankCaculated> = {};

    // Helper function to get or initialize user rank data
    const initializeUserRank = (memberId: string | number): RankCaculated => {
      if (!usersCaculated[memberId]) {
        const currentRank = oldRanks.find((rank) => rank.memberId === Number(memberId));
        usersCaculated[memberId] = {
          memberId: Number(memberId),
          oldVolume: currentRank?.volume ?? '0',
          newVolume: currentRank?.volume ?? '0',
          previousRank: currentRank?.rank ?? 0,
          rank: 0,
        };
      }
      return usersCaculated[memberId];
    };

    // Calculate new volume for each user
    for (const user of usersUpdate) {
      const { makerId, takerId, tradeAmount, takerUid, makerUid } = user;

      if (!isEmpty(makerUid)) {
        const makerData = initializeUserRank(makerId);
        makerData.newVolume = new Decimal(makerData.newVolume)
          .plus(new Decimal(tradeAmount))
          .toFixed(Precision.DEFAULT, Decimal.ROUND_DOWN);
      }

      if (!isEmpty(takerUid)) {
        const takerData = initializeUserRank(takerId);
        takerData.newVolume = new Decimal(takerData.newVolume)
          .plus(new Decimal(tradeAmount))
          .toFixed(Precision.DEFAULT, Decimal.ROUND_DOWN);
      }
    }

    // Get all users and ranks
    const usersMap = Object.values(usersCaculated);

    const allRanks = [...usersMap, ...ranksNonUpdated];

    const usersSorted = sortBy(
      allRanks,
      (item: RankCaculated) => -new Decimal(item.newVolume).toNumber(),
    );

    // Assign ranks based on sorted position
    return usersSorted.map((user: RankCaculated, index) => ({
      ...user,
      rank: index + 1,
    }));
  }
  async getAllUsers(startDate: Date, endDate: Date, currencyId: string, marketsId: string[]) {
    if (marketsId.length === 0) {
      logger.warn(`No marketsId found for competition ${currencyId}`);
      return [];
    }
    return await profitRepository.findAllUsersTrade(startDate, endDate, currencyId, marketsId);
  }
}

const tradeTrackingService = new TradeTrackingService();
export default tradeTrackingService;
