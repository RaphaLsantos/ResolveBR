import {
  CallHandler,
  ExecutionContext,
  Injectable,
  Logger,
  NestInterceptor,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';

@Injectable()
export class LoggingInterceptor implements NestInterceptor {
  private readonly logger = new Logger(LoggingInterceptor.name);

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const req = context.switchToHttp().getRequest();
    const { method, url } = req;

    this.logger.log(`${method} ${url}`);

    return next.handle().pipe(
      tap(() => this.logger.log(`Completed ${method} ${url}`)),
      catchError((err) => {
        this.logger.error(`Failed ${method} ${url}`);
        return throwError(() => err);
      }),
    );
  }
}
