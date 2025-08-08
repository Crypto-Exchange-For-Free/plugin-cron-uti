import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Users } from 'src/shared/database/barong_production/entities/Users';
import { Accounts } from 'src/shared/database/peatio_production/entities/Accounts';
import { Currencies } from 'src/shared/database/peatio_production/entities/Currencies';
import { Members } from 'src/shared/database/peatio_production/entities/Members';
import { Orders } from 'src/shared/database/peatio_production/entities/Orders';
import { BarongService } from 'src/shared/services/barong.service';
import { PeatioService } from 'src/shared/services/peatio.service';
import { CronjobService } from './cronjob.service';
import { TelegramService } from 'src/shared/services/telegram.service';
import { AirdropService } from 'src/services/airdrop.service';
import { Trades } from 'src/shared/database/peatio_production/entities/Trades';
import { LoggerService } from 'src/shared/services/logger.service';
import { Airdrop } from 'src/shared/database/gift_production/entities/Airdrop';
import { Gift } from 'src/shared/database/gift_production/entities/Gift';
import { Participants } from 'src/shared/database/gift_production/entities/Participants';
import { Task } from 'src/shared/database/gift_production/entities/Task';
import { History } from 'src/shared/database/gift_production/entities/History';
import { ParticipantService } from 'src/services/participant.service';
import { GiftService } from 'src/services/gift.service';
import { AirdropTaskService } from 'src/services/task.service';
import { Deposits } from 'src/shared/database/peatio_production/entities/Deposits';
import { TrackingService } from 'src/services/tracking.service';
import { Markets } from 'src/shared/database/peatio_production/entities/Markets';
import { DepositsScanning } from 'src/shared/database/gift_production/entities/DepositsScanning';
import { TradesScanning } from 'src/shared/database/gift_production/entities/TradesScanning';

@Module({
  imports: [
    TypeOrmModule.forFeature([Users], 'barongConnection'),
    TypeOrmModule.forFeature(
      [
        Members,
        Currencies,
        Orders,
        Currencies,
        Accounts,
        Trades,
        Deposits,
        Markets,
      ],
      'peatioConnection',
    ),
    TypeOrmModule.forFeature(
      [
        Airdrop,
        Gift,
        History,
        Participants,
        Task,
        DepositsScanning,
        TradesScanning,
      ],
      'giftConnection',
    ),
  ],
  providers: [
    LoggerService,
    CronjobService,
    PeatioService,
    BarongService,
    TelegramService,
    AirdropService,
    ParticipantService,
    GiftService,
    AirdropService,
    AirdropTaskService,
    TrackingService,
  ],
})
export class CronjobModule {}
