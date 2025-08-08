import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { ReferralService } from 'src/services/referral.service';
import { Users } from 'src/shared/database/barong_production/entities/Users';
import { Accounts } from 'src/shared/database/peatio_production/entities/Accounts';
import { Currencies } from 'src/shared/database/peatio_production/entities/Currencies';
import { Members } from 'src/shared/database/peatio_production/entities/Members';
import { Orders } from 'src/shared/database/peatio_production/entities/Orders';
import { BarongService } from 'src/shared/services/barong.service';
import { PeatioService } from 'src/shared/services/peatio.service';
import { RanksService } from './ranks.service';
import { TasksService } from './tasks.service';
import { TradeTracking } from 'src/shared/database/profit_production/entities/TradeTracking';
import { ProfitService } from 'src/services/profit.service';
import { Config } from 'src/shared/database/referral_production/entities/Config';
import { Connections } from 'src/shared/database/referral_production/entities/Connections';
import { Distribution } from 'src/shared/database/referral_production/entities/Distribution';
import { Ranks } from 'src/shared/database/referral_production/entities/Ranks';
import { RewardConfig } from 'src/shared/database/referral_production/entities/RewardConfig';
import { RewardHistory } from 'src/shared/database/referral_production/entities/RewardHistory';
import { TrashDistribution } from 'src/shared/database/referral_production/entities/TrashDistribution';

@Module({
  imports: [
    TypeOrmModule.forFeature([Users], 'barongConnection'),
    TypeOrmModule.forFeature(
      [Members, Currencies, Orders, Currencies, Accounts],
      'peatioConnection',
    ),
    TypeOrmModule.forFeature(
      [Config, Connections, Distribution, Ranks, RewardConfig, RewardHistory, TrashDistribution],
      'referralConnection',
    ),
    TypeOrmModule.forFeature([TradeTracking], 'profitConnection'),
  ],
  providers: [
    TasksService,
    RanksService,
    PeatioService,
    ReferralService,
    ProfitService,
    BarongService,
  ],
})
export class TasksModule {}
