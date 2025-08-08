import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Accounts } from './shared/database/peatio_production/entities/Accounts';
import { Currencies } from './shared/database/peatio_production/entities/Currencies';
import { Members } from './shared/database/peatio_production/entities/Members';
import { TasksModule } from './tasks/tasks.module';
import { Users } from './shared/database/barong_production/entities/Users';
import { TradeTracking } from './shared/database/profit_production/entities/TradeTracking';
import { Config } from './shared/database/referral_production/entities/Config';
import { Connections } from './shared/database/referral_production/entities/Connections';
import { Distribution } from './shared/database/referral_production/entities/Distribution';
import { Ranks } from './shared/database/referral_production/entities/Ranks';
import { RewardConfig } from './shared/database/referral_production/entities/RewardConfig';
import { RewardHistory } from './shared/database/referral_production/entities/RewardHistory';
import { TrashDistribution } from './shared/database/referral_production/entities/TrashDistribution';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    ScheduleModule.forRoot(),
    TasksModule,
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.MYSQL_ENV_HOST,
      port: Number(process.env.MYSQL_ENV_PORT) || 3306,
      username: process.env.MYSQL_ENV_USER,
      password: process.env.MYSQL_ENV_PASSWORD,
      synchronize: false,
      database: 'referral_production',
      name: 'referralConnection',
      entities: [Config, Distribution, Connections, Ranks, RewardConfig, RewardHistory, TrashDistribution],
      autoLoadEntities: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.MYSQL_ENV_HOST,
      port: Number(process.env.MYSQL_ENV_PORT) || 3306,
      username: process.env.MYSQL_ENV_USER,
      password: process.env.MYSQL_ENV_PASSWORD,
      synchronize: false,
      database: 'barong_production',
      name: 'barongConnection',
      entities: [Users],
      autoLoadEntities: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.MYSQL_ENV_HOST,
      port: Number(process.env.MYSQL_ENV_PORT) || 3306,
      username: process.env.MYSQL_ENV_USER,
      password: process.env.MYSQL_ENV_PASSWORD,
      synchronize: false,
      database: 'peatio_production',
      name: 'peatioConnection',
      entities: [Members, Accounts, Currencies],
      autoLoadEntities: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.MYSQL_ENV_HOST,
      port: Number(process.env.MYSQL_ENV_PORT) || 3306,
      username: process.env.MYSQL_ENV_USER,
      password: process.env.MYSQL_ENV_PASSWORD,
      synchronize: false,
      database: 'profit_production',
      name: 'profitConnection',
      entities: [TradeTracking],
      autoLoadEntities: true,
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
