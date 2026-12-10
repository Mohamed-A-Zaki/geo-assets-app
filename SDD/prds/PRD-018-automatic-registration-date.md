# PRD-018: The registration date is set automatically and cannot be edited

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-003](../features/FEAT-003-asset-management.md)
- **Related:** [PRD-013](PRD-013-asset-fields.md)

## Context
The business lists a registration date on every asset but does not say who sets it.

## Options offered and your choice
Assumed default, confirmed by the user in the summary: the registration date is set automatically at creation and is not editable.

## Decision
The system records the registration date automatically when an asset is created. It is shown on the asset and cannot be changed by any user.

## Consequences
No date field is editable in the asset form. The date is useful for ordering and display.

## Acceptance criteria
- **Given** a new asset, **When** it is created, **Then** its registration date is set to the creation time.
- **Given** a saved asset, **When** the System Admin edits it, **Then** the registration date cannot be changed.
- **Given** two assets created at different times, **When** they are listed, **Then** each shows its own registration date.
