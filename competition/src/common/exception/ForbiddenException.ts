import { ValidationError } from 'express-validator';

import { HttpStatusCode } from '../constants';
import { ErrorDetail } from '../interfaces/express';
import BaseException from './BaseException';

export default class ForbiddenException extends BaseException {
  constructor(message: ValidationError[] | ErrorDetail) {
    super({
      httpCode: HttpStatusCode.FORBIDDEN,
      description: message,
    });
  }
}
