import RankCaculated from '@/common/types/RankCaculated';
import competitionService from '@/services/CompetitionService';
import { Competitions } from '../../../databases/mysql/competition_production/entities/Competitions';
import { History } from '@/databases/mysql/competition_production/entities/History';
import historyService from '@/services/HistoryService';
import logger from '@/common/logger/logger';

export abstract class BaseWorker {
  abstract processCompetition(competition: Competitions): Promise<RankCaculated[]>;

  // UPDATE EARN COMPETITIONS
  async afterProccess(usersRank: RankCaculated[], competition: Competitions) {
    logger.info(`Start update history for compeititon ${competition.id}, type ${competition.type}`);
    const awards = await competitionService.getAwards(competition.id);
    const histories: History[] = [];
    for (const [index, award] of awards.entries()) {
      if (!usersRank[index]) {
        break;
      }
      const history = new History();
      history.competitionId = competition.id;
      history.memberId = String(usersRank[index].memberId);
      history.rank = award.rank;
      history.prize = award.prize;
      history.isSent = false;
      histories.push(history);
    }
    await historyService.save(histories);
    await competitionService.updateIsFinished(competition.id);
    logger.info(
      `finished to updated history for compeititon ${competition.id}, type ${competition.type}`,
    );
  }
}
