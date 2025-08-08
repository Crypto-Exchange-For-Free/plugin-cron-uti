import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { BotsLiquidService } from 'src/services/bots-liquid.service';
import { Users } from 'src/shared/database/barong_production/entities/Users';
import { Accounts } from 'src/shared/database/peatio_production/entities/Accounts';
import { Currencies } from 'src/shared/database/peatio_production/entities/Currencies';
import { Members } from 'src/shared/database/peatio_production/entities/Members';
import { Orders } from 'src/shared/database/peatio_production/entities/Orders';
import { BarongService } from 'src/shared/services/barong.service';
import { PeatioService } from 'src/shared/services/peatio.service';
import { TasksService } from './tasks.service';
import { BotsInfo } from 'src/shared/database/bots_liquid/entities/BotsInfo';
import { BotsWallet } from 'src/shared/database/bots_liquid/entities/BotsWallet';
import { BotsInfoService } from 'src/shared/services/bot-info.service';
import { BotsWalletService } from 'src/shared/services/bots-wallet.service';
import { HostTransferService } from 'src/shared/services/host-transfer.service';
import { HostTransfer } from 'src/shared/database/bots_liquid/entities/HostTransfer';
import { TelegramService } from 'src/services/telegram.service';

@Module({
  imports: [
    TypeOrmModule.forFeature([Users], 'barongConnection'),
    TypeOrmModule.forFeature(
      [Members, Currencies, Orders, Currencies, Accounts],
      'peatioConnection',
    ),
    TypeOrmModule.forFeature(
      [BotsInfo, BotsWallet, HostTransfer],
      'botsLiquidConnection',
    ),
  ],
  providers: [
    TasksService,
    BotsLiquidService,
    PeatioService,
    BarongService,
    BotsInfoService,
    BotsWalletService,
    HostTransferService,
    TelegramService,
  ],
})
export class TasksModule {}
