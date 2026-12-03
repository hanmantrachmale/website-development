import { Routes } from '@angular/router';
import { authGuard } from '@core/guards/auth.guard';

export const EXAMPLE_ROUTES: Routes = [
  {
    path: '',
    canActivate: [authGuard],
    loadComponent: () =>
      import('./pages/example-list/example-list.component').then((m) => m.ExampleList),
  },
];
