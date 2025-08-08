import competitionRepository from '@/repositories/CompetitionRepository';

import logger from '../common/logger/logger';
import { Competitions } from '../databases/mysql/competition_production/entities/Competitions';

export class CompetitionService {
  async getActiveCompetitions(): Promise<Competitions[]> {
    try {
      logger.debug('getActiveCompetitions');
      const competitions = await competitionRepository.findActive();
      logger.info(`Found ${competitions.length} active competitions`);
      return competitions;
    } catch (error) {
      logger.error(
        `Failed to get active competitions: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
      throw error;
    }
  }

  async updateIsFinished(competitionId: string) {
    return await competitionRepository.updateIsFinished(competitionId);
  }

  async getActiveCompetitionsByType(type: 'stake' | 'deposit' | 'trade'): Promise<Competitions[]> {
    return competitionRepository.findActiveByType(type);
  }

  async getCompetition(id: string): Promise<Competitions | null> {
    try {
      return await competitionRepository.findById(id);
    } catch (error) {
      logger.error(
        `Failed to get competition by id: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
      throw error;
    }
  }

  async changeToUpdating(competitionId: string) {
    return await competitionRepository.changeStatusUpdate(competitionId, 1, new Date());
  }

  async changeToUpdated(competitionId: string) {
    return await competitionRepository.changeStatusUpdate(competitionId, 0, new Date());
  }

  async getTimeStartCaculateRank(competition: Competitions) {
    if (!competition) {
      throw new Error('Competition not found');
    }
    if (competition.startUpdatedAt) {
      return competition.startUpdatedAt;
    }
    return competition.startDate;
  }

  async getAwards(competitionId: string) {
    return await competitionRepository.getAwards(competitionId);
  }
}

const competitionService = new CompetitionService();
export default competitionService;
