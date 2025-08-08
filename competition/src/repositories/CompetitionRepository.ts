import { FindOneOptions, LessThanOrEqual, MoreThanOrEqual } from 'typeorm';

import { State } from '@/common/enum/State';
import { Awards } from '@/databases/mysql/competition_production/entities/Awards';
import { Competitions } from '@/databases/mysql/competition_production/entities/Competitions';

export class CompetitionRepository {
  async findActive(): Promise<Competitions[]> {
    const now = new Date();
    return await Competitions.find({
      where: {
        startDate: LessThanOrEqual(now),
        isFinished: State.IS_NOT_FINISHED,
      },
    });
  }

  async updateIsFinished(competition_id: string) {
    await Competitions.update({ id: competition_id }, { isFinished: State.IS_FINISHED });
  }

  async changeStatusUpdate(competition_id: string, isUpdating: number, dateUpdate: Date) {
    await (isUpdating
      ? Competitions.update({ id: competition_id }, { isUpdating, endUpdatedAt: dateUpdate })
      : Competitions.update({ id: competition_id }, { isUpdating, startUpdatedAt: dateUpdate }));
  }

  async findByBetweenDate(startDate: Date, endDate: Date): Promise<Competitions[]> {
    return Competitions.find({
      where: {
        startDate: LessThanOrEqual(startDate),
        endDate: MoreThanOrEqual(endDate),
      },
    });
  }
  async findById(id: string, options?: FindOneOptions<Competitions>): Promise<Competitions | null> {
    return Competitions.findOne({ where: { id }, ...options });
  }

  async isCompetitionActive(competition: Competitions): Promise<boolean> {
    const now = new Date();
    return competition.startDate <= now && competition.endDate > now;
  }

  async findActiveByType(type: 'stake' | 'deposit' | 'trade'): Promise<Competitions[]> {
    const now = new Date();
    return Competitions.find({
      where: {
        type,
        startDate: LessThanOrEqual(now),
        endDate: MoreThanOrEqual(now),
      },
    });
  }

  async getAwards(competitionId: string) {
    return await Awards.find({
      where: {
        competitionId: competitionId,
      },
    });
  }
}

const competitionRepository = new CompetitionRepository();

export default competitionRepository;
