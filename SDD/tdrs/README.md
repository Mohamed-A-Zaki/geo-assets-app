# Technical Decisions (TDRs)

Each record is one technical decision, approved or pending. Records reference the product rules (PRDs) they serve, not restate them.

## Index

| ID | Title | Status | Summary |
|---|---|---|---|
| [TDR-001](TDR-001-monorepo-and-tooling.md) | Use a Turborepo monorepo with npm Workspaces | Approved | Turborepo + npm Workspaces + Node/TypeScript. |
| [TDR-002](TDR-002-frontend-framework-and-build.md) | Build the frontend with React, Vite, and TypeScript | Approved | React SPA on Vite, TypeScript. |
| [TDR-003](TDR-003-ui-and-styling.md) | Use Mantine v9 with Tailwind CSS v4 for UI and styling | Superseded by [TDR-021](TDR-021-design-system-integration.md) | Mantine v9 + Tailwind v4 via tailwind-preset-mantine. |
| [TDR-004](TDR-004-state-management.md) | Use TanStack Query for server state and Zustand for client state | Approved | Server data in TanStack Query; UI state in Zustand. |
| [TDR-005](TDR-005-forms-notifications-routing.md) | Use React Router, Mantine Form, and Mantine Notifications | Approved | Routing, forms, and notifications plumbing. |
| [TDR-006](TDR-006-maps.md) | Use Leaflet and React Leaflet for the interactive map | Approved | Leaflet + React Leaflet; OSM tiles in dev. |
| [TDR-007](TDR-007-frontend-testing.md) | Test the frontend with Vitest, React Testing Library, and Playwright | Approved | Unit/integration + browser E2E. |
| [TDR-008](TDR-008-backend-framework.md) | Build the backend with NestJS 12.x and TypeScript (ESM) | Approved | NestJS 12.x feature modules, ESM. |
| [TDR-009](TDR-009-api-style.md) | Expose a REST API | Approved | REST over HTTP/JSON; versioning deferred. |
| [TDR-010](TDR-010-orm.md) | Use TypeORM for data access | Approved | TypeORM entities and repositories. |
| [TDR-011](TDR-011-database.md) | Use PostgreSQL with PostGIS as the database | Approved | PostgreSQL + PostGIS, Point/SRID 4326. |
| [TDR-012](TDR-012-migrations.md) | Manage schema changes with TypeORM migrations | Approved | Migrations; no synchronize in production. |
| [TDR-013](TDR-013-backend-validation.md) | Validate backend input with class-validator and a global ValidationPipe | Approved | DTO validation with whitelist/forbid/transform. |
| [TDR-014](TDR-014-backend-testing.md) | Test the backend with the NestJS test runner, Vitest, and Supertest | Approved | Unit/integration + Supertest API E2E. |
| [TDR-015](TDR-015-authentication.md) | Authenticate with JWT access tokens in the Bearer header | Approved | JWT access token; no refresh in MVP. |
| [TDR-016](TDR-016-password-hashing.md) | Hash passwords with Argon2id | Approved | Argon2id hashing. |
| [TDR-017](TDR-017-browser-token-storage.md) | Store the access token in localStorage in the browser | Approved | Token in localStorage with XSS mitigations. |
| [TDR-018](TDR-018-api-response-format.md) | Use a consistent JSON envelope for success and error responses | Approved | `{ data }` / `{ error: { code, message, details } }`. |
| [TDR-019](TDR-019-local-infrastructure.md) | Run local infrastructure with Docker Compose | Approved | Docker Compose with PostgreSQL + PostGIS. |
| [TDR-020](TDR-020-api-documentation.md) | Document the REST API with Swagger (OpenAPI) | Approved | Swagger/OpenAPI via `@nestjs/swagger`; gated in production. |
| [TDR-021](TDR-021-design-system-integration.md) | Use the Mantine theme plus Tailwind via tailwind-preset-mantine as the whole design system | Approved | Thin Mantine theme + generated stylesheet; no `--geo-*` layer or wrappers. |

## Stack at a glance

| Layer | Choice | TDR |
|---|---|---|
| Repository & task runner | Turborepo + npm Workspaces | [TDR-001](TDR-001-monorepo-and-tooling.md) |
| Language | TypeScript (strict) | [TDR-001](TDR-001-monorepo-and-tooling.md) |
| Frontend build | React + Vite | [TDR-002](TDR-002-frontend-framework-and-build.md) |
| UI & styling | Mantine v9 + Tailwind CSS v4 (tailwind-preset-mantine) | [TDR-021](TDR-021-design-system-integration.md) |
| State | TanStack Query + Zustand | [TDR-004](TDR-004-state-management.md) |
| Forms / notifications / routing | Mantine Form, Mantine Notifications, React Router | [TDR-005](TDR-005-forms-notifications-routing.md) |
| Maps | Leaflet + React Leaflet | [TDR-006](TDR-006-maps.md) |
| Frontend tests | Vitest + React Testing Library + Playwright | [TDR-007](TDR-007-frontend-testing.md) |
| Backend framework | NestJS 12.x + TypeScript (ESM) | [TDR-008](TDR-008-backend-framework.md) |
| API style | REST (unversioned for MVP) | [TDR-009](TDR-009-api-style.md) |
| ORM | TypeORM | [TDR-010](TDR-010-orm.md) |
| Database | PostgreSQL + PostGIS | [TDR-011](TDR-011-database.md) |
| Migrations | TypeORM migrations | [TDR-012](TDR-012-migrations.md) |
| Validation | class-validator + class-transformer + ValidationPipe | [TDR-013](TDR-013-backend-validation.md) |
| Backend tests | NestJS runner (Vitest) + Supertest | [TDR-014](TDR-014-backend-testing.md) |
| Authentication | JWT access token, Bearer header, no refresh | [TDR-015](TDR-015-authentication.md) |
| Password hashing | Argon2id | [TDR-016](TDR-016-password-hashing.md) |
| Token storage | localStorage | [TDR-017](TDR-017-browser-token-storage.md) |
| API responses | Consistent JSON envelope | [TDR-018](TDR-018-api-response-format.md) |
| Local infrastructure | Docker Compose + PostgreSQL/PostGIS | [TDR-019](TDR-019-local-infrastructure.md) |
| API documentation | Swagger / OpenAPI 3 (`@nestjs/swagger`) | [TDR-020](TDR-020-api-documentation.md) |

## Not approved (pending)

None. All TDRs for this run are Approved.

### Unconfirmed defaults

None.

## Deferred decisions

Recorded here, not decided yet; each becomes a TDR (or a note) when it matters:
- Production hosting/platform, domain, and TLS.
- CI/CD pipeline and branching strategy.
- Observability: logging, monitoring, error tracking, health checks.
- Backups and data retention.
- Production map tile provider (OpenStreetMap-based tiles in development).
- API versioning scheme.
- Rate limiting, brute-force protection, and broader security hardening.
- Numeric test-coverage thresholds.
- Exact Node.js version pinning (the spec states supported ranges; exact versions are pinned at setup).
