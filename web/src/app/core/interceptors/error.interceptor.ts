import { HttpErrorResponse, HttpInterceptorFn } from '@angular/common/http';
import { catchError, throwError } from 'rxjs';
import { ApiError } from '@models/api-error.model';

/** Maps HTTP failures to a safe ApiError and rethrows it. */
export const errorInterceptor: HttpInterceptorFn = (req, next) =>
  next(req).pipe(
    catchError((error: unknown) => {
      const apiError: ApiError =
        error instanceof HttpErrorResponse
          ? { status: error.status, message: error.status === 0 ? 'Network error' : error.statusText }
          : { status: 0, message: 'Unexpected error' };
      return throwError(() => apiError);
    }),
  );
