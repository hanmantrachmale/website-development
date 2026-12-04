import { TestBed } from '@angular/core/testing';
import {
  ActivatedRouteSnapshot,
  PartialMatchRouteSnapshot,
  Route,
  Router,
  RouterStateSnapshot,
  UrlSegment,
  UrlTree,
} from '@angular/router';
import { AuthState } from '@core/services/auth-state';
import { authGuard, authMatchGuard, roleGuard } from './auth.guard';

const activate = (guard: typeof authGuard) =>
  TestBed.runInInjectionContext(() => guard({} as ActivatedRouteSnapshot, {} as RouterStateSnapshot));

describe('guards', () => {
  it('authGuard allows by default and redirects to home when denied', () => {
    expect(activate(authGuard)).toBe(true);
    TestBed.inject(AuthState).setAuthenticated(false);
    const result = activate(authGuard);
    expect(result).toBeInstanceOf(UrlTree);
    expect(TestBed.inject(Router).serializeUrl(result as UrlTree)).toBe('/home');
  });

  it('authMatchGuard allows by default and redirects when denied', () => {
    const run = () =>
      TestBed.runInInjectionContext(() => authMatchGuard({} as Route, [] as UrlSegment[], {} as PartialMatchRouteSnapshot));
    expect(run()).toBe(true);
    TestBed.inject(AuthState).setAuthenticated(false);
    expect(run()).toBeInstanceOf(UrlTree);
  });

  it('roleGuard requires one of the roles', () => {
    const guard = roleGuard(['admin']);
    expect(activate(guard)).toBeInstanceOf(UrlTree);
    TestBed.inject(AuthState).setRoles(['admin']);
    expect(activate(guard)).toBe(true);
  });
});
