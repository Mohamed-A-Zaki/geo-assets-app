# TASK-005: Provide local PostgreSQL + PostGIS through Docker Compose

- **Status:** Ready
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Build
- **Depends on:** [TASK-001](TASK-001-monorepo-scaffold.md)
- **Blocked by:** None
- **Sources:** [TDR-019](../tdrs/TDR-019-local-infrastructure.md), [TDR-011](../tdrs/TDR-011-database.md), [ARCH-013](../ARCHITECTURE.md#arch-013)
- **Touches:** `docker-compose.yml`, `.env.example`, `package.json` (db scripts), `README.md`
- **Thread:** None
- **Issue:** [#17](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/17)

## What
Add a one-command local PostgreSQL + PostGIS service with example environment variables so the API can connect during development.

**Out of scope:** schema and migrations ([TASK-009](TASK-009-organizations-users-schema.md)); production hosting and secrets.

## Why
[TDR-019](../tdrs/TDR-019-local-infrastructure.md) fixes Docker Compose for local services and [TDR-011](../tdrs/TDR-011-database.md) fixes PostgreSQL with PostGIS. Without a reproducible database, migrations and the registration tests cannot run.

## How
1. Create `docker-compose.yml` using the approved PostGIS image, a named volume, a mapped port, and a healthcheck.
2. Create `.env.example` with `DATABASE_HOST`, `DATABASE_PORT`, `DATABASE_NAME`, `DATABASE_USER`, `DATABASE_PASSWORD`, and the app port; use placeholders only, never real secrets.
3. Add root scripts `db:up`, `db:down`, `db:logs` that call `docker compose`.
4. Document start/stop steps and how to copy `.env.example` to `.env` in the README.

## Acceptance criteria
- **Given** Docker is installed, **When** `npm run db:up` runs, **Then** the container reports healthy and `SELECT postgis_version()` succeeds.
- **Given** `.env` is copied from `.env.example`, **When** the API connects, **Then** it reaches the database with the documented settings.
- **Given** the repository, **When** it is committed, **Then** no real credentials are present (only `.env.example`).

## Blockers
- None.

## Open questions
- None.

## Planning decisions
Fully determined by the Approved specs listed in Sources; no options were offered.

## Spec changes
None.
