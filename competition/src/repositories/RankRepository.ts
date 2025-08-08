import { Decimal } from 'decimal.js';

import { CURRENT_TIMESTAMP } from '@/common/constants/currentTime';
import Precision from '@/common/enum/Precision';
import logger from '@/common/logger/logger';
import { Ranks } from '@/databases/mysql/competition_production/entities/Ranks';

class RankRepository {
  async findRank(competition_id: string, member_id: number) {
    return Ranks.findOne({
      where: {
        competitionId: competition_id,
        memberId: member_id,
      },
    });
  }

  async createRank(competition_id: string, member_id: number, newRank: number, newVolume: Decimal) {
    try {
      const rank = Ranks.create({
        competitionId: competition_id,
        memberId: member_id,
        rank: newRank,
        volume: newVolume.toFixed(Precision.DEFAULT, Decimal.ROUND_DOWN),
      });

      const savedRank = await Ranks.save(rank);

      if (!savedRank) {
        throw new Error('Failed to save rank');
      }
      return savedRank;
    } catch (error) {
      logger.error(
        `Failed to create rank: ${error instanceof Error ? error.message : String(error)}`,
      );
      throw error;
    }
  }

  async updateRank(
    competition_id: string,
    member_id: number,
    newRank: number,
    newVolume: Decimal,
    previousRank: number,
    previousVolume: Decimal,
  ) {
    const { affected } = await Ranks.update(
      {
        competitionId: competition_id,
        memberId: member_id,
      },
      {
        rank: newRank,
        volume: newVolume.toFixed(Precision.DEFAULT, Decimal.ROUND_DOWN),
        previousRank: previousRank,
        previousVolume: previousVolume.toFixed(Precision.DEFAULT, Decimal.ROUND_DOWN),
        updatedAt: CURRENT_TIMESTAMP(),
      },
    );
    if (affected === 0) {
      logger.error(`Rank not found for update ${competition_id} ${member_id}`);
      throw new Error(`Rank not found for update ${competition_id} ${member_id}`);
    }
  }
  getRanks(competition_id: string) {
    return Ranks.find({
      where: {
        competitionId: competition_id,
      },
    });
  }

  async upsertRank(rank: Ranks) {
    return await Ranks.upsert(
      {
        ...rank,
        updatedAt: new Date(),
        createdAt: new Date(),
      },
      {
        skipUpdateIfNoValuesChanged: true,
        conflictPaths: ['competitionId', 'memberId'],
      },
    );
  }
}

const rankRepository = new RankRepository();

export default rankRepository;
