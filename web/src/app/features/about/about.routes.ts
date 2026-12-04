import { Routes } from '@angular/router';

export const ABOUT_ROUTES: Routes = [
  {
    path: '',
    title: 'About',
    loadComponent: () => import('./pages/about/about.component').then((m) => m.About),
  },
];
