# TASK-005: Run the local PostgreSQL + PostGIS, API, and web stack with Docker Compose

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Build
- **Depends on:** [TASK-001](TASK-001-monorepo-scaffold.md)
- **Blocked by:** None
- **Sources:** [TDR-019](../tdrs/TDR-019-local-infrastructure.md), [TDR-011](../tdrs/TDR-011-database.md), [TDR-001](../tdrs/TDR-001-monorepo-and-tooling.md), [ARCH-001](../ARCHITECTURE.md#arch-001)
- **Touches:** `docker-compose.yml`, `.dockerignore`, `apps/api/Dockerfile`, `apps/api/.dockerignore`, `apps/web/Dockerfile`, `apps/web/.dockerignore`, `.env.example`, `package.json` (Docker scripts), `README.md`
- **Thread:** None
- **Issue:** [#17](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/17)

## What
Provide a one-command Docker Compose stack for local development with PostgreSQL + PostGIS, the NestJS API, and the React + Vite web app, with hot reload for the app containers.

**Out of scope:** application bootstraps and their `dev` scripts ([TASK-006](TASK-006-api-bootstrap.md), [TASK-007](TASK-007-web-bootstrap.md)); schema and migrations ([TASK-009](TASK-009-organizations-users-schema.md)); production images, hosting, CI, and real secrets.

## Why
[TDR-019](../tdrs/TDR-019-local-infrastructure.md) fixes Docker and Docker Compose for local services and [TDR-011](../tdrs/TDR-011-database.md) fixes PostgreSQL with PostGIS, while [TDR-001](../tdrs/TDR-001-monorepo-and-tooling.md) fixes the Turborepo/npm-workspaces root that every image must build from. Without this, developers cannot run the stack reproducibly or prove that the web app, API, and database talk to each other.

## How
1. Create `docker-compose.yml` with three services on one bridge network:
   - `db`: image `postgis/postgis:17-3.7`, named volume `postgres_data`, `${DATABASE_PORT:-5432}:5432`, and a `pg_isready` healthcheck.
   - `api`: build from the repository root with `apps/api/Dockerfile`, port `${API_PORT:-3000}:3000`, the `DATABASE_*` variables with `DATABASE_HOST=db`, `depends_on` `db: service_healthy`, bind mounts for hot reload, and a `/health` healthcheck.
   - `web`: build from the repository root with `apps/web/Dockerfile`, port `${WEB_PORT:-5173}:5173`, `VITE_API_URL`, `depends_on` `api: service_started`, bind mounts for hot reload, and a root-URL healthcheck.
2. Write `apps/api/Dockerfile` and `apps/web/Dockerfile` as `development`-target images that copy the root `package.json`/`package-lock.json`/`turbo.json`, the workspace manifests and `packages/`, run `npm ci`, then start the workspace dev task (`npm run dev --workspace @geo/api` or `@geo/web`) bound to `0.0.0.0`.
3. Add a root `.dockerignore` and one per app so `node_modules`, builds, coverage, `.git`, and `.env*` (except `.env.example`) never enter the images.
4. Create `.env.example` with placeholder-only values: `DATABASE_NAME`, `DATABASE_USER`, `DATABASE_PASSWORD`, `DATABASE_PORT`, `API_PORT`, `WEB_PORT`, `VITE_API_URL`.
5. Add root scripts `docker:up`, `docker:down`, `docker:logs` and `db:up`, `db:down`, `db:logs`.
6. Document prerequisites, `cp .env.example .env`, up/down, ports, logs, and volume reset in `README.md`.

## Acceptance criteria
- **Given** Docker and a `.env` copied from `.env.example`, **When** `npm run db:up` runs, **Then** the `db` container reports healthy and `SELECT postgis_version()` succeeds.
- **Given** the images are built from the repository root, **When** `npm run docker:up` runs after [TASK-006](TASK-006-api-bootstrap.md) and [TASK-007](TASK-007-web-bootstrap.md) are Done, **Then** `web`, `api`, and `db` start on the documented ports and the web app can call the API.
- **Given** a running `web` or `api` container with its bind mounts, **When** a source file under the mounted workspace changes, **Then** the dev server reloads without rebuilding the image.
- **Given** the repository and `.env.example`, **When** the files are inspected, **Then** no real credentials or secrets are committed.

## Blockers
- None.

## Open questions
- None.

## Planning decisions
**Q1:** How should the frontend/backend Docker requirement be handled when the original task covered only PostgreSQL?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Re-scope TASK-005 to a full-stack Compose task | Yes | Yes |
| B | Keep TASK-005 for PostgreSQL and add a new task for web/API containers | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen; TASK-005 now covers `db`, `api`, and `web`.

**Q2:** How to break the TASK-005 ↔ [TASK-006](TASK-006-api-bootstrap.md) dependency cycle created by making TASK-005 depend on [TASK-006](TASK-006-api-bootstrap.md)/007?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Keep the full Compose file in TASK-005, depending only on [TASK-001](TASK-001-monorepo-scaffold.md); verify web/API at runtime after [TASK-006](TASK-006-api-bootstrap.md)/007 | Yes | Yes |
| B | Keep TASK-005 for PostgreSQL and add a new task for web/API containers | | |
| C | Reorder dependencies so [TASK-006](TASK-006-api-bootstrap.md)/007 no longer depend on TASK-005 | | |

**Outcome:** Approved: option A chosen; no cycle, and the web/API runtime check is recorded as a follow-up.

## Spec changes
None. [TDR-019](../tdrs/TDR-019-local-infrastructure.md) already covers Docker Compose for local services, so no Approved decision was edited.

## Implementation record

- **Started:** 2026-12-10
- **Finished:** 2026-12-10
- **Result:** Done (all three services healthy; web calls the API through the real HTTP client; both dev servers hot reload)

### Files
| Path | Change | Purpose |
|---|---|---|
| `docker-compose.yml` | Created | `db`, `api`, and `web` services with networking, volumes, env, and healthchecks. |
| `apps/api/Dockerfile` | Created | Development image that installs the workspace from the repo root and runs the API dev task. |
| `apps/web/Dockerfile` | Created | Development image that installs the workspace from the repo root and runs the web dev task. |
| `.dockerignore` | Created | Keeps `node_modules`, builds, coverage, `.git`, and `.env*` out of the root build context. |
| `apps/api/.dockerignore` | Created | Same exclusions when the API folder is used as a context. |
| `apps/web/.dockerignore` | Created | Same exclusions when the web folder is used as a context. |
| `.env.example` | Created | Placeholder-only database, API, and web settings. |
| `package.json` | Modified | Added `docker:*` and `db:*` scripts. |
| `README.md` | Modified | Docker setup and usage. |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Given Docker and `.env`, When `npm run db:up`, Then `db` is healthy and PostGIS responds | `docker compose config --quiet`, `npm run db:up`; `geoassets-db-1` reached `healthy`; `docker compose exec -T db psql -U geoassets -d geoassets -tAc "SELECT postgis_version(), current_database(), current_user;"` returned `3.7 USE_GEOS=1 USE_PROJ=1 USE_STATS=1|geoassets|geoassets`; a host connection to the mapped port `5433` returned the same PostGIS version. | Pass |
| 2 | Given root-context images, When `npm run docker:up` after [TASK-006](TASK-006-api-bootstrap.md)/007, Then the three services start and the web app calls the API | `docker compose up --build -d` built both images from the repository root and started `db`, `api`, and `web`; all three reached `healthy`. `GET http://localhost:3000/health` returned `{"data":{"status":"ok"}}`; a headless browser loaded `/register` with RTL/Mantine markup; a temporary same-origin page used the real `shared/api/http-client.ts` against `/health` and printed `ok:ok` (removed afterwards). | Pass |
| 3 | Given running web/API containers, When a mounted source file changes, Then the dev server reloads | Appended a temporary line to `apps/web/src/app/app.tsx`: Vite logged `hmr update /src/app/app.tsx`; appended a temporary line to `apps/api/src/main.ts`: Nest logged `File change detected. Starting incremental compilation...` and restarted. Both files were restored exactly. | Pass |
| 4 | Given the repository, When inspected, Then no real credentials are committed | File review of `.env.example` and Compose; `.env` is ignored and untracked. | Pass |

Commands run: `docker compose config --quiet`, `docker compose up --build -d`, `docker compose ps`, `docker inspect --format '{{.State.Health.Status}}' ...`, `docker compose exec -T db psql ...`, host `pg` connection on `5433`, `curl` to `/health` and `/register`, headless Chrome DOM checks, a temporary browser check through the real HTTP client, temporary source edits for both watchers, `npm run typecheck`, `npm run lint -- --force`. All passed.

### Deviations
- The original task covered PostgreSQL only. The user chose to re-scope it to the full stack (`db`, `api`, `web`) and to keep the Compose file here while deferring the web/API runtime check until [TASK-006](TASK-006-api-bootstrap.md)/[TASK-007](TASK-007-web-bootstrap.md) provide their `dev` scripts.
- `TDR-019` was not edited because it is Approved and already covers Docker Compose for local services; no new decision was needed.
- The host maps the database to `5433` in the untracked `.env` because a local PostgreSQL 19 already listens on `5432`; the Compose defaults and `.env.example` stay on `5432`.
- Set `TSC_WATCHFILE`/`TSC_WATCHDIRECTORY=DynamicPriorityPolling` for the API container because TypeScript's file watcher did not see changes on the Windows bind mount otherwise.

### Follow-ups
- Production images, hosting, CI, and real secrets remain out of scope (see [TDR-019](../tdrs/TDR-019-local-infrastructure.md) and deferred decisions).
- Docker Desktop is installed and running on this machine (Docker 29.10.1, Compose v5.8.1); the stack is verified end to end.
