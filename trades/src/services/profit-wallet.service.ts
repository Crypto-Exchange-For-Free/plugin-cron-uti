import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TradeWallet } from 'src/shared/database/profit_production/entities/TradeWallet';
import { Repository } from 'typeorm';

@Injectable()
export class ProfitWalletService {
  constructor(
    @InjectRepository(TradeWallet, 'profitConnection')
    private readonly tradeWalletRepository: Repository<TradeWallet>,
  ) {}

  getAllWallet() {
    return this.tradeWalletRepository.find();
  }

  switch(currencyId: string, amount: number) {
    return this.tradeWalletRepository
      .createQueryBuilder()
      .update(TradeWallet)
      .set({
        remaining: () => `remaining - ${amount}`,
        spent: () => `spent + ${amount}`,
      })
      .where('currency_id = :currencyId', { currencyId })
      .execute();
  }
}
