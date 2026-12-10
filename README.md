# GeoAssets

A Turborepo monorepo (npm Workspaces). The application code lives in `apps/` and `packages/`; the specs and plan live in `SDD/`.

## Layout
- `apps/web` — React + Vite SPA.
- `apps/api` — NestJS API.
- `packages/design-system` — tokens, theme, and base UI components.
- `packages/shared-types` — framework-neutral types shared by web and API.
- `packages/config` — shared TypeScript and ESLint configuration.

## Prerequisites
- Node.js 24 (see `.nvmrc`)
- npm 11

## Commands
```bash
npm install
npm run dev          # run every workspace dev task
npm run build        # build every workspace
npm run lint         # ESLint (including dependency boundaries)
npm run typecheck    # TypeScript, strict
npm test             # tests
```

Application bootstraps and the real package contents arrive in the planned tasks under `SDD/tasks/`.

## Docker (local development)

The stack runs three services with Docker Compose:

| Service | Container port | Host port | Purpose |
|---|---|---|---|
| `db` | 5432 | `DATABASE_PORT` (5432) | PostgreSQL 17 + PostGIS 3.7 |
| `api` | 3000 | `API_PORT` (3000) | NestJS API with hot reload |
| `web` | 5173 | `WEB_PORT` (5173) | React + Vite app with hot reload |

### Prerequisites
- Docker Desktop (or Docker Engine + Compose v2)
- Node.js 24 and npm 11 for local scripts

### First run
```bash
cp .env.example .env    # then edit the placeholder values
npm run docker:up       # build and start db, api, and web
```

Open:
- Web: http://localhost:5173
- API: http://localhost:3000
- Database: `localhost:5432` with the credentials from `.env`

### Common commands
```bash
npm run db:up       # start only PostgreSQL + PostGIS
npm run db:down     # stop the database
npm run db:logs     # follow database logs
npm run docker:logs # follow all service logs
npm run docker:down # stop and remove the containers (keeps the data volume)
```

Hot reload uses bind mounts for `apps/api`, `apps/web`, and `packages/`; edit the source on the host and the dev server reloads. Changes to root manifests or dependencies need `npm run docker:up` again to rebuild the images.

To remove the database volume as well: `docker compose down -v`.

### Platform Admin seed

The Platform Admin is provisioned only by an explicit seed step, never through public registration.

Set these values in your local `.env` (never commit real credentials):

```bash
PLATFORM_ADMIN_NAME=Platform Admin
PLATFORM_ADMIN_EMAIL=admin@example.com
PLATFORM_ADMIN_PASSWORD=change-me
```

Replace `change-me` with a real password; the placeholder fails validation on purpose. The password must be at least 8 characters and include uppercase, lowercase, digit, and symbol characters. Then run:

```bash
npm run db:seed:platform-admin
```

The seed builds the API, hashes the password with Argon2id, and creates one `PLATFORM_ADMIN` with no organization. Running it again with the same email skips the existing account; it never logs the password or hash.

### pgAdmin (optional)

pgAdmin is optional and is not part of the default stack: `npm run docker:up` starts only `db`, `api`, and `web`.

If your `.env` predates this section, add the three `PGADMIN_*` values from `.env.example` first. Then start pgAdmin with:

```bash
npm run pgadmin:up
```

Open http://localhost:5050 and sign in with `PGADMIN_DEFAULT_EMAIL` and `PGADMIN_DEFAULT_PASSWORD` from `.env`. The `GeoAssets local` server is preconfigured with host `db`, port `5432`, maintenance database `DATABASE_NAME`, and username `DATABASE_USER`; pgAdmin prompts once for the database password (use `DATABASE_PASSWORD`). The password is not stored in Compose or in the generated `servers.json`.

Stop it with:

```bash
docker compose --profile tools stop pgadmin
```

The `pgadmin_data` volume keeps pgAdmin's state across restarts. To reset only that volume:

```bash
docker compose --profile tools rm -sf pgadmin
docker volume rm geoassets_pgadmin_data
```

### Notes
- The Dockerfiles use the repository root as the build context so they can install the npm workspaces once and reuse the shared `packages/` configuration.
- Web and API images start the workspace `dev` scripts. Those scripts arrive with tasks TASK-006 and TASK-007, so the database container is the only one that can be exercised before those tasks are Done.
- The `api` healthcheck calls `/health`, which is added by TASK-006.
- Do not put real credentials in `.env.example`; it contains placeholders only.
