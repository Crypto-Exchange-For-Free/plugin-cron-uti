import { EntitySubscriberInterface, EventSubscriber, InsertEvent } from 'typeorm';

import logger from '@/common/logger/logger';
import { Competitions } from '@/databases/mysql/competition_production/entities/Competitions';

@EventSubscriber()
export class CompetitionSubscriber implements EntitySubscriberInterface<Competitions> {
  private onNewCompetitionCallback: ((competition: Competitions) => Promise<void>) | null = null;

  constructor() {
    logger.info('CompetitionSubscriber initialized');
  }

  listenTo() {
    return Competitions;
  }

  setOnNewCompetitionCallback(callback: (competition: Competitions) => Promise<void>) {
    this.onNewCompetitionCallback = callback;
    logger.info('New competition callback set');
  }

  async afterInsert(event: InsertEvent<Competitions>) {
    try {
      const competition = event.entity;
      logger.info(`New competition detected: ${competition.id}`);

      if (this.onNewCompetitionCallback) {
        await this.onNewCompetitionCallback(competition);
        logger.info(`Successfully processed new competition: ${competition.id}`);
      } else {
        logger.warn('No callback set for new competition processing');
      }
    } catch (error) {
      logger.error(
        `Failed to process new competition: ${
          error instanceof Error ? error.message : String(error)
        }`,
      );
    }
  }
}
