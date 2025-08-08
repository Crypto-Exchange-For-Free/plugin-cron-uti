import Decimal from 'decimal.js';
import { groupBy, map, sortBy } from 'lodash';

import Precision from '@/common/enum/Precision';
import { getNonUpdatedRanks } from '@/common/helpers/getNonUpdatedRanks';
import RankCaculated from '@/common/types/RankCaculated';
import { Ranks } from '@/databases/mysql/competition_production/entities/Ranks';
import { Deposits } from '@/databases/mysql/peatio_production/entities/Deposits';
import depositRepository from '@/repositories/DepositRepository';

import rankService from '../../../services/RankService';

export class DepositTrackingService {
  async getAllUsers(startDate: Date, endDate: Date, currencyId: string) {
    return await depositRepository.findAllUsersDeposit(startDate, endDate, currencyId);
  }

  calculateRanks(users: Deposits[], oldRanks: Ranks[]): RankCaculated[] {
    const ranksNonUpdated = getNonUpdatedRanks(users, oldRanks);

    const groupedUsers = groupBy(users, (deposit) => `${deposit.memberId}-${deposit.currencyId}`);

    const groupedAndSum = map(groupedUsers, (deposits, key) => {
      const [memberId] = key.split('-');
      const memberIdNum = Number(memberId);

      const oldRankEntry = oldRanks.find((rank) => rank.memberId === memberIdNum);
      const oldVolume = new Decimal(oldRankEntry?.volume ?? 0);
      const oldRank = oldRankEntry?.rank;

      const totalVolume = deposits.reduce(
        (sum, deposit) => sum.plus(new Decimal(deposit.amount)),
        oldVolume,
      );

      return {
        memberId: memberIdNum,
        previousRank: oldRank,
        newVolume: totalVolume.toFixed(Precision.DEFAULT, Decimal.ROUND_DOWN),
        oldVolume: oldVolume.toFixed(Precision.DEFAULT, Decimal.ROUND_DOWN),
      };
    });

    const allRanks = [...groupedAndSum, ...ranksNonUpdated];

    const usersSorted = sortBy(allRanks, (item) => -new Decimal(item.newVolume).toNumber());

    return usersSorted.map((user, index) => ({
      ...user,
      rank: index + 1,
    }));
  }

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
}

const depositTrackingService = new DepositTrackingService();
export default depositTrackingService;
