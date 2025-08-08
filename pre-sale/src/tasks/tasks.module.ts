import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from 'src/shared/database/barong_production/entities/Users';
import { Accounts } from 'src/shared/database/peatio_production/entities/Accounts';
import { Currencies } from 'src/shared/database/peatio_production/entities/Currencies';
import { Members } from 'src/shared/database/peatio_production/entities/Members';
import { Orders } from 'src/shared/database/peatio_production/entities/Orders';
import { BarongService } from 'src/shared/services/barong.service';
import { PeatioService } from 'src/shared/services/peatio.service';
import { TasksService } from './tasks.service';
import { PresaleService } from '../shared/services/presale.service';
import { Projects } from 'src/shared/database/pre_sale_production/entities/Projects';
import { ProjectStatistics } from '../shared/database/pre_sale_production/entities/ProjectStatistics';
import { CoinBonus } from '../shared/database/pre_sale_production/entities/CoinBonus';
import { Transactions } from '../shared/database/pre_sale_production/entities/Transactions';
import { PaymentMethods } from '../shared/database/pre_sale_production/entities/PaymentMethods';
import { ProjectUpdateHistory } from '../shared/database/pre_sale_production/entities/ProjectUpdateHistory';
import { BotAutoBuyConfig } from 'src/shared/database/pre_sale_production/entities/BotAutoBuyConfig';
import { UserProjectTotals } from 'src/shared/database/pre_sale_production/entities/UserProjectTotals';

@Module({
  imports: [
    TypeOrmModule.forFeature([Users], 'barongConnection'),
    TypeOrmModule.forFeature(
      [Members, Currencies, Orders, Currencies, Accounts],
      'peatioConnection',
    ),
    TypeOrmModule.forFeature(
      [
        Projects,
        ProjectStatistics,
        CoinBonus,
        Transactions,
        PaymentMethods,
        ProjectUpdateHistory,
        BotAutoBuyConfig,
        UserProjectTotals,
      ],
      'preSaleConnection',
    ),
  ],
  providers: [TasksService, PeatioService, BarongService, PresaleService],
})
export class TasksModule {}
