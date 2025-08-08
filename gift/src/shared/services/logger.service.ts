import { Injectable } from '@nestjs/common';
import * as winston from 'winston';

@Injectable()
export class LoggerService {
  private readonly logger: winston.Logger;

  constructor() {
    this.logger = winston.createLogger({
      transports: [
        new winston.transports.File({
          filename: 'logs/app.log',
          level: 'info',
        }),
      ],
    });
  }

  log(message: string, code: string) {
    this.logger.log({
      date: new Date().toISOString(),
      level: 'info',
      message,
      code,
    });
  }

  error(message: string, code: string) {
    this.logger.log({
      date: new Date().toISOString(),
      level: 'error',
      message,
      code,
    });
  }
}
