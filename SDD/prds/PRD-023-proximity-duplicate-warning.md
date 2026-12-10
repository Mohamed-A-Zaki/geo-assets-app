# PRD-023: Warn and ask for confirmation when a new asset is within 50 meters of another

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-004](../features/FEAT-004-interactive-map.md)
- **Related:** [PRD-016](PRD-016-required-asset-location.md), [PRD-021](PRD-021-set-location-on-map.md)

## Context
The business wants to avoid registering the same asset twice by detecting nearby assets.

## Options offered and your choice
**Question (Q1):** What does the system do when a nearby asset exists?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Show a warning and require explicit confirmation before saving | ✅ | ✅ |
| B | Show a warning only, without blocking | | |
| C | Block saving entirely | | |
| D | Not decided yet | | |

**Question (Q2):** What distance counts as "nearby"?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | 25 meters | ✅ | |
| B | 50 meters | | ✅ |
| C | 10 meters | | |
| D | Not decided yet | | |

**Outcome:** Approved: Q1 option A; Q2 option B.

## Decision
When a System Admin creates or edits an asset and its location is within 50 meters of another existing asset, the system shows a warning that names the nearby asset or assets and requires an explicit confirmation before saving. The System Admin may cancel and change the location. A distance of exactly 50 meters counts as nearby.

## Consequences
The warning applies to all assets regardless of status. It is a safeguard, not a hard block, so a confirmed save is allowed.

## Acceptance criteria
- **Given** a new asset within 50 meters of an existing asset, **When** the location is set, **Then** a warning names the nearby asset(s) and saving requires confirmation.
- **Given** that warning, **When** the System Admin confirms, **Then** the asset is saved; **When** they cancel, **Then** it is not saved.
- **Given** a location more than 50 meters from every asset, **When** the location is set, **Then** no warning is shown.
- **Given** a location exactly 50 meters away, **When** the location is set, **Then** the warning is shown.
