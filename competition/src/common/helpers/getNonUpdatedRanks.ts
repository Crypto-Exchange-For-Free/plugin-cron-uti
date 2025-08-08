import RankCaculated from '@/common/types/RankCaculated';
import { Ranks } from '@/databases/mysql/competition_production/entities/Ranks';
import { Deposits } from '@/databases/mysql/peatio_production/entities/Deposits';
import { TradeOrders } from '@/databases/mysql/profit_production/entities/TradeOrders';
import { TradeTracking } from '@/databases/mysql/profit_production/entities/TradeTracking';

/**
 * Type representing user entities that can be used for rank calculations
 */

/**
 * Gets ranks that don't have corresponding users in the current update
 * Works with Deposits or TradeTracking objects
 *
 * @param users Array of Deposits or TradeTracking objects
 * @param oldRanks Previous ranks to filter from
 * @returns Array of non-updated ranks formatted as RankCaculated objects
 */

const isDeposits = (usersUpdate: Deposits[] | TradeOrders[]): usersUpdate is Deposits[] => {
  return usersUpdate[0] instanceof Deposits;
};

const isTradeOrders = (usersUpdate: Deposits[] | TradeOrders[]): usersUpdate is TradeOrders[] => {
  return usersUpdate[0] instanceof TradeOrders;
};

//user will create new rank when they have new deposits/trades
export const getNonUpdatedRanks = (
  usersUpdate: Deposits[] | TradeOrders[],
  oldRanks: Ranks[],
): RankCaculated[] => {
  //list user will non create new rank
  let rankFiltered: Ranks[] = [];
  if (isDeposits(usersUpdate)) {
    rankFiltered = oldRanks.filter(
      (rank) => !usersUpdate.some((user) => Number(user.memberId) === Number(rank.memberId)),
    );
  }
  if (isTradeOrders(usersUpdate)) {
    const memberIdsWillUpdate = new Set([
      ...usersUpdate.flatMap((i) => [Number(i.takerId), Number(i.makerId)]),
    ]);
    rankFiltered = oldRanks.filter((rank) => {
      const isExist = memberIdsWillUpdate.has(rank.memberId);
      return !isExist;
    });
  }
  return rankFiltered.map((rank) => ({
    memberId: rank.memberId,
    previousRank: rank.rank,
    newVolume: rank.volume,
    oldVolume: rank.volume,
    rank: rank.rank,
  }));
};
