# TDR-013: Use PostgreSQL with PostGIS for data and geospatial queries

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-016](../prds/PRD-016-required-asset-location.md), [PRD-020](../prds/PRD-020-map-display-and-status-distinction.md), [PRD-023](../prds/PRD-023-proximity-duplicate-warning.md), [TDR-001](TDR-001-reuse-current-stack.md)

## Context
Assets have a required geographic location, are shown on a map, and must trigger a warning when a new asset is within 50 meters of another. The project needs relational integrity plus accurate distance queries, and the current code already uses PostgreSQL.

## Options offered and your choice
**Assumption:** PostgreSQL + PostGIS is part of the reused current stack. Assumed default, confirmed by the user in the summary.

## Decision
Use PostgreSQL with the PostGIS extension. Store each asset location as `geography(Point, 4326)`. Compute proximity with `ST_DWithin(location, :point, 50)`, which treats exactly 50 meters as within range.

## Options considered
### Option A: PostgreSQL + PostGIS (chosen)
- Pros: relational integrity; accurate geodesic distance; existing code.
- Cons: the managed database must support PostGIS ([TDR-021](TDR-021-managed-postgresql-pooling.md)).
### Option B: MySQL spatial
- Pros: familiar relational database.
- Cons: weaker geospatial support and no current usage.
### Option C: MongoDB GeoJSON
- Pros: flexible documents.
- Cons: weaker relational constraints for users, categories, and assets.

## Consequences
- Positive: correct distance checks and indexed spatial queries.
- Negative / trade-offs we accept: spatial indexes and SRID handling must be deliberate.
- Follow-ups: [TDR-021](TDR-021-managed-postgresql-pooling.md) must choose a PostGIS-capable provider.

## Verification
A test creates two assets 40 m apart and 60 m apart; only the first triggers the proximity warning, and exactly 50 m triggers it.

## Revisit when
Geospatial needs exceed PostGIS or the chosen provider cannot offer PostGIS.
