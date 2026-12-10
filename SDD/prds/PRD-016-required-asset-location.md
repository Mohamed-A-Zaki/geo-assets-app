# PRD-016: Every asset must have a geographic location

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-003](../features/FEAT-003-asset-management.md)
- **Related:** [PRD-013](PRD-013-asset-fields.md), [PRD-021](PRD-021-set-location-on-map.md), [PRD-023](PRD-023-proximity-duplicate-warning.md)

## Context
Assets are mapped and proximity is checked, which is impossible without a location.

## Options offered and your choice
**Question:** Is the asset location required?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Required for every asset | ✅ | ✅ |
| B | Optional, and an asset may have no marker | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
Every asset must have one geographic point. An asset cannot be created or saved without a location, and an existing location cannot be cleared.

## Consequences
The map always shows every asset. Creating an asset requires choosing a point.

## Acceptance criteria
- **Given** an asset form with no location, **When** it is submitted, **Then** the save is rejected.
- **Given** a valid point, **When** the asset is saved, **Then** the point is stored and shown on the map.
- **Given** an asset with a location, **When** an edit tries to remove the location, **Then** the save is rejected.
