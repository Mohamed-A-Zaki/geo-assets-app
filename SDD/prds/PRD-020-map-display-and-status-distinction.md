# PRD-020: The map shows every asset and distinguishes its status

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-004](../features/FEAT-004-interactive-map.md)
- **Related:** [PRD-015](PRD-015-asset-statuses.md), [PRD-021](PRD-021-set-location-on-map.md), [PRD-022](PRD-022-search-and-filter.md)

## Context
The interactive map is the core way to see where assets are and what state they are in.

## Options offered and your choice
Provided by the user in the business description; no options were offered.

## Decision
The interactive map shows every asset as a marker at its location. Markers are visually distinguished by status, and the distinction includes a label or icon, not color alone. Selecting a marker shows the asset's data, including number, name, category, and status. Both roles can view the map; only a System Admin can change an asset.

## Consequences
Every status has a distinct marker treatment. A selected marker is clearly highlighted.

## Acceptance criteria
- **Given** assets with each of the three statuses, **When** the map opens, **Then** every asset appears and the three statuses are visually distinguishable by more than color.
- **Given** a marker, **When** the user selects it, **Then** the asset's number, name, category, and status are shown.
- **Given** a Viewer, **When** they use the map, **Then** they can view assets but see no edit or delete actions.
