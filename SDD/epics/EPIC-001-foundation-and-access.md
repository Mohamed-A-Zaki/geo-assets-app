# EPIC-001: Foundation & Access

- **Status:** Active
- **Date:** 2026-12-10
- **Issue:** [#1](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/1)

## Summary
Gives the platform its multi-tenant foundation: organizations register and get a single Organization Admin, users authenticate, the two roles are enforced, and every organization's data is isolated from the others. Everything else in the product builds on this layer.

## In scope
- Organization registration and its first Organization Admin.
- Organization profile (name and contact email) and its editing rules.
- Exactly one Organization Admin per organization.
- Tenant data isolation for all organization-scoped data.
- Login/logout, access token, and role-based access control.

## Out of scope
- Categories and assets ([EPIC-002](EPIC-002-asset-management.md)).
- The interactive map ([EPIC-003](EPIC-003-geospatial-mapping.md)).
- Organization and platform dashboards ([EPIC-004](EPIC-004-dashboards-and-platform-oversight.md)).
