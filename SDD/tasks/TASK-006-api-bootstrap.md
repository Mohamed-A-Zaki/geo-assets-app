# TASK-006: Bootstrap the NestJS API with config, validation, envelope, TypeORM, Swagger, and health

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Build
- **Depends on:** [TASK-001](TASK-001-monorepo-scaffold.md), [TASK-002](TASK-002-shared-types-package.md), [TASK-005](TASK-005-local-infrastructure.md)
- **Blocked by:** None
- **Sources:** [TDR-008](../tdrs/TDR-008-backend-framework.md), [TDR-009](../tdrs/TDR-009-api-style.md), [TDR-010](../tdrs/TDR-010-orm.md), [TDR-013](../tdrs/TDR-013-backend-validation.md), [TDR-018](../tdrs/TDR-018-api-response-format.md), [TDR-020](../tdrs/TDR-020-api-documentation.md), [ARCH-010](../ARCHITECTURE.md#arch-010), [ARCH-011](../ARCHITECTURE.md#arch-011), [ARCH-017](../ARCHITECTURE.md#arch-017), [ARCH-018](../ARCHITECTURE.md#arch-018)
- **Touches:** `apps/api/src/main.ts`, `apps/api/src/app.module.ts`, `apps/api/src/config/`, `apps/api/src/common/`, `apps/api/src/database/`, `apps/api/.env.example`
- **Thread:** None
- **Issue:** [#18](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/18)

## What
Create the runnable NestJS API shell with configuration, global validation, the response envelope, a TypeORM data source, Swagger, and a health endpoint.

**Out of scope:** entities and migrations ([TASK-009](TASK-009-organizations-users-schema.md)); the registration endpoint ([TASK-011](TASK-011-registration-endpoint.md)); authentication ([FEAT-002](../features/FEAT-002-authentication-and-roles.md)).

## Why
[TDR-008](../tdrs/TDR-008-backend-framework.md) fixes NestJS and [TDR-013](../tdrs/TDR-013-backend-validation.md)/[TDR-018](../tdrs/TDR-018-api-response-format.md) fix global validation and a single envelope, while [TDR-020](../tdrs/TDR-020-api-documentation.md) requires Swagger. [ARCH-017](../ARCHITECTURE.md#arch-017)/[ARCH-018](../ARCHITECTURE.md#arch-018) place config and cross-cutting concerns in `config/` and `common/`.

## How
1. Create `apps/api/src/main.ts` (ESM bootstrap) and `apps/api/src/app.module.ts`.
2. Add a validated `ConfigModule` in `apps/api/src/config/` that reads the `.env` variables from [TASK-005](TASK-005-local-infrastructure.md) and fails fast when required values are missing.
3. Register a global `ValidationPipe` (`whitelist`, `forbidNonWhitelisted`, `transform`) per [TDR-013](../tdrs/TDR-013-backend-validation.md).
4. Add a global exception filter in `apps/api/src/common/` that emits the [TDR-018](../tdrs/TDR-018-api-response-format.md) error envelope using `@geo/shared-types`.
5. Configure the TypeORM data source from `apps/api/src/database/` using [TDR-010](../tdrs/TDR-010-orm.md) (entities/migrations wired in [TASK-009](TASK-009-organizations-users-schema.md)).
6. Add Swagger generation with the UI enabled in development and disabled unless explicitly enabled in production ([TDR-020](../tdrs/TDR-020-api-documentation.md)).
7. Add a `GET /health` controller returning the success envelope; run the API against [TASK-005](TASK-005-local-infrastructure.md).

## Acceptance criteria
- **Given** valid environment variables, **When** the API starts and `GET /health` is called, **Then** it returns 200 in the success envelope.
- **Given** a request body with an unknown field on a DTO endpoint, **When** it is posted, **Then** it is rejected with a 400 error envelope listing field errors.
- **Given** `NODE_ENV=production` without the docs flag, **When** the API starts, **Then** the Swagger UI route is disabled.

## Blockers
- None.

## Open questions
- None.

## Planning decisions
Fully determined by the Approved specs listed in Sources; no options were offered.

## Spec changes
None.

## Implementation record

- **Started:** 2026-12-10
- **Finished:** Not finished
- **Result:** Done (verified over HTTP against the Docker Compose PostgreSQL + PostGIS database)

### Files
| Path | Change | Purpose |
|---|---|---|
| `apps/api/package.json` | Modified | NestJS runtime/dev dependencies and `dev`/`build`/`start` scripts. |
| `apps/api/nest-cli.json` | Created | Nest CLI source root and build tsconfig. |
| `apps/api/tsconfig.build.json` | Created | Emit configuration for `nest build`. |
| `apps/api/.env.example` | Created | Placeholder API/database/Swagger settings. |
| `apps/api/src/main.ts` | Created | ESM bootstrap: validation pipe, filter, CORS, Swagger, listen. |
| `apps/api/src/app.module.ts` | Created | Config, TypeORM, and health wiring. |
| `apps/api/src/config/env.validation.ts` | Created | Environment validation that exits early on missing values. |
| `apps/api/src/config/app-config.service.ts` | Created | Typed configuration accessors. |
| `apps/api/src/config/app-config.module.ts` | Created | Global `ConfigModule` setup. |
| `apps/api/src/database/database-options.ts` | Created | TypeORM DataSource options from config. |
| `apps/api/src/database/data-source.ts` | Created | CLI DataSource for migrations. |
| `apps/api/src/common/filters/all-exceptions.filter.ts` | Created | Global error envelope. |
| `apps/api/src/common/pipes/create-validation-pipe.ts` | Created | Global `ValidationPipe` with field-error details. |
| `apps/api/src/common/health/health.controller.ts` | Created | `GET /health` success envelope. |
| `apps/api/src/common/health/health.module.ts` | Created | Health module. |
| `apps/api/src/index.ts` | Deleted | Replaced by the real bootstrap. |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Valid env, API starts, `GET /health` returns 200 in the success envelope | Ran the built API against the Compose PostGIS database: `GET /health` returned `200` with `{"data":{"status":"ok"}}`; the development Swagger document at `/docs-json` returned `200` with title `GeoAssets API`. | Pass |
| 2 | Unknown body field rejected with 400 and field errors | A temporary Nest module with a `@IsString()` DTO, the real global `ValidationPipe`, and the real `AllExceptionsFilter` received `POST /things` with `{ name: 123, extra: "x" }`; it returned `400` with `code: "VALIDATION_ERROR"` and `details` fields `extra,name`. Temporary module removed and the API rebuilt. | Pass |
| 3 | Production without the docs flag disables Swagger UI | Started the built API with `NODE_ENV=production` and no `SWAGGER_ENABLED`; `/health` returned `200`, while `/docs` and `/docs-json` returned `404`. | Pass |

Commands run: `npm run build -w @geo/api` (pass), `npm run typecheck -w @geo/api` (pass), `npm run lint -w @geo/api` (pass), `node apps/api/dist/main.js` in development and production modes, `curl /health` / `/docs-json` / `/docs`, a temporary HTTP validation DTO check (removed), plus the earlier fail-fast missing-env check. All passed.

### Deviations
- The health module lives at `apps/api/src/common/health/` because it is infrastructure, not a domain module.
- The local machine also runs PostgreSQL 19 on host port `5432`, so the Compose database host port was moved to `5433` in the untracked `.env`; the container still uses `5432` internally and the committed defaults/README are unchanged.
- `@nestjs/schematics` is pinned to `12.0.0`; `12.0.17` requires Node `^24.15.0` while this machine runs `24.14.0`. `@nestjs/cli` still pulls a newer transitive schematics that emits an engine warning, but `nest build` succeeds.
- TypeORM resolved to `1.1.4` (the current `latest`), matching the `@nestjs/typeorm` peer range.

### Follow-ups
- Add `test:e2e` cases for `/health`, DTO validation, and Swagger gating in [TASK-008](TASK-008-testing-setup.md).
- Wire entities/migrations and the CLI DataSource use in [TASK-009](TASK-009-organizations-users-schema.md).
- The remaining [TASK-005](TASK-005-local-infrastructure.md) full-stack and hot-reload checks need the web `dev` script from [TASK-007](TASK-007-web-bootstrap.md).
