# Frontend structure (web/)

Angular 22, standalone components only (no NgModules). "Modules" are folder boundaries. Routing is documented in [routing.md](routing.md).

| Folder | Purpose |
|---|---|
| `src/app/core/` | App-wide singletons: `interceptors/` (auth, error), `guards/`, `services/` (API config, auth state). |
| `src/app/shared/` | Reusable presentational `components/`, `directives/`, `pipes/`, `utils/`. No feature logic. |
| `src/app/features/<feature>/` | Business-domain code, lazy-loaded via `<feature>.routes.ts`. Contains `pages/` (smart), `components/` (presentational), `services/` (data access). |
| `src/app/models/` | Shared TypeScript interfaces/types. |
| `src/environments/` | `environment.ts` (dev) and `environment.prod.ts` (swapped in by `fileReplacements`). No secrets. |

## Conventions
- kebab-case files; PascalCase classes; signals are plain nouns, observables end in `$`.
- Components never call `HttpClient`; use a data-access service.
- Use `inject()`, signals, `@if`/`@for`, strict TypeScript, no `any`.
- Path aliases: `@core`, `@shared`, `@features`, `@models`, `@env`.
- Interceptors and `authGuard` are placeholders for future authentication/authorization.

## Adding a feature
Create `features/<name>/` with `<name>.routes.ts`, `pages/`, `components/`, `services/`, then add a `loadChildren` entry in `app.routes.ts`.
