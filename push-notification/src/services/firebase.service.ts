import { Injectable } from '@nestjs/common';
import * as admin from 'firebase-admin';

@Injectable()
export class FirebaseService {
  private readonly messaging: admin.messaging.Messaging;

  constructor() {
    this.messaging = admin.messaging();
  }

  getInstanceId(fcmToken: string) {
    // It's important to supply the FCM token to prevent a timeout to an API call
    if (!fcmToken) {
      throw new Error('FCM token is required');
    }

    return this.messaging.send({ token: fcmToken }, true);
  }

  async sendNotification(props: {
    token: string;
    title: string;
    body: string;
    custom_data?: {
      [key: string]: string;
    };
  }) {
    const { title, body, token, custom_data } = props;

    // Trim title and body to ensure they don't exceed the limit
    const titleMaxLength = 100; // Adjust these values according to your needs
    const bodyMaxLength = 412;

    const trimmedTitle =
      title.length > titleMaxLength
        ? title.slice(0, titleMaxLength) + '...'
        : title;

    const trimmedBody =
      body.length > bodyMaxLength ? body.slice(0, bodyMaxLength) + '...' : body;

    const message = {
      notification: {
        title: trimmedTitle,
        body: trimmedBody,
      },
      ...(custom_data && { data: custom_data }),
      token: token,
    };

    return await this.messaging.send(message);
  }
}
