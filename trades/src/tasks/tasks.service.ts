import NP, { minus } from 'number-precision';
import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { format } from 'date-fns';
import { delay, isEqual, toLower, toNumber, toString, toUpper } from 'lodash';
import { ProfitWalletService } from 'src/services/profit-wallet.service';
import { TradeProfitService } from 'src/services/trade-tracking.service';
import { ProfitWithdrawHistoryService } from 'src/services/withdraw-history.service';
import { PeatioService } from 'src/shared/services/peatio.service';
import { TelegramService } from 'src/shared/services/telegram.service';
import { times } from 'number-precision';
import { LoggerService } from 'src/shared/services/logger.service';
import { keyBy } from 'lodash';
import { Trades } from 'src/shared/database/peatio_production/entities/Trades';
import { Orders } from 'src/shared/database/peatio_production/entities/Orders';
import { TradeOrders } from 'src/shared/database/profit_production/entities/TradeOrders';
import { TradeOrdersService } from 'src/services/trade-orders.service';

NP.enableBoundaryChecking(false);

@Injectable()
export class TasksService {
  private readonly logger = new Logger(TasksService.name);
  private readonly processedCount = 5;
  private sTradeId = 0;

  constructor(
    private readonly peatioService: PeatioService,
    private readonly tradeTrackingService: TradeProfitService,
    private readonly profitWalletService: ProfitWalletService,
    private readonly telegramService: TelegramService,
    private readonly profitWithdrawHistoryService: ProfitWithdrawHistoryService,
    private readonly tradeOrdersService: TradeOrdersService,
    private readonly loggerService: LoggerService,
  ) {
    this.tradeScan();
  }

  private serializeOrder(order: Orders) {
    return {
      id: order.id,
      remote_id: order.remoteId,
      market_id: order.marketId,
      bid: order.bid,
      ask: order.ask,
      price: order.price,
      volume: order.volume,
      origin_volume: order.originVolume,
      maker_fee: order.makerFee,
      taker_fee: order.takerFee,
      state: order.state,
      type: order.type,
      member_id: order.memberId,
      ord_type: order.ordType,
      locked: order.locked,
      origin_locked: order.originLocked,
      funds_received: order.fundsReceived,
      trades_count: order.tradesCount,
      created_at: order.createdAt,
      updated_at: order.updatedAt,
    };
  }

  async saveTradeOrder(trade: Trades, makerOrder: Orders, takerOrder: Orders) {
    try {
      const botGroups = ['vip-3'];
      const { uid: makerUID, group: makerGroup } = await this.peatioService.getMember(toNumber(trade.makerId));
      const { uid: takerUID, group: takerGroup } = await this.peatioService.getMember(toNumber(trade.takerId));

      const tradeOrder = new TradeOrders();
    
      // Trade fields
      tradeOrder.tradeId = trade.id;
      tradeOrder.tradePrice = trade.price;
      tradeOrder.tradeAmount = trade.amount;
      tradeOrder.tradeTotal = trade.total;
      tradeOrder.makerOrderId = trade.makerOrderId;
      tradeOrder.takerOrderId = trade.takerOrderId;
      tradeOrder.tradeMarketId = trade.marketId;
      tradeOrder.makerId = trade.makerId;
      tradeOrder.takerId = trade.takerId;
      tradeOrder.makerUid = botGroups.includes(makerGroup) === false ? makerUID : null;
      tradeOrder.takerUid = botGroups.includes(takerGroup) === false ? takerUID : null;
      tradeOrder.takerType = trade.takerType;
      tradeOrder.tradeCreatedAt = trade.createdAt;
      tradeOrder.tradeUpdatedAt = trade.updatedAt;
    
      // Orders snapshot as JSON
      tradeOrder.makerOrderSnapshot = this.serializeOrder(makerOrder);
      tradeOrder.takerOrderSnapshot = this.serializeOrder(takerOrder);
    
      return await this.tradeOrdersService.createTradeOrder(tradeOrder);
    } catch (error) {
      this.logger.error(`Error saving trade order: ${error.message}`);
    }
  }

