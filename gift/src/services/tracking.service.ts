import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { validate } from 'class-validator';
import { randomUUID } from 'crypto';
import { toLower, toString } from 'lodash';
import { DepositsScanning } from 'src/shared/database/gift_production/entities/DepositsScanning';
import { TradesScanning } from 'src/shared/database/gift_production/entities/TradesScanning';
import { Deposits } from 'src/shared/database/peatio_production/entities/Deposits';
import { Markets } from 'src/shared/database/peatio_production/entities/Markets';
import { Trades } from 'src/shared/database/peatio_production/entities/Trades';
import { Repository } from 'typeorm';

@Injectable()
export class TrackingService {
  constructor(
    @InjectRepository(DepositsScanning, 'giftConnection')
    private readonly depositsScanningRepository: Repository<DepositsScanning>,
    @InjectRepository(TradesScanning, 'giftConnection')
    private readonly tradesScanningRepository: Repository<TradesScanning>,
  ) {}

  async createDepositScanning(deposit: Deposits) {
    const depositScanning = new DepositsScanning();
    depositScanning.id = randomUUID().replace('-', '');
    depositScanning.depositId = toString(deposit.id);
    depositScanning.memberId = toString(deposit.memberId);
    depositScanning.currencyId = toLower(deposit.currencyId);
    depositScanning.amount = toString(deposit.amount);
    depositScanning.fee = toString(deposit.fee);
    depositScanning.aasmState = deposit.aasmState;
    depositScanning.scanAt = new Date();

    const errors = await validate(depositScanning);

    if (errors.length > 0) {
      throw new Error(`Create Deposit Scanning - Validation failed!`);
    } else {
      return await this.depositsScanningRepository.save(depositScanning);
    }
  };

  async createTradeScanning(trade: Trades, market: Markets) {
    const tradeScanning = new TradesScanning();
    tradeScanning.id = randomUUID().replace('-', '');
    tradeScanning.tradeId = toString(trade.id);
    tradeScanning.price = trade.price;
    tradeScanning.amount = toString(trade.amount);
    tradeScanning.total = trade.total;
    tradeScanning.makerOrderId = trade.makerOrderId;
    tradeScanning.takerOrderId = trade.takerOrderId;
    tradeScanning.marketId = market.id;
    tradeScanning.marketBaseUnit = market.baseUnit;
    tradeScanning.marketQuoteUnit = market.quoteUnit;
    tradeScanning.makerId = toString(trade.makerId);
    tradeScanning.takerId = toString(trade.takerId);
    tradeScanning.takerType = trade.takerType;
    tradeScanning.scanAt = new Date();

    const errors = await validate(tradeScanning);

    if (errors.length > 0) {
      throw new Error(`Create Trade Scanning - Validation failed!`);
    } else {
      return await this.tradesScanningRepository.save(tradeScanning);
    }
  }
}
