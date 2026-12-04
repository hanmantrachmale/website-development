import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { NAV_ITEMS } from '@core/constants/app-routes';
import { NavMenu } from '@shared/components/nav-menu/nav-menu.component';

@Component({
  imports: [RouterOutlet, NavMenu],
  selector: 'app-root',
  styleUrl: './app.scss',
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('website-development');
  protected readonly navItems = NAV_ITEMS;
}
