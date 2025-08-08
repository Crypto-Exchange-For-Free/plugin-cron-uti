import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { DeviceTokens } from 'src/shared/database/notification_production/entities/DeviceTokens';
import { PushRequest } from 'src/shared/database/notification_production/entities/PushRequest';
import { Repository } from 'typeorm';

@Injectable()
export class NotificationService {
  constructor(
    @InjectRepository(PushRequest, 'notificationConnection')
    private readonly pushRequestRepository: Repository<PushRequest>,
    @InjectRepository(DeviceTokens, 'notificationConnection')
    private readonly deviceTokensRepository: Repository<DeviceTokens>,
  ) {}

  getPendingPushRequest() {
    return this.pushRequestRepository.find({
      where: {
        status: 'pending',
      },
    });
  }

  getDeviceTokens() {
    return this.deviceTokensRepository.find({
      select: ['deviceToken'],
    });
  }

  updatePushRequest(requestId: number, success: number, failed: number) {
    return this.pushRequestRepository.update(
      { id: requestId },
      {
        successTokens: success,
        failedTokens: failed,
        status: 'finished',
      },
    );
  }

  deleteToken(deviceToken: string) {
    return this.deviceTokensRepository.delete(deviceToken);
  }
}
