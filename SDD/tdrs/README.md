# Technical decisions (TDRs)

One decision per file. Each TDR links the PRDs it serves. The feature map is in [`../features/README.md`](../features/README.md) and the product decisions in [`../prds/README.md`](../prds/README.md).

## Index

| ID | Decision | Status | Summary |
|---|---|---|---|
| [TDR-001](TDR-001-reuse-current-stack.md) | Reuse the current stack | Approved | Keep the existing monorepo stack; authentication changes to access + refresh tokens. |
| [TDR-002](TDR-002-monorepo-npm-workspaces-turborepo.md) | Monorepo with npm workspaces and Turborepo | Approved | One repository with `apps/web`, `apps/api`, and shared packages. |
| [TDR-003](TDR-003-separate-spa-rest-api.md) | Separate SPA and REST API (modular monolith) | Approved | React SPA calling a NestJS REST API. |
| [TDR-004](TDR-004-react-vite-spa.md) | React + Vite SPA with React Router | Approved | Client-side rendered app with guarded routes. |
| [TDR-005](TDR-005-mantine-tailwind-ui.md) | Mantine + Tailwind CSS | Approved | Accessible components plus utility styling from shared tokens. |
| [TDR-006](TDR-006-tanstack-query-zustand.md) | TanStack Query + Zustand | Approved | Server cache with TanStack Query; small client state with Zustand. |
| [TDR-007](TDR-007-mantine-form-notifications.md) | Mantine Form + Notifications | Approved | Form state and validation feedback with Mantine. |
| [TDR-008](TDR-008-i18next-rtl.md) | i18next + react-i18next (AR/EN, RTL) | Approved | Arabic default, English switch, RTL layout. |
| [TDR-009](TDR-009-nestjs-backend.md) | NestJS backend | Approved | Domain modules, DI, guards, validation. |
| [TDR-010](TDR-010-rest-contract-envelope.md) | Versioned REST contract and error envelope | Approved | `/api/v1` with `{data}` and `{error:{code,message,details}}`. |
| [TDR-011](TDR-011-class-validator.md) | class-validator input validation | Approved | Global validation pipe; unknown fields rejected. |
| [TDR-012](TDR-012-openapi-swagger.md) | OpenAPI + Swagger | Approved | Generated contract and interactive docs. |
| [TDR-013](TDR-013-postgresql-postgis.md) | PostgreSQL + PostGIS | Approved | Geography points; proximity with `ST_DWithin`. |
| [TDR-014](TDR-014-typeorm-migrations.md) | TypeORM + migrations | Approved | Entities in code; versioned migrations. |
| [TDR-015](TDR-015-year-based-asset-number.md) | Asset number `AST-YYYY-NNNNNN` | Approved | Per-year sequence, unique and immutable. |
| [TDR-016](TDR-016-server-side-pagination.md) | Server-side pagination | Approved | `page`/`limit` with `meta.total`. |
| [TDR-017](TDR-017-access-refresh-jwt-cookies.md) | Access + refresh JWT in httpOnly cookies | Approved | 15-minute access, 30-day rotating refresh. |
| [TDR-018](TDR-018-argon2id-password-hashing.md) | Argon2id password hashing | Approved | OWASP baseline parameters. |
| [TDR-019](TDR-019-nestjs-guards-roles.md) | NestJS guards + roles | Approved | Server-side role enforcement on every request. |
| [TDR-020](TDR-020-vercel-hosting.md) | Vercel hosting for SPA and API | Approved | SPA static build; NestJS as Serverless Functions. |
| [TDR-021](TDR-021-managed-postgresql-pooling.md) | Managed PostgreSQL + pooling | Approved | PostGIS-capable managed database with pooled connections. |
| [TDR-022](TDR-022-object-storage-images.md) | Object storage for asset images | Approved | One image per asset; JPEG/PNG/WebP up to 5 MB. |
| [TDR-023](TDR-023-docker-compose-local.md) | Docker Compose local development | Approved | Local PostgreSQL + PostGIS via Compose. |
| [TDR-024](TDR-024-frontend-testing.md) | Frontend testing | Approved | Vitest + RTL + Playwright. |
| [TDR-025](TDR-025-backend-testing.md) | Backend testing | Approved | Vitest + Supertest against a test database. |
| [TDR-026](TDR-026-leaflet-osm.md) | Leaflet + OpenStreetMap tiles | Approved | Status markers, popups, map-click location. |

## Stack at a glance

| Layer | Chosen technology |
|---|---|
| Language | TypeScript |
| Repository and tooling | npm workspaces + Turborepo |
| Architecture | Separate SPA + REST API (modular monolith) |
| Frontend | React 18 + Vite + React Router |
| UI | Mantine + Tailwind CSS |
| Client state and data | TanStack Query + Zustand |
| Forms and feedback | Mantine Form + Mantine Notifications |
| Internationalization | i18next + react-i18next (Arabic default, English, RTL) |
| Backend | NestJS |
| API style | REST `/api/v1` with data/error envelope |
| Validation | class-validator + class-transformer |
| API documentation | OpenAPI + Swagger |
| Database | PostgreSQL + PostGIS |
| ORM and migrations | TypeORM + migrations |
| Asset numbering | `AST-YYYY-NNNNNN` per-year sequence |
| List pagination | Server-side `page`/`limit` |
| Authentication | Access + refresh JWT in httpOnly cookies (15 min / 30 days rotated) |
| Password hashing | Argon2id |
| Authorization | NestJS guards + roles decorator |
| Hosting | Vercel (SPA static + NestJS Serverless Functions) |
| Database hosting | Managed PostgreSQL + PostGIS with pooling |
| Image storage | Object storage (Vercel Blob or S3-compatible) |
| Local development | Docker Compose (PostgreSQL + PostGIS) |
| Frontend testing | Vitest + React Testing Library + Playwright |
| Backend testing | Vitest + Supertest |
| Map | Leaflet + OpenStreetMap-compatible tiles |

## Not approved (pending)

None. Every decision in this folder is Approved.

## Deferred decisions

These do not block the current steps and will be decided before or during deployment:

- The exact managed PostgreSQL provider (Neon, Supabase, Railway, or similar) and region.
- The object storage provider (Vercel Blob or an S3-compatible service).
- The production tile provider for Leaflet if public OSM limits are reached.
- CI/CD pipeline, branching strategy, and automated migration on deploy.
- Observability: logging, error tracking, and health checks.
- Backup, retention, and restore policy.
- Availability and response-time targets.
- Design tokens integration details, handled by the design system step.

## Glossary

- **Access token:** a short-lived JWT that authorizes API requests.
- **Refresh token:** a longer-lived, rotating JWT used to obtain a new access token.
- **SPA:** single-page application.
- **Serverless Function:** a stateless Vercel function that runs the API per request.
