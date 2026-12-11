# FEAT-003: Asset Management

- **Status:** Building
- **Date:** 2026-12-10
- **Epic:** None
- **Depends on:** [FEAT-002](FEAT-002-asset-categories.md)
- **Issue:** [#37](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/37)

## Summary
Lets the System Admin register a field asset with its number, name, category, status, location, optional image, notes, and registration date, and then edit or delete it. Viewers can read the asset data but cannot change it.

## In scope
- Create, edit, and delete assets.
- An automatically generated asset number.
- The three asset statuses.
- A required geographic location and one optional image.
- Choosing the required location on the map inside the asset form; the picker is built here and reused by [FEAT-004](FEAT-004-interactive-map.md).
- Automatic registration date.

## Out of scope
- Maintenance work orders or maintenance scheduling.
- Asset history or an audit trail.
- Bulk import or export.
- Multiple images or other attachments beyond one image.
