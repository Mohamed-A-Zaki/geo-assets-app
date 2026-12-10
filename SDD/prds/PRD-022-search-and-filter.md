# PRD-022: Search by name or number and filter by status and category

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-004](../features/FEAT-004-interactive-map.md)
- **Related:** [PRD-013](PRD-013-asset-fields.md), [PRD-014](PRD-014-auto-generated-asset-number.md), [PRD-015](PRD-015-asset-statuses.md)

## Context
With up to 10,000 assets, users need to narrow the list and the map.

## Options offered and your choice
**Question:** What is the scope of search and filtering?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Search by name or number, plus filter by status and category | ✅ | ✅ |
| B | Filter by status only | | |
| C | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
Users can search assets by name or asset number and can filter by status and by category. Search and filters can be combined, and the results drive both the asset list and the map. Clearing the search and filters restores all assets.

## Consequences
Both roles can use search and filters. Results update together on the list and the map.

## Acceptance criteria
- **Given** the full asset list, **When** a user types part of an asset name or number, **Then** only matching assets are shown.
- **Given** the full asset list, **When** a user selects a status and a category, **Then** only assets with both are shown.
- **Given** active search and filters, **When** they are cleared, **Then** all assets are shown again.
- **Given** no asset matches, **When** a filter is applied, **Then** an empty state is shown.
