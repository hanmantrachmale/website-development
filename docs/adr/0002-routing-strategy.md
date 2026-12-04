# ADR 0002: Routing strategy

## Status
Accepted

## Context
KAN-15 requires lazy loading, a default route, a 404 page, guards and centralized paths.

## Decision
- Standalone `Routes` arrays per feature, lazy-loaded with `loadChildren`/`loadComponent`.
- Paths centralized in `core/constants/app-routes.ts`.
- Landing page is `/home`; the `**` route renders a NotFound page instead of redirecting.
- Functional guards (`canActivate`, `canMatch`, role factory) in `core/guards`, allow-by-default until real authentication exists.

## Consequences
New features only need a constant, a routes file and one entry in `app.routes.ts`.
See `docs/architecture/routing.md`.
