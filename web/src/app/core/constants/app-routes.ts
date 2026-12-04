/** Centralized route path segments. Never hardcode URLs elsewhere. */
export const APP_ROUTES = {
  home: 'home',
  about: 'about',
  example: 'example',
  notFound: '404',
} as const;

export interface NavItem {
  readonly label: string;
  readonly path: string;
}

/** Absolute URL for a route segment. */
export const toUrl = (segment: string): string => `/${segment}`;

export const NAV_ITEMS: readonly NavItem[] = [
  { label: 'Home', path: toUrl(APP_ROUTES.home) },
  { label: 'About', path: toUrl(APP_ROUTES.about) },
  { label: 'Example', path: toUrl(APP_ROUTES.example) },
];
