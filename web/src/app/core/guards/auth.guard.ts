import { inject } from '@angular/core';
import { CanActivateFn } from '@angular/router';
import { AuthState } from '@core/services/auth-state';

/** Placeholder guard; real authorization logic comes with the auth feature. */
export const authGuard: CanActivateFn = () => inject(AuthState).isAuthenticated();
