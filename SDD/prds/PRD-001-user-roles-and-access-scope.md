# PRD-001: The platform has exactly two account roles and no viewer role

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** None (project-wide)
- **Related:** [PRD-002](PRD-002-tenant-data-isolation.md), [PRD-003](PRD-003-platform-admin-provisioning.md)

## Context
GeoAssets serves many organizations and also the platform that runs it, so access must be split by who a person is. The spec fixes two account types and explicitly excludes viewer or ordinary-user accounts from the MVP; this record makes that limit explicit and testable.

## Options offered and your choice
Provided by the user in the business description; no options were offered.

## Decision
The platform has exactly two account roles:
- `PLATFORM_ADMIN`: a GeoAssets platform administrator who belongs to no organization and may view all organizations and platform-wide data.
- `ORGANIZATION_ADMIN`: the single administrator of one organization who may manage only that organization's data.

No viewer, ordinary-user, or custom roles exist in the MVP, and no account can be created with a role other than these two.

## Consequences
- Every organization-scoped action is limited to its own organization (see [PRD-002](PRD-002-tenant-data-isolation.md)).
- Role checks are part of the system, not only the interface, so a role cannot reach what it is not allowed to (detailed in [FEAT-002](../features/FEAT-002-authentication-and-roles.md)).
- Adding viewer or custom roles later requires a new decision that supersedes this one.

## Acceptance criteria
- **Given** a newly registered organization, **When** its first account is created, **Then** that account's role is `ORGANIZATION_ADMIN`.
- **Given** a user with role `ORGANIZATION_ADMIN`, **When** they request platform-wide organization or statistics data, **Then** the request is denied.
- **Given** a user with role `PLATFORM_ADMIN`, **When** they attempt to create, edit, or delete an organization's data on its behalf, **Then** the action is denied (the MVP platform role is read-only oversight).
- **Given** any account in the system, **When** its role is inspected, **Then** it is one of the two roles above; no viewer or custom role can be assigned.
