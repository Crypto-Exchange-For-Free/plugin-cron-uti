import { Module } from '@nestjs/common';
import { ScheduleModule } from '@nestjs/schedule';
import { ConfigModule } from '@nestjs/config';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Accounts } from './shared/database/peatio_production/entities/Accounts';
import { Currencies } from './shared/database/peatio_production/entities/Currencies';
import { Members } from './shared/database/peatio_production/entities/Members';
import { TasksModule } from './tasks/tasks.module';
import { Users } from './shared/database/barong_production/entities/Users';
import { Articles } from './shared/database/announcement_production/entities/Articles';
import { Categories } from './shared/database/announcement_production/entities/Categories';
import { Announcements } from './shared/database/announcement_production/entities/Announcements';
import { PushRequest } from './shared/database/notification_production/entities/PushRequest';
import { DeviceTokens } from './shared/database/notification_production/entities/DeviceTokens';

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
      type: 'mysql',
      host: process.env.MYSQL_ENV_HOST,
      port: Number(process.env.MYSQL_ENV_PORT) || 3306,
      username: process.env.MYSQL_ENV_USER,
      password: process.env.MYSQL_ENV_PASSWORD,
      synchronize: false,
      database: 'notification_production',
      name: 'notificationConnection',
      entities: [DeviceTokens, PushRequest],
      autoLoadEntities: true,
    }),
    TypeOrmModule.forRoot({
      type: 'mysql',
      host: process.env.MYSQL_ENV_HOST,
      port: Number(process.env.MYSQL_ENV_PORT) || 3306,
      username: process.env.MYSQL_ENV_USER,
      password: process.env.MYSQL_ENV_PASSWORD,
      synchronize: false,
      database: 'announcement_production',
      name: 'announcementConnection',
      entities: [Articles, Categories, Announcements],
      autoLoadEntities: true,
    }),
  ],
  controllers: [],
  providers: [],
})
export class AppModule {}
