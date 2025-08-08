import { Injectable, Logger } from '@nestjs/common';
import { Cron } from '@nestjs/schedule';
import { AnnouncementService } from 'src/services/announcement.service';
import { FirebaseService } from 'src/services/firebase.service';
import { NotificationService } from 'src/services/notification.service';
import { PushRequest } from 'src/shared/database/notification_production/entities/PushRequest';
import { processInChunks } from 'src/shared/helpers/batch-async';
import { getRandomTitle } from 'src/shared/helpers/utils';

@Injectable()
export class TasksService {
  private readonly logger = new Logger(TasksService.name);

  constructor(
    private readonly notificationService: NotificationService,
    private readonly firebaseService: FirebaseService,
    private readonly announcementService: AnnouncementService,
  ) {}

  async sendAnnouncementNotifications(articleId: string, push_info: PushRequest) {
    const article = await this.announcementService.getArticleById(articleId);

    if (!article) {
      this.logger.error(`Article ${articleId} not found`);
      return;
    }

    const deviceTokens = await this.notificationService.getDeviceTokens();

    this.logger.debug(`Found ${deviceTokens.length} device tokens`);

    const pushNotificationPromises = deviceTokens.map(({ deviceToken }) =>
      this.firebaseService.sendNotification({
        token: deviceToken,
        title: getRandomTitle(),
        body: article.headline,
        custom_data: {
          screen_type: push_info.screenType,
          detail_id: articleId, 
        }
      }),
    );

    return await processInChunks(pushNotificationPromises, 10);
  }

  // Cron every 1 minutes
  @Cron('*/1 * * * *')
  async handlePushNotifications() {
    // Check firebase environment variables
    if (!process.env.FIREBASE_PROJECT_ID) {
      this.logger.error('FIREBASE_PROJECT_ID is required');
      return;
    }

    const pushRequests = await this.notificationService.getPendingPushRequest();

    if (pushRequests.length === 0) {
      this.logger.debug('No pending notifications');
      return;
    }

    this.logger.debug(`Found ${pushRequests.length} pending notifications`);

    const firstPendingRequest = pushRequests[0];

    this.logger.debug(`Processing notification ${firstPendingRequest.id}`);

    if (firstPendingRequest.screenType === 'announcement') {
      const results = await this.sendAnnouncementNotifications(
        firstPendingRequest.detailId,
        firstPendingRequest,
      );
      const successTotal = results.filter(
        (result) => result.status === 'fulfilled',
      ).length;
      const failedTotal = results.filter(
        (result) => result.status === 'rejected',
      ).length;

      await this.notificationService.updatePushRequest(
        firstPendingRequest.id,
        successTotal,
        failedTotal,
      );
      this.logger.debug(`Notification ${firstPendingRequest.id} processed`);
      return;
    }
  }

  @Cron('0 0 * * *')
  async clearExpiredTokens() {
    this.logger.debug('Clearing expired tokens');
    const deviceTokens = await this.notificationService.getDeviceTokens();

    for (const token of deviceTokens) {
      try {
        await this.firebaseService.getInstanceId(token.deviceToken);
      } catch (error) {
        await this.notificationService.deleteToken(token.deviceToken);
      }
    }

    this.logger.debug('Expired tokens cleared');
  }
}
