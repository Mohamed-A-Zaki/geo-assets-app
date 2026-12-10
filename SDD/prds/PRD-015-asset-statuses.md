# PRD-015: Asset status is one of three values

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-003](../features/FEAT-003-asset-management.md)
- **Related:** [PRD-013](PRD-013-asset-fields.md), [PRD-020](PRD-020-map-display-and-status-distinction.md), [PRD-024](PRD-024-dashboard-indicators.md)

## Context
The business defines the states an asset can be in and uses them on the map and dashboard.

## Options offered and your choice
Provided by the user in the business description; no options were offered.

## Decision
An asset has exactly one status: Good (بحالة جيدة), Needs Maintenance (يحتاج إلى صيانة), or Out of Service (خارج الخدمة). A System Admin may set any of the three on create or edit. No other status exists.

## Consequences
Status drives the map distinction ([PRD-020](PRD-020-map-display-and-status-distinction.md)) and dashboard counts ([PRD-024](PRD-024-dashboard-indicators.md)). Every asset always has one status.

## Acceptance criteria
- **Given** an asset form, **When** the System Admin picks one of the three statuses, **Then** the asset is saved with it.
- **Given** an asset, **When** the System Admin changes its status, **Then** the map and dashboard reflect the new status.
- **Given** a value outside the three statuses, **When** it is submitted, **Then** the save is rejected.
