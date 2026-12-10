# TDR-011: Use PostgreSQL with PostGIS as the database

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [TDR-008](TDR-008-backend-framework.md), [TDR-010](TDR-010-orm.md), [PRD-002](../prds/PRD-002-tenant-data-isolation.md)

## Context
The platform stores strictly relational, multi-tenant data (organizations, users, categories, assets) and each asset has a geographic point. The spec fixes PostgreSQL as the relational engine with the PostGIS extension for geospatial data. This decision records the database engine and geospatial representation.

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use PostgreSQL as the relational database with the PostGIS extension enabled. Store an asset's location as `geometry(Point, 4326)` using WGS 84 / SRID 4326, with a GiST spatial index on the location column. Exchange GeoJSON with `[longitude, latitude]` coordinate order via `ST_AsGeoJSON`. Table primary keys are UUIDs.

## Options considered
### Option A: PostgreSQL + PostGIS (chosen)
- Pros: mature relational database, first-class spatial types and functions, strong constraints; matches the spec.
- Cons: PostGIS image and extension setup; spatial knowledge required.
### Option B: PostgreSQL without PostGIS (lat/long columns)
- Pros: simpler setup.
- Cons: no spatial indexing or geospatial functions. Why not: the spec requires PostGIS and point-only spatial queries.
### Option C: MongoDB (with GeoJSON)
- Pros: native document/GeoJSON storage.
- Cons: weaker relational constraints and tenant joins. Why not: the data model is relational and the spec fixes PostgreSQL.

## Consequences
- Positive: relational integrity plus real spatial indexing and GeoJSON support.
- Negative / trade-offs we accept: PostGIS must be available in every environment, including tests.
- Follow-ups: enable the extension in migrations; spatial index; GeoJSON coordinate-order care.

## Verification
The PostGIS extension is enabled; an asset stores a point and a spatial query returns it; `ST_AsGeoJSON` output uses `[longitude, latitude]`.

## Revisit when
Spatial needs grow to lines/polygons or advanced GIS analysis, or the data model shifts away from relational.
