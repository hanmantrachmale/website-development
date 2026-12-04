import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
      providers: [provideRouter([])],
    }).compileComponents();
  });

  it('should render header, navigation menu and router outlet', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const el = fixture.nativeElement as HTMLElement;
    expect(el.querySelector('.shell-header')?.textContent).toContain('website-development');
    expect(el.querySelectorAll('app-nav-menu nav a').length).toBe(3);
    expect(el.querySelector('router-outlet')).toBeTruthy();
  });
});
