import RankCaculated from '@/common/types/RankCaculated';
import { Ranks } from '@/databases/mysql/competition_production/entities/Ranks';
import rankRepository from '@/repositories/RankRepository';

class RankService {
  async updateRank(competition_id: string, rankCaculated: RankCaculated) {
    const newRank = new Ranks();
    newRank.competitionId = competition_id;
    newRank.memberId = rankCaculated.memberId;
    newRank.rank = rankCaculated.rank;
    newRank.volume = rankCaculated.newVolume;
    newRank.previousVolume = rankCaculated.oldVolume;
    newRank.previousRank = rankCaculated.previousRank ?? null;

    await rankRepository.upsertRank(newRank);
  }
}

const rankService = new RankService();

export default rankService;
