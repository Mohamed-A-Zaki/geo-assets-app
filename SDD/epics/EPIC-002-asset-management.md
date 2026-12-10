# EPIC-002: Asset Management

- **Status:** Planned later
- **Date:** 2026-12-10
- **Issue:** [#2](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/2)

## Summary
Lets an Organization Admin organize the organization's physical assets: first through categories, then through the assets themselves with their attributes, status, category, and a location point. This is the day-to-day core of the product.

## In scope
- Categories CRUD scoped to the organization.
- Assets CRUD with fields, status, unique code per organization, and category ownership validation.
- Search, filtering, and pagination of the asset list.

## Out of scope
- Location picking and map display ([EPIC-003](EPIC-003-geospatial-mapping.md)).
- Dashboards ([EPIC-004](EPIC-004-dashboards-and-platform-oversight.md)).
- Advanced GIS analysis, line/polygon geometry, maintenance work orders, and real-time tracking (out of MVP scope).
