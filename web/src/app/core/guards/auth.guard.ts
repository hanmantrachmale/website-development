import { inject } from '@angular/core';
import { CanActivateFn, CanMatchFn, Router } from '@angular/router';
import { APP_ROUTES } from '@core/constants/app-routes';
import { AuthState } from '@core/services/auth-state';

/**
 * Guard framework (placeholder). Allows everything by default; real
 * authentication/authorization comes with the auth feature.
 * Denied navigations are redirected to the landing page via UrlTree.
 */
export const authGuard: CanActivateFn = () =>
  inject(AuthState).isAuthenticated() || inject(Router).createUrlTree([APP_ROUTES.home]);

/** Same check for `canMatch`, to prevent lazy chunks loading when denied. */
export const authMatchGuard: CanMatchFn = () =>
  inject(AuthState).isAuthenticated() || inject(Router).createUrlTree([APP_ROUTES.home]);

/** Factory scaffold: allow when the user has any of the given roles. */
export const roleGuard =
  (roles: readonly string[]): CanActivateFn =>
  () =>
    inject(AuthState).hasRole(roles) || inject(Router).createUrlTree([APP_ROUTES.home]);
