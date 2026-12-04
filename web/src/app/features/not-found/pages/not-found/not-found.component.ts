import { Component } from '@angular/core';
import { RouterLink } from '@angular/router';
import { APP_ROUTES, toUrl } from '@core/constants/app-routes';

@Component({
  selector: 'app-not-found',
  imports: [RouterLink],
  template: `
    <h1>404 - Page not found</h1>
    <p>The page you are looking for does not exist.</p>
    <a [routerLink]="homeUrl">Back to home</a>
  `,
})
export class NotFound {
  protected readonly homeUrl = toUrl(APP_ROUTES.home);
}
