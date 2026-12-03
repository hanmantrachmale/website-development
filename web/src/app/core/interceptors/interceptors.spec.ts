import { HttpClient, provideHttpClient, withInterceptors } from '@angular/common/http';
import { HttpTestingController, provideHttpClientTesting } from '@angular/common/http/testing';
import { TestBed } from '@angular/core/testing';
import { ApiError } from '@models/api-error.model';
import { authInterceptor } from './auth.interceptor';
import { errorInterceptor } from './error.interceptor';

describe('interceptors', () => {
  let http: HttpClient;
  let ctrl: HttpTestingController;

  beforeEach(() => {
    TestBed.configureTestingModule({
      providers: [
        provideHttpClient(withInterceptors([authInterceptor, errorInterceptor])),
        provideHttpClientTesting(),
      ],
    });
    http = TestBed.inject(HttpClient);
    ctrl = TestBed.inject(HttpTestingController);
  });

  it('passes requests through', () => {
    let result: unknown;
    http.get('/x').subscribe((r) => (result = r));
    ctrl.expectOne('/x').flush({ ok: true });
    expect(result).toEqual({ ok: true });
  });

  it('maps errors to ApiError', () => {
    let err: ApiError | undefined;
    http.get('/x').subscribe({ error: (e: ApiError) => (err = e) });
    ctrl.expectOne('/x').flush('nope', { status: 500, statusText: 'Server Error' });
    expect(err).toEqual({ status: 500, message: 'Server Error' });
  });
});
