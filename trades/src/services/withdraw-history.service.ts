import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { validate } from 'class-validator';
import { toString } from 'lodash';
import { TradeWallet } from 'src/shared/database/profit_production/entities/TradeWallet';
import { WithdrawHistory } from 'src/shared/database/profit_production/entities/WithdrawHistory';
import { Repository } from 'typeorm';

@Injectable()
export class ProfitWithdrawHistoryService {
  constructor(
    @InjectRepository(WithdrawHistory, 'profitConnection')
    private readonly withdrawHistoryRepository: Repository<WithdrawHistory>,
  ) {}

  async createWithdrawHistory({
    currencyId,
    memberId,
    amount,
    type,
  }: {
    currencyId: string;
    memberId: number;
    amount: number;
    type: string;
  }) {
    const withdrawHistory = new WithdrawHistory();

    withdrawHistory.currencyId = currencyId;
    withdrawHistory.memberId = toString(memberId);
    withdrawHistory.amount = toString(amount);
    withdrawHistory.type = type;
    withdrawHistory.createdAt = new Date();
    withdrawHistory.updatedAt = new Date();

    const errors = await validate(withdrawHistory);

    if (errors.length > 0) {
      throw new Error(`createWithdrawHistory: ${JSON.stringify(errors)}`);
    }

    await this.withdrawHistoryRepository.save(withdrawHistory);

    return withdrawHistory;
  }
}
