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
import { NotificationService } from 'src/services/notification.service';
import { FirebaseService } from 'src/services/firebase.service';
import { AnnouncementService } from 'src/services/announcement.service';
import { Articles } from 'src/shared/database/announcement_production/entities/Articles';
import { Categories } from 'src/shared/database/announcement_production/entities/Categories';
import { Announcements } from 'src/shared/database/announcement_production/entities/Announcements';
import { PushRequest } from 'src/shared/database/notification_production/entities/PushRequest';
import { DeviceTokens } from 'src/shared/database/notification_production/entities/DeviceTokens';

@Module({
  imports: [
    TypeOrmModule.forFeature([Users], 'barongConnection'),
    TypeOrmModule.forFeature(
      [Members, Currencies, Orders, Currencies, Accounts],
      'peatioConnection',
    ),
    TypeOrmModule.forFeature([DeviceTokens, PushRequest], 'notificationConnection'),
    TypeOrmModule.forFeature(
      [Articles, Categories, Announcements],
      'announcementConnection',
    ),
  ],
  providers: [
    TasksService,
    PeatioService,
    NotificationService,
    FirebaseService,
    AnnouncementService,
    BarongService,
  ],
})
export class TasksModule {}
