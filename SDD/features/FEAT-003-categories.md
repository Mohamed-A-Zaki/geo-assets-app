# FEAT-003: Categories

- **Status:** Planned later
- **Date:** 2026-12-10
- **Epic:** [EPIC-002](../epics/EPIC-002-asset-management.md)
- **Depends on:** [FEAT-002](FEAT-002-authentication-and-roles.md)
- **Issue:** [#7](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/7)

## Summary
Lets an Organization Admin create and manage the categories their organization uses to classify assets, with names unique inside the organization and protection against deleting a category that is still in use.

## In scope
- Create, list, view, update, and delete categories for the admin's own organization.
- Category name unique inside the organization.
- Refusal to delete a category that still has assets, unless those assets are moved or deleted first.

## Out of scope
- Assigning categories to assets ([FEAT-004](FEAT-004-assets.md)).
- Cross-organization category visibility except for the Platform Admin read-only view ([FEAT-007](FEAT-007-platform-administration.md)).
