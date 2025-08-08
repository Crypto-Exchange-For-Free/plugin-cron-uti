import { Injectable, Logger } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { validate } from 'class-validator';
import { toLower, toString } from 'lodash';
import { TradeTracking } from 'src/shared/database/profit_production/entities/TradeTracking';
import { TradeWallet } from 'src/shared/database/profit_production/entities/TradeWallet';
import { Repository } from 'typeorm';

import { CreateTradeTracking } from '../types/CreateTradeTracking';

@Injectable()
export class TradeProfitService {
  private readonly logger = new Logger(TradeProfitService.name);

  constructor(
    @InjectRepository(TradeTracking, 'profitConnection')
    private readonly tradeTrackingRepository: Repository<TradeTracking>,
    @InjectRepository(TradeWallet, 'profitConnection')
    private readonly tradeWalletRepository: Repository<TradeWallet>,
  ) {}

  async getLatestTradeTracking() {
    return await this.tradeTrackingRepository.findOne({
      where: {},
      order: { id: 'DESC' },
    });
  }

  async getPendingTrades() {
    return await this.tradeTrackingRepository.find({
      where: {
        isChecked: 0,
      },
    });
  }

  async getTradeCurrencyWallet(currencyId: string) {
    const tradeCurrencyWallet = await this.tradeWalletRepository.findOne({
      where: { currencyId: currencyId?.toLowerCase() },
    });

    if (!tradeCurrencyWallet) {
      const tradeWallet = new TradeWallet();
      tradeWallet.currencyId = currencyId?.toLowerCase();
      tradeWallet.total = '0';
      tradeWallet.remaining = '0';
      tradeWallet.spent = '0';
      tradeWallet.createdAt = new Date();
      tradeWallet.updatedAt = new Date();

      const errors = await validate(tradeWallet);
      if (errors.length > 0) {
        throw new Error('generate_wallet is failed');
      }

      return await this.tradeWalletRepository.save({ ...tradeWallet });
    }

    return tradeCurrencyWallet;
  }

  async createTradeTracking(createdTrade: CreateTradeTracking) {
    this.logger.log(`create_trade_tracking for tradeId: "${createdTrade.tradeId}"`);
    const { tradeId, memberId, type, orderId, currencyId, value, fee, cash } =
      createdTrade;
    const newTradeTracking = new TradeTracking();

    newTradeTracking.tradeId = tradeId;
    newTradeTracking.memberId = memberId;
    newTradeTracking.type = type;
    newTradeTracking.orderId = orderId;
    newTradeTracking.currencyId = toLower(currencyId);
    newTradeTracking.value = toString(value);
    newTradeTracking.fee = toString(fee);
    newTradeTracking.cash = cash;
    newTradeTracking.isChecked = 0;
    newTradeTracking.createdAt = new Date();
    newTradeTracking.updatedAt = new Date();

    const errors = await validate(createdTrade);
    if (errors.length > 0) {
      throw new Error('create_trade_tracking is failed');
    }

    return await this.tradeTrackingRepository.save({ ...newTradeTracking });
  }

  async updateTradeProfit(currencyId: string, amount: number) {
    if (amount <= 0) {
      throw new Error('amount is invalid');
    }

    await this.getTradeCurrencyWallet(currencyId?.toLowerCase());

    await this.tradeWalletRepository.increment(
      { currencyId: currencyId?.toLowerCase() },
      'total',
      amount,
    );

    await this.tradeWalletRepository.increment(
      { currencyId: currencyId?.toLowerCase() },
      'remaining',
      amount,
    );
  }

  async updateTradeTrackingStatus(id: string, status: number) {
    await this.tradeTrackingRepository.update(
      { id: id },
      { isChecked: status },
    );
  }
}
