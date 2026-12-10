# PRD-007: Organization names are unique across the platform

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Related:** [PRD-006](PRD-006-organization-profile-fields.md), [PRD-014](PRD-014-organization-profile-editing-in-feat-002.md)

## Context
Two organizations with the same name would confuse operators and the Platform Admin's organizations list. The spec does not state a rule, so this record decides it.

## Options offered and your choice
**Question:** Must organization names be unique across the platform?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Unique across the platform | ✅ | ✅ |
| B | Duplicates allowed | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
Organization names are unique across the whole platform, compared case-insensitively. Registration, and any later rename, rejects a name already used by another organization.

## Consequences
- The Platform Admin organizations list can rely on names being distinct.
- A rename must re-check uniqueness (see [PRD-014](PRD-014-organization-profile-editing-in-feat-002.md)).
- The uniqueness comparison ignores letter case, so "Acme" and "acme" are the same name.

## Acceptance criteria
- **Given** an existing organization named "Acme", **When** another registration uses "Acme" or "acme", **Then** it is rejected.
- **Given** an existing organization named "Acme", **When** a new organization uses a different name, **Then** it is accepted.
- **Given** an admin renames their organization to a name another organization already uses, **Then** the rename is rejected; **Given** they save their own current name, **Then** it is accepted.
