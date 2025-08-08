import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { TradeProfitService } from 'src/services/trade-tracking.service';
import { Users } from 'src/shared/database/barong_production/entities/Users';
import { Accounts } from 'src/shared/database/peatio_production/entities/Accounts';
import { Currencies } from 'src/shared/database/peatio_production/entities/Currencies';
import { Members } from 'src/shared/database/peatio_production/entities/Members';
import { Orders } from 'src/shared/database/peatio_production/entities/Orders';
import { BarongService } from 'src/shared/services/barong.service';
import { PeatioService } from 'src/shared/services/peatio.service';
import { TasksService } from './tasks.service';
import { TradeTracking } from 'src/shared/database/profit_production/entities/TradeTracking';
import { TradeWallet } from 'src/shared/database/profit_production/entities/TradeWallet';
import { TelegramService } from 'src/shared/services/telegram.service';
import { ProfitWalletService } from 'src/services/profit-wallet.service';
import { ProfitWithdrawHistoryService } from 'src/services/withdraw-history.service';
import { WithdrawHistory } from 'src/shared/database/profit_production/entities/WithdrawHistory';
import { Trades } from 'src/shared/database/peatio_production/entities/Trades';
import { LoggerService } from 'src/shared/services/logger.service';
import { TradeOrders } from 'src/shared/database/profit_production/entities/TradeOrders';
import { TradeOrdersService } from 'src/services/trade-orders.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Users], 'barongConnection'),
    TypeOrmModule.forFeature(
      [Members, Currencies, Orders, Currencies, Accounts, Trades],
      'peatioConnection',
    ),
    TypeOrmModule.forFeature([TradeTracking, TradeWallet, WithdrawHistory, TradeOrders], 'profitConnection'),
  ],
  providers: [
    LoggerService,
    TasksService,
    TradeProfitService,
    PeatioService,
    BarongService,
    TelegramService,
    ProfitWalletService,
    ProfitWithdrawHistoryService,
    TradeOrdersService,
  ],
})
export class TasksModule {}
