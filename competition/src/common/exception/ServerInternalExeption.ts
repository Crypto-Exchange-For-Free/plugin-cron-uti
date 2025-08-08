import { ValidationError } from 'express-validator';

import { HttpStatusCode } from '../constants';
import { ErrorDetail } from '../interfaces/express';
import BaseException from './BaseException';

export default class ServerInternalException extends BaseException {
  constructor(message: ValidationError[] | ErrorDetail) {
    super({
      httpCode: HttpStatusCode.INTERNAL_SERVER_ERROR,
      description: message,
    });
  }
}
