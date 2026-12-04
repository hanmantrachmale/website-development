import { TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import { RouterTestingHarness } from '@angular/router/testing';
import { NavMenu } from './nav-menu.component';

describe('NavMenu', () => {
  it('renders one link per item and marks the active one', async () => {
    TestBed.configureTestingModule({
      providers: [provideRouter([{ path: 'a', children: [] }, { path: 'b', children: [] }])],
    });
    const harness = await RouterTestingHarness.create();
    await harness.navigateByUrl('/a');
    const fixture = TestBed.createComponent(NavMenu);
    fixture.componentRef.setInput('items', [
      { label: 'A', path: '/a' },
      { label: 'B', path: '/b' },
    ]);
    await fixture.whenStable();
    const links = Array.from(
      (fixture.nativeElement as HTMLElement).querySelectorAll('a'),
    ) as HTMLAnchorElement[];
    expect(links.map((l) => l.getAttribute('href'))).toEqual(['/a', '/b']);
    expect(links[0].classList.contains('active')).toBe(true);
    expect(links[1].classList.contains('active')).toBe(false);
  });
});
