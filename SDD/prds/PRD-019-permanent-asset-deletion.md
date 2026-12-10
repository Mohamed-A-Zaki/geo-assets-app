# PRD-019: Deleting an asset is permanent

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-003](../features/FEAT-003-asset-management.md)
- **Related:** [PRD-013](PRD-013-asset-fields.md), [PRD-020](PRD-020-map-display-and-status-distinction.md), [PRD-024](PRD-024-dashboard-indicators.md)

## Context
The business says the System Admin can delete assets but does not say whether the record is kept.

## Options offered and your choice
**Question:** What happens when the System Admin deletes an asset?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Archive (soft delete); hidden but kept | ✅ | |
| B | Permanent deletion | | ✅ |
| C | Not decided yet | | |

**Outcome:** Approved: option B chosen.

## Decision
Deleting an asset removes it permanently. A deleted asset disappears from the asset list, the map, and the dashboard counts and cannot be restored. Only a System Admin can delete an asset.

## Consequences
There is no archive or restore. Counts and lists exclude deleted assets.

## Acceptance criteria
- **Given** an asset, **When** a System Admin deletes it, **Then** it no longer appears in the list, the map, or the dashboard.
- **Given** a deleted asset, **When** anyone searches for it, **Then** it is not found and cannot be restored.
- **Given** a Viewer, **When** they look at an asset, **Then** no delete action is available.
