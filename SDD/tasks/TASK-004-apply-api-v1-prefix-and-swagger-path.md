# TASK-004: Serve the API under `/api/v1` and Swagger under `/api/docs`

- **Status:** Ready
- **Date:** 2026-12-10
- **Feature:** None (project-wide)
- **Kind:** Build
- **Depends on:** None
- **Blocked by:** None
- **Sources:** [TDR-010](../tdrs/TDR-010-rest-contract-envelope.md), [TDR-012](../tdrs/TDR-012-openapi-swagger.md), [TDR-023](../tdrs/TDR-023-docker-compose-local.md), [ARCH-030](../ARCHITECTURE.md#arch-030)
- **Touches:** apps/api/src/main.ts, docker-compose.yml, apps/api/test/smoke.e2e.test.ts
- **Thread:** None
- **Issue:** [#43](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/43)

## What
Move the REST API to the versioned route and the Swagger UI to the approved path.

**Out of scope:** Feature endpoints (later feature tasks) and authentication guards ([FEAT-001](../features/FEAT-001-authentication-and-roles.md)).

## Why
[TDR-010](../tdrs/TDR-010-rest-contract-envelope.md) and [ARCH-030](../ARCHITECTURE.md#arch-030) require every REST route to live under `/api/v1`, and [TDR-012](../tdrs/TDR-012-openapi-swagger.md) requires Swagger at `/api/docs` outside production. The current API serves `/health` and `/docs`, and the Compose healthcheck depends on `/health`, so the whole local stack would call the wrong path after the contract change.

## How
1. In `apps/api/src/main.ts`, call `app.setGlobalPrefix('api/v1')` before the Swagger setup.
2. Change `SwaggerModule.setup('docs', app, document)` to `SwaggerModule.setup('api/docs', app, document)`; keep the `config.swaggerEnabled` guard and update the log message.
3. Update the API healthcheck in `docker-compose.yml` from `/health` to `/api/v1/health`.
4. Update `apps/api/test/smoke.e2e.test.ts` to request `/api/v1/health` and expect the existing success envelope.
5. Verify the Swagger document path in development and confirm the production guard still disables it.

## Acceptance criteria
- **Given** the API running, **When** `GET /api/v1/health` is requested, **Then** it returns 200 with `{ "data": { "status": "ok" } }`.
- **Given** the same API, **When** `GET /health` is requested, **Then** it returns 404.
- **Given** `NODE_ENV=development`, **When** `/api/docs` is opened, **Then** the Swagger UI is served; given `NODE_ENV=production`, **Then** it is not served.
- **Given** `docker compose up`, **Then** the API healthcheck passes against `/api/v1/health`.
- **Given** the API e2e smoke test, **When** it runs, **Then** it passes against the versioned health route.

## Blockers
- None.

## Open questions
- None.

## Planning decisions
Fully determined by the Approved specs listed in Sources; no options were offered.

## Spec changes
None.
