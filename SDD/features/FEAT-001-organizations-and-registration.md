# FEAT-001: Organizations & Registration

- **Status:** Planning
- **Date:** 2026-12-10
- **Epic:** [EPIC-001](../epics/EPIC-001-foundation-and-access.md)
- **Depends on:** None
- **Issue:** [#5](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/5)

## Summary
Lets an organization register and receive its single Organization Admin account, and establishes tenant data isolation so each organization only ever sees its own data. It is the foundation the rest of the product builds on.

## In scope
- Organization registration that creates the organization and its first Organization Admin together.
- The organization profile fields (name and unique contact email) at registration.
- Exactly one Organization Admin per organization.
- Provisioning of Platform Admin accounts outside public registration.
- Tenant data isolation across all organization-scoped data.

## Out of scope
- Login/logout, access tokens, and role-based access enforcement ([FEAT-002](FEAT-002-authentication-and-roles.md)).
- Organization profile editing after registration (moved to [FEAT-002](FEAT-002-authentication-and-roles.md) via [PRD-014](../prds/PRD-014-organization-profile-editing-in-feat-002.md)).
- Platform Admin oversight of organizations ([FEAT-007](FEAT-007-platform-administration.md)).
- Soft vs hard delete and platform-admin delete/disable of organizations (decided in their own features).
- Runtime tenant-isolation enforcement on authenticated endpoints (delivered with [FEAT-002](FEAT-002-authentication-and-roles.md), whose signed-in organization context it needs).
