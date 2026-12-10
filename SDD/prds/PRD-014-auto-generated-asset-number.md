# PRD-014: The system generates a unique asset number

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-003](../features/FEAT-003-asset-management.md)
- **Related:** [PRD-013](PRD-013-asset-fields.md)

## Context
The business requires an asset number but left its creation method open.

## Options offered and your choice
**Question:** How is the asset number determined?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Entered manually by the System Admin and unique across the system | ✅ | |
| B | Generated automatically by the system | | ✅ |
| C | Not decided yet | | |

**Outcome:** Approved: option B chosen.

## Decision
The system generates a unique asset number automatically when an asset is created. The System Admin cannot set or edit it, and two assets never share a number. The exact number format is a technical decision made in the TDR and DATABASE steps.

## Consequences
The asset form does not ask for a number. The number is shown on the asset and can be used in search.

## Acceptance criteria
- **Given** two new assets, **When** both are created, **Then** each receives a different asset number.
- **Given** an asset form, **When** the System Admin looks for an asset number field, **Then** no editable number field is offered.
- **Given** a saved asset, **When** it is displayed, **Then** its generated number is visible.
