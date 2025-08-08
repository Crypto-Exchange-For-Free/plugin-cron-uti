import { Between, In } from 'typeorm';

import { Deposits } from '@/databases/mysql/peatio_production/entities/Deposits';

class DepositRepository {
  async findAllUsersDeposit(startDate: Date, endDate: Date, currencyId: string) {
    return await Deposits.find({
      where: {
        createdAt: Between(startDate, endDate),
        currencyId: currencyId,
        aasmState: In(['collected', 'accepted']),
      },
      select: {
        createdAt: true,
        currencyId: true,
        memberId: true,
        amount: true,
        id: true,
        updatedAt: true,
      },
    });
  }
}

const depositRepository = new DepositRepository();

export default depositRepository;
