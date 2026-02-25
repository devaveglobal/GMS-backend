import {
  ExceptionFilter,
  Catch,
  ArgumentsHost,
  HttpException,
  HttpStatus,
  Logger,
} from '@nestjs/common';

@Catch()
export class GlobalExceptionsFilter implements ExceptionFilter {
  private readonly logger = new Logger(GlobalExceptionsFilter.name);

  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let errorMessages: string[] = ['Internal server error'];

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const res = exception.getResponse();

      if (typeof res === 'object') {
        if (Array.isArray(res['message'])) {
          errorMessages = res['message'];
        } else if (typeof res['message'] === 'string') {
          errorMessages = [res['message']];
        } else {
          errorMessages = [JSON.stringify(res)];
        }
      } else if (typeof res === 'string') {
        errorMessages = [res];
      }
    } else if (exception instanceof Error) {
      errorMessages = [exception.message];
    }
    this.logger.error(
      {
        message: errorMessages,
        stack: exception instanceof Error ? exception.stack : null,
        path: request.url,
      },
      exception instanceof Error ? exception.stack : undefined,
    );
    response.status(status).json({
      success: false,
      error: errorMessages,
      statusCode: status,
    });
  }
}
