import { Location } from '@angular/common';
import { TestBed } from '@angular/core/testing';
import { provideRouter, Router } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { routes } from './app.routes';

describe('app routes', () => {
  let harness: RouterTestingHarness;
  let router: Router;

  beforeEach(async () => {
    TestBed.configureTestingModule({ providers: [provideRouter(routes)] });
    harness = await RouterTestingHarness.create();
    router = TestBed.inject(Router);
    router.initialNavigation(); // subscribes the router to back/forward (popstate) like app bootstrap does
  });

  it('redirects the default route to home', async () => {
    await harness.navigateByUrl('/');
    expect(router.url).toBe('/home');
    expect(harness.routeNativeElement?.textContent).toContain('Home');
  });

  it('lazy loads about and example pages (deep links)', async () => {
    await harness.navigateByUrl('/about');
    expect(harness.routeNativeElement?.textContent).toContain('About');
    await harness.navigateByUrl('/example');
    expect(router.url).toBe('/example');
  });

  it('renders the 404 page for unknown URLs', async () => {
    await harness.navigateByUrl('/does/not/exist');
    expect(harness.routeNativeElement?.textContent).toContain('404');
  });

  it('supports back and forward navigation', async () => {
    const location = TestBed.inject(Location);
    await harness.navigateByUrl('/home');
    await harness.navigateByUrl('/about');
    location.back();
    await vi.waitFor(() => expect(router.url).toBe('/home'));
    location.forward();
    await vi.waitFor(() => expect(router.url).toBe('/about'));
  });
});
