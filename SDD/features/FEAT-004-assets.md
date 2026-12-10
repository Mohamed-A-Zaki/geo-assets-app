# FEAT-004: Assets

- **Status:** Planned later
- **Date:** 2026-12-10
- **Epic:** [EPIC-002](../epics/EPIC-002-asset-management.md)
- **Depends on:** [FEAT-003](FEAT-003-categories.md)
- **Issue:** [#8](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/8)

## Summary
Lets an Organization Admin create and manage the organization's assets, each with its attributes, status, category, and a location point, with a code unique inside the organization and a category that must belong to the same organization.

## In scope
- Create, list (with pagination, search, and filters), view, update, and delete assets for the admin's own organization.
- Asset fields: name, code, description, status, category, and location.
- Asset code unique inside the organization.
- Category chosen for an asset must belong to the same organization.
- Asset list search and basic filtering.

## Out of scope
- Map display and location picking UI ([FEAT-005](FEAT-005-geospatial-map.md)).
- Asset counts and recent-asset panels on dashboards ([FEAT-006](FEAT-006-organization-dashboard.md) and [FEAT-007](FEAT-007-platform-administration.md)).
- Maintenance work orders and real-time tracking (out of MVP scope).
