import {
  Injectable,
  NestInterceptor,
  ExecutionContext,
  CallHandler,
} from '@nestjs/common';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import * as fs from 'fs';

@Injectable()
export class CleanupFilesInterceptor implements NestInterceptor {
  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    return next.handle().pipe(
      catchError((err) => {
        const request = context.switchToHttp().getRequest();

        const filesToCleanup: Express.Multer.File[] = [];

        if (request.file) {
          filesToCleanup.push(request.file);
        }

        if (request.files) {
          if (Array.isArray(request.files)) {
            filesToCleanup.push(...request.files);
          } else if (typeof request.files === 'object') {
            Object.values(request.files).forEach((fileArray) => {
              if (Array.isArray(fileArray)) {
                filesToCleanup.push(...fileArray);
              }
            });
          }
        }

        filesToCleanup.forEach((file) => {
          if (file.path && fs.existsSync(file.path)) {
            fs.unlink(file.path, (error) => {
              if (error) {
                console.error(`❌ Error borrando archivo: ${file.path}`, error);
              } else {
                console.log(`🧹 Limpieza automática: ${file.path} eliminado.`);
              }
            });
          }
        });

        return throwError(() => err);
      }),
    );
  }
}
