import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { validate } from 'class-validator';
import { toNumber } from 'lodash';
import { Config } from 'src/shared/database/referral_production/entities/Config';
import { Connections } from 'src/shared/database/referral_production/entities/Connections';
import { Distribution } from 'src/shared/database/referral_production/entities/Distribution';
import { RewardConfig } from 'src/shared/database/referral_production/entities/RewardConfig';
import { RewardHistory } from 'src/shared/database/referral_production/entities/RewardHistory';
import { TrashDistribution } from 'src/shared/database/referral_production/entities/TrashDistribution';
import { Repository } from 'typeorm';

const COMMISSION_CONFIG_KEY = 'commission-config-key';

@Injectable()
export class ReferralService {
  constructor(
    @InjectRepository(Config, 'referralConnection')
    private readonly commisionConfigRepository: Repository<Config>,
    @InjectRepository(Connections, 'referralConnection')
    private readonly referralConnectionRepository: Repository<Connections>,
    @InjectRepository(Distribution, 'referralConnection')
    private readonly distributionRepository: Repository<Distribution>,
    @InjectRepository(RewardConfig, 'referralConnection')
    private readonly rewardConfigRepository: Repository<RewardConfig>,
    @InjectRepository(RewardHistory, 'referralConnection')
    private readonly rewardHistoriesRepository: Repository<RewardHistory>,
    @InjectRepository(TrashDistribution, 'referralConnection')
    private readonly trashDistributionRepository: Repository<TrashDistribution>,
  ) {}

  async getCommissionConfig() {
    const config = await this.commisionConfigRepository.findOne({
      where: { id: COMMISSION_CONFIG_KEY },
    });

    if (!config) {
      throw new Error('Commission config not found');
    }

    if (
      toNumber(config.commissionRate) < 0 ||
      toNumber(config.commissionRate) > 1
    ) {
      throw new Error('Commission rate is invalid');
    }

    return config;
  }

  getReferralConnections() {
    return this.referralConnectionRepository.find();
  }

  async getYesterdaysDistributions(status?: 'waiting' | 'finished') {
    const fromDate = new Date();
    fromDate.setDate(fromDate.getDate() - 1);
    fromDate.setHours(0, 0, 0, 0);

    const toDate = new Date();
    toDate.setDate(toDate.getDate() - 1);
    toDate.setHours(23, 59, 59, 999);

    return this.distributionRepository
      .createQueryBuilder('distribution')
      .where('distribution.createdAt >= :fromDate', { fromDate })
      .andWhere('distribution.createdAt <= :toDate', { toDate })
      .andWhere(status ? 'distribution.status = :status' : '1=1', {
        status,
      })
      .getMany();
  }

  async getTodayDistributions(status?: 'waiting' | 'finished') {
    const fromDate = new Date();
    fromDate.setHours(0, 0, 0, 0);

    return this.distributionRepository
      .createQueryBuilder('distribution')
      .where('distribution.createdAt >= :fromDate', { fromDate })
      .andWhere(status ? 'distribution.status = :status' : '1=1', {
        status,
      })
      .getMany();
  }

  async createDistribution(distribution: Distribution) {
    const errors = await validate(distribution);

    if (errors.length > 0) {
      throw new Error('Errors saving distribution');
    }

    return await this.distributionRepository.save(distribution);
  }

  async finishDistribution(id: string) {
    return await this.distributionRepository.update(
      {
        id,
      },
      { status: 'finished' },
    );
  }

  async createReferralConnection(referralConnection: Connections) {
    const errors = await validate(referralConnection);

    if (errors.length > 0) {
      throw new Error('Errors saving referral connection');
    }

    return await this.referralConnectionRepository.save(referralConnection);
  }

  getDistributionsInCurrentMonth() {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), 1);
    const end = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    return this.distributionRepository
      .createQueryBuilder('distribution')
      .where('distribution.createdAt >= :start', { start })
      .andWhere('distribution.createdAt <= :end', { end })
      .orderBy('distribution.tradeId', 'DESC')
      .getMany();
  }

  getRewardConfigs() {
    return this.rewardConfigRepository.find();
  }

  async createRewardHistory(history: RewardHistory) {
    const errors = await validate(history);

    if (errors.length > 0) {
      throw new Error('Errors saving reward history');
    }

    return await this.rewardHistoriesRepository.save(history);
  }

  async getDistributionsOfPreviousMonths() {
    const now = new Date();
    const end = new Date(now.getFullYear(), now.getMonth(), 0);

    return this.distributionRepository
      .createQueryBuilder('distribution')
      .where('distribution.createdAt <= :end', { end })
      .getMany();
  }

  async removeDistribution(id: string) {
    return await this.distributionRepository.delete({ id });
  }

  async createTrashDistribution(trashDistribution: TrashDistribution) {
    const errors = await validate(trashDistribution);

    if (errors.length > 0) {
      throw new Error('Errors saving trash distribution');
    }

    return await this.trashDistributionRepository.save(trashDistribution);
  }
}
