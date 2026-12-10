# TDR-019: Run local infrastructure with Docker Compose

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [TDR-011](TDR-011-database.md)

## Context
Developers and tests need a PostgreSQL database with PostGIS consistently, across machines and CI, without per-machine installation drift. The spec fixes Docker and Docker Compose for containerized services, with PostgreSQL + PostGIS as the primary service. This decision records local infrastructure.

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use Docker and Docker Compose to run local services, primarily PostgreSQL with the PostGIS extension (a PostGIS-enabled image). The database runs as a Compose service with a persisted volume, and a separate test database can be provisioned the same way. Exact file contents and commands are finalized during implementation, not in this decision.

## Options considered
### Option A: Docker Compose with a PostGIS image (chosen)
- Pros: reproducible environments, PostGIS included, matches the spec, easy onboarding.
- Cons: requires Docker; container/volume management.
### Option B: Native PostgreSQL + PostGIS install per machine
- Pros: no Docker dependency.
- Cons: version/setup drift across machines and CI. Why not: reproducibility is the goal and the spec fixes Docker.
### Option C: Managed hosted database only
- Pros: no local server management.
- Cons: needs network and credentials for every dev; not offline-friendly. Why not: local reproducibility and the spec's Docker choice.

## Consequences
- Positive: consistent local and CI databases with PostGIS; simple onboarding.
- Negative / trade-offs we accept: Docker is required; volume/reset steps to document.
- Follow-ups: Compose service definitions, test-database provisioning, environment variables.

## Verification
`docker compose up` starts a PostgreSQL+PostGIS service; migrations run against it; tests connect to a provisioned PostGIS test database.

## Revisit when
Local setup moves to a managed dev database, or CI provides databases without containers.
