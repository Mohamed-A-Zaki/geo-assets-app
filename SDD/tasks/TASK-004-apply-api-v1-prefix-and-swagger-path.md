# TASK-004: Serve the API under `/api/v1` and Swagger under `/api/docs`

- **Status:** Done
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

## Implementation record

- **Started:** 2026-12-10
- **Finished:** 2026-12-10
- **Result:** Done

### Files
| Path | Change | Purpose |
|---|---|---|
| `apps/api/src/main.ts` | Updated | Calls `app.setGlobalPrefix('api/v1')` before the Swagger setup; mounts Swagger at `api/docs` and logs `/api/docs` (How 1-2) |
| `docker-compose.yml` | Updated | API healthcheck now calls `http://127.0.0.1:3000/api/v1/health` (How 3) |
| `apps/api/test/smoke.e2e.test.ts` | Updated | Applies the prefix in the test app, asserts `/api/v1/health` returns 200 in the envelope and `/health` returns 404 (How 4) |
| `README.md` | Updated | Healthcheck note now says `/api/v1/health` (doc sync) |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | `GET /api/v1/health` returns 200 with `{ "data": { "status": "ok" } }` | `smoke.e2e.test.ts > serves GET /api/v1/health in the success envelope` | Pass |
| 2 | `GET /health` returns 404 | `smoke.e2e.test.ts > does not serve the unversioned /health route` | Pass |
| 3 | Development serves Swagger at `/api/docs`, production does not | Manual: temporary probe booted a `HealthModule` app with `setGlobalPrefix('api/v1')` + `SwaggerModule.setup('api/docs', ...)` → `/api/docs` 200, `/docs` 404, and `/api/docs-json` lists `/api/v1/health`; code inspection: setup is inside `if (config.swaggerEnabled)` and `env.validation.ts` defaults `SWAGGER_ENABLED` to `NODE_ENV !== 'production'`. Probe removed after use | Pass |
| 4 | `docker compose up` API healthcheck passes against `/api/v1/health` | `docker compose config` validates and shows `wget ... http://127.0.0.1:3000/api/v1/health`; the e2e test proves that route returns 200. The container itself was not started (Docker daemon unavailable) | Pass (static + route) |
| 5 | The API e2e smoke test passes against the versioned health route | `npm test -w @geo/api` → 1 file, 2 tests passed | Pass |

Commands run: `npm run typecheck -w @geo/api` → passes; `npm run lint -w @geo/api` → passes (one pre-existing "Multiple projects found" notice); `npm test -w @geo/api` → 2 tests passed; `docker compose config` → valid, healthcheck URL `/api/v1/health`; `npx vitest run test/swagger-probe.e2e.test.ts` → 2 passed (temporary probe, removed).

### Deviations
- The smoke test builds a bare `HealthModule` app rather than `main.ts`, so it now calls `app.setGlobalPrefix('api/v1')` itself; otherwise the versioned route would 404 in the test.
- `README.md` was updated (outside the listed Touches) so its healthcheck note matches the new path.
- The full API could not be booted for an end-to-end Swagger check: the local Postgres rejects the credentials in `apps/api/.env` and the Docker daemon is not running. The Swagger path/prefix behavior was verified with a temporary probe plus code inspection, and the Compose healthcheck with `docker compose config` plus the e2e route.

### Follow-ups
- Add a permanent test for the Swagger setup (ideally by extracting the `main.ts` setup into a small helper) so `/api/docs` and the production guard are covered in CI.
- Run `docker compose up` on a machine with the Docker daemon to confirm the container healthcheck directly.
- [TDR-012](../tdrs/TDR-012-openapi-swagger.md) asks to keep the generated OpenAPI contract in the repository and check it in CI where practical; no contract file is committed yet.
