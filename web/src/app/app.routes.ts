import { Routes } from '@angular/router';
import { APP_ROUTES } from '@core/constants/app-routes';

export const routes: Routes = [
  { path: '', pathMatch: 'full', redirectTo: APP_ROUTES.home },
  {
    path: APP_ROUTES.home,
    loadChildren: () => import('@features/home/home.routes').then((m) => m.HOME_ROUTES),
  },
  {
    path: APP_ROUTES.about,
    loadChildren: () => import('@features/about/about.routes').then((m) => m.ABOUT_ROUTES),
  },
  {
    path: APP_ROUTES.example,
    loadChildren: () => import('@features/example/example.routes').then((m) => m.EXAMPLE_ROUTES),
  },
  {
    path: '**',
    title: '404',
    loadComponent: () =>
      import('@features/not-found/pages/not-found/not-found.component').then((m) => m.NotFound),
  },
];
