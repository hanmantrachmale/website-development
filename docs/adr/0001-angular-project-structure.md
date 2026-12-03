# ADR 0001: Angular project structure

- Status: Accepted

## Decision
Organise `web/src/app` into `core/`, `shared/`, `features/<feature>/` and `models/`, using standalone components and lazy-loaded route files. Environment configuration lives in `src/environments` with a production file replacement.

## Consequences
Clear separation of concerns; features load lazily; no NgModules. See `docs/architecture/frontend-structure.md`.
