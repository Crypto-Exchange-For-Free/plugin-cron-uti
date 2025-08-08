import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Accounts } from './shared/database/peatio_production/entities/Accounts';
import { Currencies } from './shared/database/peatio_production/entities/Currencies';
import { Members } from './shared/database/peatio_production/entities/Members';
import { TasksModule } from './tasks/tasks.module';
import { Users } from './shared/database/barong_production/entities/Users';
import {Projects} from "./shared/database/pre_sale_production/entities/Projects";
import {ProjectStatistics} from "./shared/database/pre_sale_production/entities/ProjectStatistics";
import {ProjectUpdateHistory} from "./shared/database/pre_sale_production/entities/ProjectUpdateHistory";
import {CoinBonus} from "./shared/database/pre_sale_production/entities/CoinBonus";
import {Transactions} from "./shared/database/pre_sale_production/entities/Transactions";
import {PaymentMethods} from "./shared/database/pre_sale_production/entities/PaymentMethods";
import { BotAutoBuyConfig } from './shared/database/pre_sale_production/entities/BotAutoBuyConfig';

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
      database: 'pre_sale_production',
      name: 'preSaleConnection',
      entities: [
        Projects,
        ProjectStatistics,
        CoinBonus,
        Transactions,
        PaymentMethods,
        ProjectUpdateHistory,
        BotAutoBuyConfig,
      ],
      host: process.env.MYSQL_ENV_HOST,
      port: Number(process.env.MYSQL_ENV_PORT) || 3306,
      username: process.env.MYSQL_ENV_USER,
      password: process.env.MYSQL_ENV_PASSWORD,
      type: 'mysql',
      synchronize: false,
      autoLoadEntities: true,
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
