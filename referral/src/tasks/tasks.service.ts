import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { groupBy, isEmpty, toLower, toNumber, toString } from 'lodash';
import { ProfitService } from 'src/services/profit.service';
import { ReferralService } from 'src/services/referral.service';
import { BarongService } from 'src/shared/services/barong.service';
import { PeatioService } from 'src/shared/services/peatio.service';
import { sleep } from 'src/shared/helpers/utils';
import { Connections } from 'src/shared/database/referral_production/entities/Connections';
import { Distribution } from 'src/shared/database/referral_production/entities/Distribution';
import { times, enableBoundaryChecking, plus } from 'number-precision';
import { RewardHistory } from 'src/shared/database/referral_production/entities/RewardHistory';
import { TrashDistribution } from 'src/shared/database/referral_production/entities/TrashDistribution';

enableBoundaryChecking(false);

@Injectable()
export class TasksService {
  private readonly logger = new Logger(TasksService.name);

  constructor(
    private readonly barongService: BarongService,
    private readonly peatioService: PeatioService,
    private readonly referralService: ReferralService,
    private readonly profitService: ProfitService,
  ) {
    this.handleScanReferral();
    this.handleCalculateCommision();
    this.handleDistribute();
    this.clearDistribution();
  }

  @Cron('*/5 * * * *')
  async handleScanReferral() {
    this.logger.debug('Called scan referral');
    const [barongUsers, memberList, referralConnections] = await Promise.all([
      this.barongService.getAllUsers(),
      this.peatioService.getAllMembers(),
      this.referralService.getReferralConnections(),
    ]);

    const referralList = barongUsers.filter(
      (user) => isEmpty(user.referralId) === false,
    );

    for (let referral of referralList) {
      const { referralId, createdAt, email } = referral;

      const mainUser = barongUsers.find(
        (user) => toNumber(user.id) === toNumber(referralId),
      );
      const mainUserUID = mainUser ? mainUser.uid : '';

      if (!mainUserUID) {
        continue;
      }

      const mainMember = memberList.find(
        (member) => member.uid === mainUserUID,
      );

      const referralMember = memberList.find(
        (member) => member.uid === referral.uid,
      );

      if (!mainMember || !referralMember) {
        continue;
      }

      const referralConnection = new Connections();
      referralConnection.connectionId = `${mainMember.id}-${referralMember.id}`;
      referralConnection.mainId = mainMember.id;
      referralConnection.mainUid = mainMember.uid;
      referralConnection.referralId = referralMember.id;
      referralConnection.referralUid = referralMember.uid;
      referralConnection.referralEmail = email;
      referralConnection.referralDate = new Date(createdAt);

      const isReferralExist = referralConnections.some(
        (referral) =>
          toNumber(referral.mainId) === toNumber(referralConnection.mainId) &&
          toNumber(referral.referralId) ===
            toNumber(referralConnection.referralId),
      );

      if (!isReferralExist) {
        await this.referralService.createReferralConnection(referralConnection);
      }
    }

    this.logger.debug('Completed to scan referrals');
  }

  @Cron('*/15 * * * *')
  async handleCalculateCommision() {
    this.logger.debug('Called calculate commission');
    const [
      commissionConfig,
      referralConnections,
      distributions,
      profitTrades,
      currencies,
    ] = await Promise.all([
      this.referralService.getCommissionConfig(),
      this.referralService.getReferralConnections(),
      this.referralService.getTodayDistributions(),
      this.profitService.getTodayTradeTracking(),
      this.peatioService.getAllCurrencies(),
    ]);

    const distributionTradeIds = distributions.map((distribution) =>
      toNumber(distribution.tradeId),
    );
    const validProfitTrades = profitTrades.filter(
      (trade) =>
        distributionTradeIds.includes(toNumber(trade.tradeId)) === false,
    );

    const { commissionRate } = commissionConfig;

    if (!commissionRate) {
      this.logger.error('Commission rate not found');
      return;
    }

    for (let trade of validProfitTrades) {
      const currency = currencies.find(
        (c) => toLower(c.id) === toLower(trade.currencyId),
      );

      if (!currency || !currency.price) {
        this.logger.debug(`Currency "${currency.id}" price not found`);
        continue;
      }

      const { memberId } = trade;
      const referralConnection = referralConnections.find(
        (referral) => toNumber(referral.referralId) === toNumber(memberId),
      );

      if (!referralConnection) {
        this.logger.debug('Referral connection not found');
      } else {
        const distribution = new Distribution();
        distribution.connectionId = referralConnection.connectionId;
        distribution.tradeId = trade.tradeId;
        distribution.tradeValue = trade.value;
        distribution.tradeFee = trade.fee;
        distribution.tradeCurrency = toLower(trade.currencyId);
        distribution.commissionRate = commissionRate;
        distribution.currencyPrice = currency.price;
        distribution.status = 'waiting';
        distribution.referralId = referralConnection.referralId;
        distribution.mainId = referralConnection.mainId;

        await this.referralService.createDistribution(distribution);
      }
    }
  }

