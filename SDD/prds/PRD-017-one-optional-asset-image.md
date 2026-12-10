# PRD-017: An asset has one optional image

- **Status:** Approved
- **Date:** 2026-12-10
- **Feature:** [FEAT-003](../features/FEAT-003-asset-management.md)
- **Related:** [PRD-013](PRD-013-asset-fields.md)

## Context
The business lists an asset image among the asset data but does not say whether it is required or how many are allowed.

## Options offered and your choice
**Question:** How many images may an asset have, and is an image required?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | One optional image | ✅ | ✅ |
| B | One required image | | |
| C | Multiple images | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
An asset may have at most one image, and the image is optional. A System Admin can add, replace, or remove the image. The accepted file types and size limit are technical decisions made later.

## Consequences
An asset without an image is valid. The asset view shows a placeholder when there is no image.

## Acceptance criteria
- **Given** an asset form, **When** no image is chosen, **Then** the asset is still saved.
- **Given** an asset with an image, **When** the System Admin replaces it, **Then** the new image is stored and shown.
- **Given** an asset with an image, **When** the System Admin removes it, **Then** the asset remains saved without an image.
