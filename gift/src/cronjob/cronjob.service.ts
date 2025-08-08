import NP from 'number-precision';
import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { PeatioService } from 'src/shared/services/peatio.service';
import { ParticipantService } from 'src/services/participant.service';
import { GiftService } from 'src/services/gift.service';
import { keyBy, toLower, toNumber } from 'lodash';
import { TrackingService } from 'src/services/tracking.service';
import { isAfter, subMinutes } from 'date-fns';
import { UTCDate } from "@date-fns/utc";

NP.enableBoundaryChecking(false);

const CRON_CONFIG = {
  deposit: {
    interval: '*/1 * * * *',
    minute: 1,
  },
  trade: {
    interval: '*/15 * * * *',
    minute: 15,
  }
}

@Injectable()
export class CronjobService {
  private readonly logger = new Logger(CronjobService.name);

  constructor(
    private readonly peatioService: PeatioService,
    private readonly participantService: ParticipantService,
    private readonly giftService: GiftService,
    private readonly trackingService: TrackingService,
  ) {
    this.giftDepositTaskScan();
    this.giftTradeTaskScan();
  }

  @Cron(CRON_CONFIG.deposit.interval)
  async giftDepositTaskScan() {
    const [participants, gifts, deposits] = await Promise.all([
      this.participantService.getParticipants(),
      this.giftService.getAllGifts(),
      this.peatioService.getDepositFromDate(subMinutes(new UTCDate(), CRON_CONFIG.deposit.minute)),
    ]);

    this.logger.log('Deposit gift Cronjob is running...');

    const depositGifts = gifts.filter((gift) => {
      const isDepositTask = toLower(gift.task.taskType) === 'deposit';
      const isAirdropStarted = isAfter(new UTCDate(gift.airdrop.startedAt), new UTCDate());
      const isAirdropEnded = isAfter(new UTCDate(gift.airdrop.endedAt), new UTCDate());
      const isActive = gift.airdrop.active;

      return isActive && isDepositTask && isAirdropStarted && !isAirdropEnded;
    });
    const validDeposits = deposits.filter((deposit) => {
      const isDepositGift = depositGifts.find((gift) => {
        const currencyId = toLower(gift.task.currencyId);
        const isCurrencyMatch = toLower(deposit.currencyId) === toLower(currencyId);
        const isMemberMatch = participants.find((participant) => participant.memberId === deposit.memberId);

        return isCurrencyMatch && isMemberMatch;
      });

      return isDepositGift;
    });

    await Promise.all(
      validDeposits.map(async (deposit) => {
        try {
          await this.trackingService.createDepositScanning(deposit);
        } catch (error) {
          this.logger.error(`Deposit Create Error: ${error.message}`);
        }
      })
    );

    this.logger.log('Deposit gift Cronjob finished.');
  }

  // Cron every hour
  @Cron(CRON_CONFIG.trade.interval)
  async giftTradeTaskScan() {
    this.logger.log('GiftTradeTaskScan Cronjob is running...');
    const [participants, gifts, markets, trades] = await Promise.all([
      this.participantService.getParticipants(),
      this.giftService.getAllGifts(),
      this.peatioService.getMarkets(),
      this.peatioService.getTradesFromDate(subMinutes(new UTCDate(), CRON_CONFIG.trade.minute)),
    ]);
    const marketsObj = keyBy(markets, 'id');
    const participantMemberIds = participants.map((participant) => participant.memberId);
    const tradeGifts = gifts.filter(gift => {
      const isTradeTask = toLower(gift.task.taskType) === 'trade';
      const isAirdropStarted = isAfter(new UTCDate(), new UTCDate(gift.airdrop.startedAt));
      const isAirdropEnded = isAfter(new UTCDate(), new UTCDate(gift.airdrop.endedAt));
      
      return isTradeTask && isAirdropStarted && !isAirdropEnded;
    }).map(gift => {
      const taskMarkets = (toLower(gift.task.marketIds)).split(',').filter(i => i);
      const taskCurrencyId = toLower(gift.task.currencyId);

      return {
        ...gift,
        markets: taskMarkets.map(marketId => {
          const market = marketsObj[marketId];

          if (!market) return null

          return {
            marketId,
            baseCurrency: market.baseUnit,
            quoteCurrency: market.quoteUnit,
          };
        }).filter(item => item),
        currencyId: taskCurrencyId,
      }
    });
    const giftMarketIds = tradeGifts.reduce((acc, gift) => {
      return acc.concat(gift.markets.map(market => market.marketId));
    }, []);
    const filteredTrades = trades.filter(trade => {
      const isParticpant = participantMemberIds.includes(trade.makerId) || participantMemberIds.includes(trade.takerId);
      const isBot = toNumber(trade.makerId) === toNumber(trade.takerId);
      const isAirdropMarketId = giftMarketIds.includes(trade.marketId);

      return !isBot && isParticpant && isAirdropMarketId;
    });

    await Promise.all(
      filteredTrades.map(async (trade) => {
        try {
          const market = marketsObj[trade.marketId];

          if (!market || !market?.baseUnit || !market?.quoteUnit) return;

          await this.trackingService.createTradeScanning(trade, market);
        } catch (error) {
          this.logger.error(`Trade Create Error: ${error.message}`);
        }
      })
    );

    this.logger.log('Trade Gift scanning finished.');
  }
}
