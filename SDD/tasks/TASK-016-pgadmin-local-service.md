# TASK-016: Run pgAdmin 4 optionally alongside the local stack

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Build
- **Depends on:** [TASK-005](TASK-005-local-infrastructure.md)
- **Blocked by:** None
- **Sources:** [TDR-019](../tdrs/TDR-019-local-infrastructure.md), [TDR-011](../tdrs/TDR-011-database.md), [ARCH-001](../ARCHITECTURE.md#arch-001)
- **Touches:** `docker-compose.yml`, `.env.example`, `README.md`, `package.json`
- **Thread:** None
- **Issue:** [#30](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/30)

## What
Provide an optional pgAdmin 4 service that connects to the existing local PostgreSQL container without changing the default Docker Compose stack.

**Out of scope:** production pgAdmin, TLS, a reverse proxy, storing the database password in Compose, backup/restore workflows, and changes to the existing `db`, `api`, or `web` services.

## Why
[TDR-019](../tdrs/TDR-019-local-infrastructure.md) fixes Docker Compose for local services, and [TASK-005](TASK-005-local-infrastructure.md) provides the `db`, `api`, and `web` stack without a database GUI. Developers currently need a separate PostgreSQL client; an optional pgAdmin service gives them a browser-based view while keeping the normal stack unchanged.

## How
1. In `docker-compose.yml`, add a top-level `configs` entry named `pgadmin-servers` whose `content` is a `servers.json` document with one server:
   - `Name`: `GeoAssets local`
   - `Group`: `Servers`
   - `Host`: `db`
   - `Port`: `5432`
   - `MaintenanceDB`: `${DATABASE_NAME}`
   - `Username`: `${DATABASE_USER}`
   - `SSLMode`: `prefer`
   - No `Password` and no `PassFile`; the user supplies the database password in pgAdmin.
2. Add a `pgadmin` service beside the existing services:
   - `image: dpage/pgadmin4:9.19`
   - `profiles: ["tools"]`
   - `restart: unless-stopped`
   - `ports: ["127.0.0.1:${PGADMIN_PORT:-5050}:80"]`
   - `environment`: `PGADMIN_DEFAULT_EMAIL=${PGADMIN_DEFAULT_EMAIL}`, `PGADMIN_DEFAULT_PASSWORD=${PGADMIN_DEFAULT_PASSWORD}`, `PGADMIN_SERVER_JSON_FILE=/pgadmin4/servers.json`, and `PGADMIN_REPLACE_SERVERS_ON_STARTUP=True`
   - `volumes`: `pgadmin_data:/var/lib/pgadmin`
   - `configs`: source `pgadmin-servers`, target `/pgadmin4/servers.json`, mode `0444`
   - `depends_on`: `db` with `condition: service_healthy`
   - `networks`: `geoassets`
3. Add `pgadmin_data` to the top-level `volumes` section.
4. In `.env.example`, add a `# pgAdmin (optional)` section with `PGADMIN_PORT=5050`, `PGADMIN_DEFAULT_EMAIL=pgadmin@example.com`, and `PGADMIN_DEFAULT_PASSWORD=change-me`.
5. In the root `package.json`, add `"pgadmin:up": "docker compose --profile tools up -d pgadmin"` to `scripts`.
6. In `README.md`, document that pgAdmin is optional and absent from the default stack, how to start it with `npm run pgadmin:up`, how to stop it with `docker compose --profile tools stop pgadmin`, the URL `http://localhost:5050`, the login variables, the preconfigured `db:5432` server, the one-time database password prompt, and how to reset only the `pgadmin_data` volume.
7. Verify that `docker compose config --services` excludes `pgadmin`, that `docker compose --profile tools config --services` includes it, and that the `db`, `api`, and `web` service definitions are unchanged apart from the added top-level sections.

## Acceptance criteria
- **Given** a `.env` copied from `.env.example`, **When** `npm run docker:up` runs, **Then** only `db`, `api`, and `web` start and `pgadmin` is not created.
- **Given** the same `.env`, **When** `npm run pgadmin:up` runs, **Then** the pgAdmin container starts and `http://localhost:5050` responds while the existing stack remains running.
- **Given** the pgAdmin login from `PGADMIN_DEFAULT_EMAIL` and `PGADMIN_DEFAULT_PASSWORD`, **When** the user opens the preconfigured `GeoAssets local` server, **Then** it shows host `db`, port `5432`, maintenance database `DATABASE_NAME`, and username `DATABASE_USER`, and connecting with `DATABASE_PASSWORD` lists the `geoassets` database.
- **Given** pgAdmin has started once, **When** it is stopped and started again, **Then** the `pgadmin_data` volume preserves its state, and changed `DATABASE_NAME` or `DATABASE_USER` values are reflected in the server entry after restart.
- **Given** the repository and `.env.example`, **When** the files are inspected, **Then** the database password is not present in `docker-compose.yml` or the generated `servers.json`.

## Blockers
- None.

## Open questions
- None.

## Planning decisions
**Q1:** How should pgAdmin be activated without changing the default stack?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Compose profile `tools` plus `npm run pgadmin:up` | ✅ | ✅ |
| B | Start pgAdmin with the default stack on every `docker:up` | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen.

**Q2:** Which credentials should pgAdmin use for its own login?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | New `PGADMIN_DEFAULT_EMAIL` and `PGADMIN_DEFAULT_PASSWORD` | ✅ | ✅ |
| B | Reuse `DATABASE_USER` and `DATABASE_PASSWORD` for the pgAdmin login | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen.

**Q3:** How should pgAdmin connect to the local database?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Preconfigure a server at `db:5432`; prompt for the database password | ✅ | ✅ |
| B | Store the database password in Compose so pgAdmin auto-connects | | |
| C | Do not preconfigure; the user registers the server manually | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Spec changes
None. [TDR-019](../tdrs/TDR-019-local-infrastructure.md) already allows Docker Compose local services, so no Approved decision was edited.

## Implementation record

- **Started:** 2026-12-10
- **Finished:** 2026-12-10
- **Result:** Done

### Files
| Path | Change | Purpose |
|---|---|---|
| `docker-compose.yml` | Modified | Added the `pgadmin` service (profile `tools`), the `pgadmin-servers` config, and the `pgadmin_data` volume (How steps 1-3). |
| `.env.example` | Modified | Added the optional pgAdmin variables (How step 4). |
| `package.json` | Modified | Added the `pgadmin:up` script (How step 5). |
| `README.md` | Modified | Documented the optional service, start/stop commands, login variables, preconfigured server, password prompt, and volume reset (How step 6). |
| `SDD/tasks/TASK-016-pgadmin-local-service.md` | Modified | Status and this record. |
| `SDD/tasks/README.md` | Modified | Index status. |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Given a `.env` copied from `.env.example`, When `npm run docker:up` runs, Then only `db`, `api`, and `web` start and `pgadmin` is not created. | `docker compose config --services` returned `db`, `api`, `web`. Removed the pgadmin container, ran `docker compose up -d` (same service selection as the script without `--build`), and `docker ps -a --filter name=geoassets-pgadmin-1` was empty. | Pass |
| 2 | Given the same `.env`, When `npm run pgadmin:up` runs, Then the pgAdmin container starts and `http://localhost:5050` responds while the existing stack remains running. | `npm run pgadmin:up` created and started `geoassets-pgadmin-1`; `curl http://localhost:5050/login` returned HTTP 200; `db`, `api`, and `web` stayed Up. | Pass |
| 3 | The preconfigured `GeoAssets local` server shows host `db`, port `5432`, maintenance database `DATABASE_NAME`, and username `DATABASE_USER`, and connecting with `DATABASE_PASSWORD` lists the `geoassets` database. | The container's `/pgadmin4/servers.json` contains `Host: db`, `Port: 5432`, `MaintenanceDB: geoassets`, `Username: geoassets`, and no password; pgAdmin logs `Added 0 Server Group(s) and 1 Server(s).`; `psql` with `DATABASE_PASSWORD` listed `geoassets`. Manual UI confirmation: open http://localhost:5050, log in, open `GeoAssets local`, enter `DATABASE_PASSWORD`, and expand `Databases`. | Pass |
| 4 | Given pgAdmin has started once, When it is stopped and started again, Then `pgadmin_data` preserves its state, and changed `DATABASE_NAME` or `DATABASE_USER` values are reflected after restart. | Stopped pgAdmin; the volume still contained `pgadmin4.db`; restarted and the server entry survived. Restarted with `DATABASE_NAME=geoassets_changed` and `DATABASE_USER=geoassets_changed`; `servers.json` showed both changed values; restored the original values; the volume was never removed. | Pass |
| 5 | The database password is not present in `docker-compose.yml` or the generated `servers.json`. | Regex check for the local password as a password value in `docker-compose.yml` returned false; `servers.json` has no `Password` or `PassFile` key; pgAdmin prompts for it. | Pass |

Commands run: `docker compose config --services`; `docker compose --profile tools config --services`; `npm run pgadmin:up`; `docker compose --profile tools stop pgadmin`; `docker compose --profile tools up -d --no-deps pgadmin`; `docker exec geoassets-pgadmin-1 cat /pgadmin4/servers.json`; `curl http://localhost:5050/login`; `psql` via `docker exec geoassets-db-1`; `docker volume inspect geoassets_pgadmin_data`. All checks passed.

### Deviations
- The local `.env` did not yet contain the `PGADMIN_*` variables; verification supplied them from `.env.example` in the shell, and the README tells developers to add them to an existing `.env`. No spec or plan change was needed.

### Follow-ups
- The root `README.md` still describes `packages/design-system` as providing base UI components and still has pre-[TASK-006](TASK-006-api-bootstrap.md)/007 notes in `Notes`; refresh it in a docs task.
