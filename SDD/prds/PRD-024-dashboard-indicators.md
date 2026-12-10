# PRD-024: Dashboard shows total assets, by category, and by status

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-005](../features/FEAT-005-dashboard.md)
- **Related:** [PRD-002](PRD-002-single-agency-data-visibility.md), [PRD-015](PRD-015-asset-statuses.md), [PRD-019](PRD-019-permanent-asset-deletion.md)

## Context
The business asks for a simple set of indicators that summarize the asset registry.

## Options offered and your choice
Provided by the user in the business description; no options were offered. Read-only visibility for both roles was confirmed in the summary.

## Decision
The dashboard shows the total number of assets, the number of assets per category, and the number of assets per status. It is visible to both roles in read-only form. Deleted assets are excluded. A category with no assets is shown with a count of zero.

## Consequences
The three status counts add up to the total. The category counts add up to the total. The dashboard reflects the same data as the asset list and map.

## Acceptance criteria
- **Given** a set of assets, **When** the dashboard opens, **Then** the total equals the number of assets and the sum of status counts and category counts.
- **Given** a category with no assets, **When** the dashboard opens, **Then** it is shown with a count of zero.
- **Given** a Viewer, **When** they open the dashboard, **Then** they can see it but cannot change any data from it.
- **Given** a deleted asset, **When** the dashboard is refreshed, **Then** the deleted asset is no longer counted.
