import { Component, input } from '@angular/core';
import { RouterLink, RouterLinkActive } from '@angular/router';
import type { NavItem } from '@core/constants/app-routes';

/** Presentational navigation menu: items in, links out. */
@Component({
  selector: 'app-nav-menu',
  imports: [RouterLink, RouterLinkActive],
  template: `
    <nav aria-label="Main navigation">
      <ul>
        @for (item of items(); track item.path) {
          <li>
            <a [routerLink]="item.path" routerLinkActive="active">{{ item.label }}</a>
          </li>
        }
      </ul>
    </nav>
  `,
  styles: `
    ul {
      display: flex;
      gap: 1rem;
      list-style: none;
      margin: 0;
      padding: 0;
    }
    a.active {
      font-weight: bold;
    }
  `,
})
export class NavMenu {
  readonly items = input.required<readonly NavItem[]>();
}
