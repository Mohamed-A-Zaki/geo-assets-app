# PRD-002: Organization data is isolated to its own organization

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** None (project-wide)
- **Related:** [PRD-001](PRD-001-user-roles-and-access-scope.md)

## Context
The platform is multi-tenant, and the spec treats isolation as a hard requirement rather than a UI filter: an organization must never see or change another organization's data, even if it guesses record identifiers. This record fixes how the acting organization is determined and what Platform Admin may do.

## Options offered and your choice
Provided by the user in the business description; no options were offered.

## Decision
- Every organization-scoped record (organization profile, categories, assets, and their statistics) belongs to exactly one organization.
- For any request made by an `ORGANIZATION_ADMIN`, the acting organization is taken from the authenticated session, never from data supplied by the client (request body, query, or URL parameters). The backend does not trust a client-sent organization id to choose the current organization.
- An `ORGANIZATION_ADMIN` can never read or modify a record that belongs to another organization, including when they supply that record's identifier directly.
- A `PLATFORM_ADMIN` may read all organizations' data for oversight, but may not modify it in the MVP.

## Consequences
- Every list and detail request is filtered by the session's organization; lookups by identifier still verify ownership.
- Records that reference each other (for example an asset and its category) must belong to the same organization; this is validated where those links are created ([FEAT-003](../features/FEAT-003-categories.md), [FEAT-004](../features/FEAT-004-assets.md)).
- Platform Admin read access is the only cross-organization access in the MVP.

## Acceptance criteria
- **Given** an `ORGANIZATION_ADMIN` of organization A, **When** they request a record that belongs to organization B by its identifier, **Then** the request is denied and no organization B data is returned.
- **Given** an `ORGANIZATION_ADMIN` of organization A, **When** they create or update a record, **Then** its organization is set from the authenticated session and any organization id sent by the client is ignored.
- **Given** an `ORGANIZATION_ADMIN`, **When** they list categories, assets, or statistics, **Then** only their own organization's records are returned.
- **Given** a `PLATFORM_ADMIN`, **When** they view organization B's data, **Then** the read succeeds; **When** they try to edit organization B's data, **Then** the action is denied.
