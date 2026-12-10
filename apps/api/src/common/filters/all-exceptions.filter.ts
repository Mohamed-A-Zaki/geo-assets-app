import {
  ArgumentsHost,
  Catch,
  ExceptionFilter,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import type { ApiErrorBody, ApiFieldError } from '@geo/shared-types';
import type { Response } from 'express';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const response = host.switchToHttp().getResponse<Response>();
    if (response.headersSent) {
      return;
    }

    const status =
      exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
    const error = this.toErrorBody(exception);

    if (status >= HttpStatus.INTERNAL_SERVER_ERROR) {
      this.logger.error(
        exception instanceof Error ? (exception.stack ?? exception.message) : String(exception),
      );
    }

    response.status(status).json({ error });
  }

  private toErrorBody(exception: unknown): ApiErrorBody {
    if (exception instanceof HttpException) {
      const payload = exception.getResponse();
      if (typeof payload === 'string') {
        return { code: this.codeForStatus(exception.getStatus()), message: payload };
      }
      if (this.isErrorBody(payload)) {
        return payload;
      }

      const record = payload as { message?: string | string[]; error?: string };
      if (Array.isArray(record.message)) {
        const details: ApiFieldError[] = record.message.map((message) => ({
          field: '',
          message,
        }));
        return { code: 'VALIDATION_ERROR', message: 'بيانات غير صالحة', details };
      }

      return {
        code: this.codeForStatus(exception.getStatus()),
        message: record.message ?? exception.message,
      };
    }

    return { code: 'INTERNAL_ERROR', message: 'حدث خطأ غير متوقع' };
  }

  private isErrorBody(value: unknown): value is ApiErrorBody {
    return (
      typeof value === 'object' &&
      value !== null &&
      'code' in value &&
      'message' in value &&
      typeof (value as { code: unknown }).code === 'string' &&
      typeof (value as { message: unknown }).message === 'string'
    );
  }

  private codeForStatus(status: number): string {
    switch (status) {
      case HttpStatus.BAD_REQUEST:
        return 'BAD_REQUEST';
      case HttpStatus.UNAUTHORIZED:
        return 'UNAUTHORIZED';
      case HttpStatus.FORBIDDEN:
        return 'FORBIDDEN';
      case HttpStatus.NOT_FOUND:
        return 'NOT_FOUND';
      case HttpStatus.CONFLICT:
        return 'CONFLICT';
      default:
        return 'HTTP_ERROR';
    }
  }
}
