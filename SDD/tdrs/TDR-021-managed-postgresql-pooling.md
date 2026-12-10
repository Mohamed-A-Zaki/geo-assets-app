# TDR-021: Use managed PostgreSQL with PostGIS and serverless connection pooling

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-004](../prds/PRD-004-responsive-web-capacity.md), [PRD-016](../prds/PRD-016-required-asset-location.md), [TDR-013](TDR-013-postgresql-postgis.md), [TDR-020](TDR-020-vercel-hosting.md)

## Context
The database must support PostGIS and be reached from Vercel Serverless Functions, which open many short-lived connections. Self-managing a database adds backups, upgrades, and availability work the team does not need at this scale.

## Options offered and your choice
**Question:** Where is the database hosted?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Managed PostgreSQL + PostGIS | ✅ | ✅ |
| B | Self-managed PostgreSQL | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
Use a managed PostgreSQL service with the PostGIS extension and a pooled connection endpoint (for example PgBouncer or a provider pooler). Connect with TLS from the API and keep connection counts low per function. The exact provider is deferred to deployment (TDR README, Deferred decisions).

## Options considered
### Option A: Managed PostgreSQL + PostGIS (chosen)
- Pros: backups, upgrades, and pooling handled by the provider; PostGIS available.
- Cons: provider limits and cost; must confirm PostGIS support.
### Option B: Self-managed PostgreSQL
- Pros: full control.
- Cons: operations burden and availability risk.
### Option C: Not decided yet
- Pros: none now.
- Cons: blocks the data layer.

## Consequences
- Positive: reliable managed database with pooling.
- Negative / trade-offs we accept: provider-specific limits and connection-pool configuration.
- Follow-ups: choose the provider before first deployment; run migrations through the pooled or direct URL as appropriate.

## Verification
A Vercel function connects through the pooled URL with TLS, `SELECT PostGIS_Version()` succeeds, and migrations run against the managed database.

## Revisit when
Cost, limits, or residency requirements point to another provider or a self-managed database.
