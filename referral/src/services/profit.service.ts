import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Config } from 'src/shared/database/referral_production/entities/Config';
import { TradeTracking } from 'src/shared/database/profit_production/entities/TradeTracking';


@Injectable()
export class ProfitService {
  constructor(
    @InjectRepository(TradeTracking, 'profitConnection')
    private readonly tradeTrackingRepository: Repository<TradeTracking>,
  ) {}

  async getTodayTradeTracking() {
    const fromDate = new Date();
    fromDate.setHours(0, 0, 0, 0);

    return this.tradeTrackingRepository
      .createQueryBuilder('tradeTracking')
      .where('tradeTracking.createdAt >= :fromDate', { fromDate })
      .getMany();
  }

  
}
