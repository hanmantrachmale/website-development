import { TestBed } from '@angular/core/testing';
import { ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { AuthState } from '@core/services/auth-state';
import { authGuard } from './auth.guard';

describe('authGuard', () => {
  it('reflects auth state', () => {
    const run = () =>
      TestBed.runInInjectionContext(() =>
        authGuard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot),
      );
    expect(run()).toBe(true);
    TestBed.inject(AuthState).setAuthenticated(false);
    expect(run()).toBe(false);
  });
});
