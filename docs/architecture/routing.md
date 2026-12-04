# Routing

Routing uses Angular Router with standalone, lazy-loaded route arrays. No NgModules.

## Route table

| Path | Target | Notes |
| --- | --- | --- |
| `` | redirect to `/home` | `pathMatch: 'full'` |
| `/home` | `features/home` (lazy) | landing page |
| `/about` | `features/about` (lazy) | placeholder page |
| `/example` | `features/example` (lazy) | guarded by `authGuard` |
| `**` | `features/not-found` | 404 page, rendered at the unknown URL |

## Constants

All path segments live in `core/constants/app-routes.ts` (`APP_ROUTES`, `NAV_ITEMS`, `toUrl`).
Use them in routes, redirects, `routerLink` and the nav menu; do not hardcode URLs.

## Adding a feature route

1. Add a segment to `APP_ROUTES` (and `NAV_ITEMS` if it belongs in the menu).
2. Create `features/<name>/<name>.routes.ts` exporting a `Routes` array with `loadComponent` and a `title`.
3. Register it in `app.routes.ts` with `loadChildren`, **above** the `**` route.

## Guards

Functional guards in `core/guards/auth.guard.ts`: `authGuard` (canActivate), `authMatchGuard`
(canMatch, avoids loading the lazy chunk) and `roleGuard(roles)`. They allow access by default
(`AuthState` is a placeholder) and redirect denied users to `/home` with a `UrlTree`.
Attach with `canActivate: [authGuard]` or `canMatch: [authMatchGuard]`.

## Router features

`provideRouter` enables component input binding and scroll position restoration. Back/forward
work through the default `PathLocationStrategy`.

## Deep linking

Deep links (e.g. `/about`) need the host to fall back to `index.html` for unknown paths.
The Angular dev server does this already; production hosting must be configured accordingly.
