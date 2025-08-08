import { Injectable } from '@nestjs/common';
import axios from 'axios';
const FormData = require('form-data');

@Injectable()
export class TelegramService {
  apiUrl: string;
  chatId: string;
  constructor() {
    this.apiUrl = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}`;
    this.chatId = process.env.TELEGRAM_CHAT_ID;
  }
  async sendMessage(text: string, parse_mode?: string): Promise<void> {
    try {
      const url = `${this.apiUrl}/sendMessage`;
      await axios.post(url, {
        chat_id: this.chatId,
        text,
        ...(parse_mode && { parse_mode }),
      });
    } catch (error) {
      console.log(error);

      console.error('Error sending message to Telegram:', error.message);
      throw new Error('Failed to send message to Telegram');
    }
  }

  async sendImageToTelegram(imageBuffer) {
    // Replace 'YOUR_BOT_TOKEN' and 'YOUR_CHAT_ID' with your actual Telegram bot token and chat ID

    const apiUrl = `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendPhoto`;
    const formData = new FormData();

    // Append the image buffer as a file in the form data
    formData.append('photo', imageBuffer, { filename: 'image.png' });
    formData.append('chat_id', this.chatId);

    // Send the image to Telegram using axios or another HTTP library
    const response = await axios.post(apiUrl, formData, {
      headers: {
        ...formData.getHeaders(),
      },
    });

    console.log(response.data);
  }
}