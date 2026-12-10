# PRD-021: Location is set by picking a point on the map

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-004](../features/FEAT-004-interactive-map.md)
- **Related:** [PRD-016](PRD-016-required-asset-location.md), [PRD-020](PRD-020-map-display-and-status-distinction.md)

## Context
The business requires choosing an asset's location on the map when registering or editing it.

## Options offered and your choice
Provided by the user in the business description; no options were offered.

## Decision
When a System Admin creates or edits an asset, they can choose the asset's geographic point on the interactive map. The chosen point is shown before saving and becomes the asset's stored location.

## Consequences
The asset form and the map are connected. A Viewer cannot pick or change a location.

## Acceptance criteria
- **Given** a System Admin creating an asset, **When** they pick a point on the map, **Then** that point is used as the asset's location.
- **Given** a System Admin editing an asset, **When** they pick a new point, **Then** the asset's location is updated.
- **Given** a Viewer, **When** they open the map, **Then** they cannot move or set any asset location.
