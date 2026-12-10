# PRD-002: All signed-in users see all agency data

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** None (project-wide)
- **Related:** [PRD-001](PRD-001-user-roles-and-permissions.md), [PRD-024](PRD-024-dashboard-indicators.md)

## Context
The system serves one agency, not multiple organizations. There is no tenant or organization scoping; the data isolation between organizations from the old model does not apply.

## Options offered and your choice
**Question:** Do all users see all data of the agency?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | One agency; every signed-in user sees all assets, categories, and indicators | ✅ | ✅ |
| B | Restrict each user's view to specific data that must be assigned | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
The system holds the data of a single agency. Every signed-in user, regardless of role, sees all assets, all categories, and all dashboard indicators. There is no organization, tenant, or per-user data scoping.

## Consequences
No organization concept exists in the data model, permissions, or screens. Roles control what a user may change, not which rows they may see.

## Acceptance criteria
- **Given** any signed-in user, **When** they open assets, categories, or the dashboard, **Then** they see every record held by the agency.
- **Given** the same data for a System Admin and a Viewer, **When** both open the asset list, **Then** both see the same set of assets, with editing available only to the System Admin.
