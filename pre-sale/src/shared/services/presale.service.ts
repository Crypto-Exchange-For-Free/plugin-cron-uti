import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Projects } from '../database/pre_sale_production/entities/Projects';
import { CoinBonus } from '../database/pre_sale_production/entities/CoinBonus';
import { PaymentMethods } from '../database/pre_sale_production/entities/PaymentMethods';
import { Transactions } from '../database/pre_sale_production/entities/Transactions';
import { ProjectUpdateHistory } from '../database/pre_sale_production/entities/ProjectUpdateHistory';
import { ProjectStatistics } from '../database/pre_sale_production/entities/ProjectStatistics';
import { divide, plus, times } from 'number-precision';
import { toNumber } from 'lodash';
import { BotAutoBuyConfig } from '../database/pre_sale_production/entities/BotAutoBuyConfig';

@Injectable()
export class PresaleService {
  constructor(
    @InjectRepository(Projects, 'preSaleConnection')
    private readonly projectsRepository: Repository<Projects>,
    @InjectRepository(ProjectStatistics, 'preSaleConnection')
    private readonly projectStatisticsRepository: Repository<ProjectStatistics>,
    @InjectRepository(CoinBonus, 'preSaleConnection')
    private readonly coinBonusRepository: Repository<CoinBonus>,
    @InjectRepository(PaymentMethods, 'preSaleConnection')
    private readonly paymentMethodRepository: Repository<PaymentMethods>,
    @InjectRepository(Transactions, 'preSaleConnection')
    private readonly transactionsRepository: Repository<Transactions>,
    @InjectRepository(ProjectUpdateHistory, 'preSaleConnection')
    private readonly projectUpdateHistoryRepository: Repository<ProjectUpdateHistory>,
    @InjectRepository(BotAutoBuyConfig, 'preSaleConnection')
    private readonly botAutoBuyConfigRepository: Repository<BotAutoBuyConfig>,
  ) {}

  getPurchaseAmount({ amount, pricePerToken, priceOfCurrency }) {
    return divide(times(amount, pricePerToken), priceOfCurrency);
  }

  getReceivedTokens({ amount, pricePerToken, priceOfCurrency }) {
    return divide(times(amount, priceOfCurrency), pricePerToken);
  }

  getProjects() {
    return this.projectsRepository.find({
      relations: ['paymentMethods'],
    });
  }

  updateProject(projectId: number, data: Partial<Projects>) {
    return this.projectsRepository.update(projectId, data);
  }

  updateProjectStatistics(projectId: number, data: Partial<ProjectStatistics>) {
    return this.projectStatisticsRepository.save({ projectId, ...data });
  }

  totalSold(projectId: number): Promise<{ totalSold: string }> {
    return this.transactionsRepository
      .createQueryBuilder('transactions')
      .select('SUM(transactions.amount)', 'totalSold')
      .where('transactions.project_id = :projectId', { projectId })
      .getRawOne();
  }

  async getTotalParticipations(projectId: number) {
    const { totalParticipants = 0 } = await this.transactionsRepository
      .createQueryBuilder('transactions')
      .select('COUNT(DISTINCT transactions.user_id)', 'totalParticipants')
      .where('transactions.project_id = :projectId', { projectId })
      .getRawOne();

    return totalParticipants;
  }

  async calculateBonusForAmount(projectId: number, amount: number) {
    console.log(
      'Calculating bonus for project ID',
      projectId,
      'and amount',
      amount,
    );
    // Find the matching bonus rule
    const bonusRule = await this.coinBonusRepository
      .createQueryBuilder('coin_bonus')
      .where('coin_bonus.project_id = :projectId', { projectId })
      .andWhere('coin_bonus.minAmount >= :amount', { amount })
      .andWhere('coin_bonus.maxAmount <= :amount', { amount })
      .orderBy('coin_bonus.minAmount', 'DESC') // Get the highest applicable range
      .getOne();

    if (!bonusRule) {
      return { bonus: 0, totalReceived: amount, bonusType: null }; // No bonus rule found
    }

    // Calculate bonus
    const { bonusPercentage, fixedBonus } = bonusRule;
    let bonus = 0;
    let bonusType: 'percentage' | 'fixed' = null;

    if (fixedBonus) {
      bonus = toNumber(fixedBonus);
      bonusType = 'fixed';
    } else if (bonusPercentage) {
      bonus = times(divide(toNumber(bonusPercentage), 100), amount);
      bonusType = 'percentage';
    }

    return {
      bonusDetails: bonusRule,
      bonus,
      totalReceived: plus(amount, bonus),
      bonusType,
      bonusRule,
    };
  }

  saveTransaction(data: Partial<Transactions>) {
    return this.transactionsRepository.save(data);
  }

  getActiveBotsConfig() {
    return this.botAutoBuyConfigRepository.find({
      where: { status: 'active' },
    });
  }
}
