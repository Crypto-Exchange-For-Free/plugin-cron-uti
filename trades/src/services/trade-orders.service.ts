import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { TradeOrders } from 'src/shared/database/profit_production/entities/TradeOrders';
import { Repository } from 'typeorm';

@Injectable()
export class TradeOrdersService {
  constructor(
    @InjectRepository(TradeOrders, 'profitConnection')
    private readonly tradeOrdersRepository: Repository<TradeOrders>,
  ) {}

  createTradeOrder(tradeOrder: TradeOrders): Promise<TradeOrders> {
    return this.tradeOrdersRepository.save(tradeOrder);
  }
}
