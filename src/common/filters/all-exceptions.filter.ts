import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';
import { Request, Response } from 'express';
import { QueryFailedError, EntityNotFoundError } from 'typeorm';
import { DbErrorMessages } from '../common-db-codes.class';

@Catch()
export class AllExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(AllExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse<Response>();
    const request = ctx.getRequest<Request>();

    const isProduction = process.env.APP_ENV === 'PROD';

    let statusCode = HttpStatus.INTERNAL_SERVER_ERROR;
    let message: string | string[] = 'Error interno del servidor';
    let error = 'Internal Server Error';

    if (exception instanceof HttpException) {
      statusCode = exception.getStatus();
      const res = exception.getResponse();

      if (typeof res === 'object' && res !== null) {
        const resObj = res as Record<string, any>;
        message = resObj.message || 'Error en la solicitud';
        error = resObj.error || exception.name;
      } else {
        message = res;
        error = exception.name;
      }
    } else if (exception instanceof EntityNotFoundError) {
      statusCode = HttpStatus.NOT_FOUND;
      message = 'El recurso solicitado no fue encontrado';
      const entityName =
        typeof exception.entityClass === 'function'
          ? exception.entityClass.name
          : 'Recurso';
      error = isProduction
        ? 'Not Found'
        : `No se encontró la entidad '${entityName}'`;
    } else if (exception instanceof QueryFailedError) {
      const driverError = (exception as any).driverError;
      const code = driverError?.code;

      const technicalDetail =
        driverError?.detail || driverError?.message || exception.message;

      const dbErrorMessage = DbErrorMessages(
        code,
        isProduction,
        technicalDetail,
      );

      statusCode = dbErrorMessage.statusCode;
      message = dbErrorMessage.message;
      error = dbErrorMessage.error;
    }

    if (statusCode >= HttpStatus.INTERNAL_SERVER_ERROR) {
      this.logger.error(
        `HTTP ${statusCode} [${request.method}] ${request.url}`,
        exception instanceof Error ? exception.stack : String(exception),
      );
    } else {
      this.logger.warn(
        `HTTP ${statusCode} [${request.method}] ${request.url} - ${JSON.stringify(message)}`,
      );
    }

    response.status(statusCode).json({
      message,
      error,
      statusCode,
    });
  }
}
