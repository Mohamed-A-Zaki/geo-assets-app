# TASK-006: Bootstrap the NestJS API with config, validation, envelope, TypeORM, Swagger, and health

- **Status:** Ready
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
