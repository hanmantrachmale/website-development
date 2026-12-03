import { Injectable, signal } from '@angular/core';

/**
 * Placeholder authentication state. Real sign-in (OIDC / HttpOnly cookie / BFF)
 * is future work; no tokens are stored in localStorage.
 */
@Injectable({ providedIn: 'root' })
export class AuthState {
  private readonly authenticated = signal(true);
  readonly isAuthenticated = this.authenticated.asReadonly();

  setAuthenticated(value: boolean): void {
    this.authenticated.set(value);
  }
}
