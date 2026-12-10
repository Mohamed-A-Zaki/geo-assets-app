# TDR-023: Provide local development with Docker Compose

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-004](../prds/PRD-004-responsive-web-capacity.md), [TDR-002](TDR-002-monorepo-npm-workspaces-turborepo.md), [TDR-013](TDR-013-postgresql-postgis.md), [TDR-021](TDR-021-managed-postgresql-pooling.md)

## Context
Developers need a local database that matches production (PostgreSQL with PostGIS) without installing and configuring it by hand. Local setup should be one command and match the deployed schema.

## Options offered and your choice
**Assumption:** Docker Compose for local infrastructure is part of the reused current stack. Assumed default, confirmed by the user in the summary.

## Decision
Provide a `docker-compose` file with a PostgreSQL + PostGIS service, and document the local workflow: start the database, copy the example environment file, run migrations, then start the apps. Migrations are the same ones used in deployment.

## Options considered
### Option A: Docker Compose (chosen)
- Pros: reproducible; matches production; one command.
- Cons: requires Docker locally.
### Option B: Native installation
- Pros: no Docker.
- Cons: version drift and manual PostGIS setup.
### Option C: Shared hosted dev database
- Pros: no local services.
- Cons: shared state and network dependency.

## Consequences
- Positive: fast, consistent onboarding.
- Negative / trade-offs we accept: Docker is a prerequisite for contributors.
- Follow-ups: keep the image version aligned with the managed database version.

## Verification
On a clean machine, `docker compose up -d`, migrations, and both apps start, and the app connects to the local PostGIS database.

## Revisit when
Local needs grow to queues, mail capture, or other services.
