import { HttpInterceptorFn } from '@angular/common/http';

/**
 * Placeholder for future API authentication. Currently a passthrough.
 * Prefer HttpOnly cookies / BFF over storing tokens in localStorage.
 */
export const authInterceptor: HttpInterceptorFn = (req, next) => next(req);