  async processCalculateTradeProfit(startTradeId: number, endTradeId: number) {
    console.log('startTradeId', startTradeId);
    console.log('endTradeId', endTradeId);

    const peatioTrades =
      (await this.peatioService.getTrades(
        toNumber(startTradeId),
        toNumber(endTradeId),
        5 // limit
      )) || [];
    const orderIds = peatioTrades.reduce((acc, trade) => {
      acc.push(trade.makerOrderId);
      acc.push(trade.takerOrderId);

      return acc;
    }, []);
    const orders = await this.peatioService.getOrdersByIds(orderIds);
    const ordersObj = keyBy(orders, 'id');

    for (let i = 0; i < peatioTrades.length; i++) {
      const {
        id: tradeId,
        makerId,
        takerId,
        makerOrderId,
        takerOrderId,
        takerType,
        total,
        amount,
      } = peatioTrades[i];

      // get orders
      const makerOrder = ordersObj[makerOrderId];
      const takerOrder = ordersObj[takerOrderId];

      if (!makerOrder || !takerOrder) {
        this.logger.warn(
          `Can not get order of tradeId: "${tradeId}". Skipped.`,
        );

        continue;
      }

      // get attributes from orders
      const { bid: bidCurrency, makerFee } = makerOrder;
      const { ask: askCurrency, takerFee } = takerOrder;

      if (isEqual(makerId, takerId) === false) {
        await this.saveTradeOrder(
          peatioTrades[i],
          makerOrder,
          takerOrder,
        );
      }

      if (takerType === 'sell' || takerType === 'buy') {
        const takerCash =
          takerType === 'sell'
            ? times(total, takerFee)
            : times(amount, takerFee);
        const makerCash =
          takerType === 'sell'
            ? times(amount, makerFee)
            : times(total, makerFee);

        if (toNumber(takerFee) > 0) {
          try {
            await this.tradeTrackingService.createTradeTracking({
              tradeId,
              memberId: takerId,
              type: takerType,
              orderId: takerOrderId,
              currencyId: toLower(
                takerType === 'sell' ? bidCurrency : askCurrency,
              ),
              value: toNumber(takerType === 'sell' ? total : amount),
              fee: toNumber(takerFee),
              cash: toString(takerCash),
            });
          } catch (error) {
            this.loggerService.error(
              `Create trade tracking error for tradeId: "${tradeId}"`,
              'CREATE_TRADE_TRACKING_ERROR',
            );
          }
        }

        if (toNumber(makerFee) > 0) {
          try {
            await this.tradeTrackingService.createTradeTracking({
              tradeId,
              memberId: makerId,
              type: takerType,
              orderId: makerOrderId,
              currencyId: toLower(
                takerType === 'sell' ? askCurrency : bidCurrency,
              ),
              value: toNumber(takerType === 'sell' ? amount : total),
              fee: toNumber(makerFee),
              cash: toString(makerCash),
            });
          } catch (error) {
            this.loggerService.error(
              `Create trade tracking error for tradeId: "${tradeId}"`,
              'CREATE_TRADE_TRACKING_ERROR',
            );
          }
        }
      }
    }

    return peatioTrades[peatioTrades.length - 1];
  }

  async tradeScan() {
    try {
      if (!this.sTradeId) {
        const { tradeId: latestTradeTrackingId } =
          (await this.tradeTrackingService.getLatestTradeTracking()) || {
            tradeId: 1,
          };

        this.sTradeId = toNumber(latestTradeTrackingId);
      }

      const { id: latestTradeId } = await this.peatioService.getLatestTrade();

      if (minus(latestTradeId, this.sTradeId) > this.processedCount) {
        const latestTrade = await this.processCalculateTradeProfit(
          this.sTradeId + 1,
          toNumber(latestTradeId),
        );

        this.sTradeId = toNumber(latestTrade.id);

        // RESTART TRADE SCAN
        return this.tradeScan();
      }

      this.logger.warn('No new trade. Waiting 10 seconds and retry.');
      this.loggerService.log(
        'No new trade. Waiting 10 seconds and retry.',
        'NO_NEW_TRADE',
      );

      return delay(() => {
        this.tradeScan();
      }, 10000);
    } catch (error) {
      this.logger.error(error);
      this.loggerService.error(error.message, 'TRADE_SCAN_ERROR');
      this.logger.warn('Waiting 10 seconds and retry.');

      return delay(() => {
        this.tradeScan();
      }, 10000);
    }
  }

  // “At 00:00.”
  // 0 0 * * *
  @Cron('0 0 * * *')
  async handleScanTradesTracking() {
    this.logger.debug('Called scan trades tracking');

    const pendingTrades = await this.tradeTrackingService.getPendingTrades();

    for (let i = 0; i < pendingTrades.length; i++) {
      const { id, currencyId, cash } = pendingTrades[i];

      await this.tradeTrackingService.updateTradeProfit(
        toLower(currencyId),
        toNumber(cash),
      );

      await this.tradeTrackingService.updateTradeTrackingStatus(id, 1); // 1 is success
    }

    this.logger.debug('Completed to scan trades tracking');
  }

  @Cron('0 3 * * *')
  async sendMoneyToHost() {
    const hostUID = process.env.PROFIT_HOST_UID;
    const [hostMemberId, profitWallets] = await Promise.all([
      this.peatioService.getMemberIdByUid(hostUID),
      this.profitWalletService.getAllWallet(),
    ]);

    if (!hostMemberId) {
      this.logger.error('Failed to get host member id');

      return;
    }

    let successTokens = [];
    let failTokens = [];

    for (let i = 0; i < profitWallets.length; i++) {
      const { currencyId, remaining } = profitWallets[i];

      const currency = toLower(currencyId);

      try {
        await this.peatioService.plusBalance(
          hostMemberId,
          currency,
          toNumber(remaining),
        );

        await this.profitWalletService.switch(currencyId, toNumber(remaining));

        await this.profitWithdrawHistoryService.createWithdrawHistory({
          currencyId,
          memberId: hostMemberId,
          amount: toNumber(remaining),
          type: 'trade_profit_money',
        });

        successTokens.push({
          currencyId,
          remaining: toNumber(remaining).toFixed(4),
        });
      } catch (error) {
        this.logger.error(error);
        failTokens.push({
          currencyId,
          remaining: toNumber(remaining).toFixed(4),
          error: error.message,
        });
      }
    }

    const successTelegramMessage = successTokens
      .map(({ currencyId, remaining }) => {
        return `✅ ${toUpper(currencyId)}: ${remaining}`;
      })
      .join('\n');
    const failTelegramMessage = failTokens
      .map(({ currencyId, remaining, error }) => {
        return `❌ ${toUpper(currencyId)}: ${remaining} | ${error}`;
      })
      .join('\n');

    await this.telegramService.sendMessage(
      `**[Profit Trade]** Send money to host ${hostUID} | ${format(
        new Date(),
        'HH:mm dd/MM/yyyy',
      )}:\n${successTelegramMessage}\n---------\n${failTelegramMessage}`,
    );

    this.logger.debug('Completed to send money to host');
  }
}