  @Cron('0 2 * * *')
  async handleDistribute() {
    this.logger.debug('Called distribute');
    const distributions = await this.referralService.getYesterdaysDistributions(
      'waiting',
    );

    for (let distribution of distributions) {
      if (
        !toNumber(distribution.tradeValue) ||
        !toNumber(distribution.currencyPrice)
      ) {
        this.logger.debug('Trade value or currency price is invalid', {
          tradeValue: distribution.tradeValue,
          currencyPrice: distribution.currencyPrice,
        });
        continue;
      }

      await this.referralService.finishDistribution(distribution.id);
      await this.peatioService.plusBalance(
        toNumber(distribution.mainId),
        toLower(distribution.tradeCurrency),
        times(distribution.tradeValue, distribution.commissionRate),
      );
      await sleep(3000);
    }

    this.logger.debug('Completed to distribute');
  }

  @Cron('0 0 29 * *')
  async handleMonthlyReward() {
    this.logger.debug('Called monthly reward');
    const rewardConfigs = await this.referralService.getRewardConfigs();

    if (rewardConfigs.length === 0) {
      this.logger.error('Reward configs not found');
      return;
    }

    const distributionsInCurrentMonth = await this.referralService.getDistributionsInCurrentMonth();
    const groupedDistribution = groupBy(distributionsInCurrentMonth, 'mainId');
    const mainIds = Object.keys(groupedDistribution);
    const currencies = await this.peatioService.getAllCurrencies();
    const calculatedTotalTradeAmounts = mainIds.map((mainId) => {
      const distributions = groupedDistribution[mainId];
      const totalAmount = distributions.reduce((acc, distribution) => {
        const currency = currencies.find(
          (currency) =>
            toLower(currency.id) === toLower(distribution.tradeCurrency),
        );

        if (!currency) return acc;

        return plus(acc, times(distribution.tradeValue, currency.price));
      }, 0);

      return {
        mainId,
        totalAmount,
      };
    });
    const sortedTotalTradeAmounts = calculatedTotalTradeAmounts.sort(
      (a, b) => b.totalAmount - a.totalAmount,
    );
    const result = sortedTotalTradeAmounts.map((rank, index) => {
      return {
        top: index + 1,
        member_id: rank?.mainId,
        totalEarning: rank?.totalAmount,
      };
    });

    const rewardHistories = await Promise.all(
      result.map(async (rank) => {
        const rewardConfig = rewardConfigs.find(
          (config) => toNumber(config.id) === toNumber(rank.top),
        );

        if (!rewardConfig) {
          this.logger.error('Reward config not found');
          return false;
        }

        const user = await this.peatioService.getMember(
          toNumber(rank.member_id),
        );

        const now = new Date();
        const rewardHistory = new RewardHistory();
        rewardHistory.season = `${now.getMonth() + 1}-${now.getFullYear()}`;
        rewardHistory.top = rank.top;
        rewardHistory.uid = user.uid;
        rewardHistory.memberId = rank.member_id;
        rewardHistory.rewardAmount = toString(rewardConfig.rewardAmount);
        rewardHistory.rewardCurrencyId = toLower(rewardConfig.currencyId);
        rewardHistory.totalEarning = toString(rank.totalEarning);
        rewardHistory.status = 'waiting';

        return rewardHistory;
      }),
    );

    const filteredRewardHistories = rewardHistories.filter(
      (history) => history !== false,
    );
    
    for (const history of filteredRewardHistories) {
      if (history) {
        await this.referralService.createRewardHistory(history);
      }
    }

    this.logger.debug('Completed to monthly reward');
  }

  @Cron('0 0 1 * *')
  async clearDistribution() {
    this.logger.debug('Called clear distribution');
    const distributions = await this.referralService.getDistributionsOfPreviousMonths();

    for (const distribution of distributions) {
      await this.referralService.removeDistribution(distribution.id);

      let trashDistribution = new TrashDistribution();
      
      delete distribution.id;

      trashDistribution = {
        ...distribution,
      }

      await this.referralService.createTrashDistribution(trashDistribution);
    }

    this.logger.debug('Completed to clear distribution');
  }
}
