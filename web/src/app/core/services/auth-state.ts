import { Injectable, signal } from '@angular/core';

/**
 * Placeholder authentication state. Real sign-in (OIDC / HttpOnly cookie / BFF)
 * is future work; no tokens are stored in localStorage.
 */
@Injectable({ providedIn: 'root' })
export class AuthState {
  private readonly authenticated = signal(true);
  private readonly userRoles = signal<readonly string[]>([]);
  readonly isAuthenticated = this.authenticated.asReadonly();
  readonly roles = this.userRoles.asReadonly();

  setAuthenticated(value: boolean): void {
    this.authenticated.set(value);
  }

  setRoles(roles: readonly string[]): void {
    this.userRoles.set(roles);
  }

  /** True when the user has at least one of the given roles. */
  hasRole(required: readonly string[]): boolean {
    const current = this.userRoles();
    return required.some((role) => current.includes(role));
  }
}
