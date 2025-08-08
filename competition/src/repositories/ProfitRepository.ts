import { Between, In, Not } from 'typeorm';

import { DepositTracking } from '@/databases/mysql/profit_production/entities/DepositTracking';
import { TradeOrders } from '@/databases/mysql/profit_production/entities/TradeOrders';

class ProfitRepository {
  async findAllUsersTrade(startDate: Date, endDate: Date, currencyId: string, marketsId: string[]) {
    return await TradeOrders.find({
      where: {
        tradeCreatedAt: Between(startDate, endDate),
        tradeMarketId: In(marketsId),
      },
    });
  }

  async findAllUsersDeposit(startDate: Date, endDate: Date, currencyId: string) {
    return await DepositTracking.find({
      where: {
        createdAt: Between(startDate, endDate),
        currencyId: currencyId,
      },
      select: {
        createdAt: true,
        currencyId: true,
        memberId: true,
        amount: true,
        id: true,
        updatedAt: true,
        depositId: true,
      },
    });
  }
}

const profitRepository = new ProfitRepository();

export default profitRepository;
