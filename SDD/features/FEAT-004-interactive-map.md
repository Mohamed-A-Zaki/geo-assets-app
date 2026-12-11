# FEAT-004: Interactive Map

- **Status:** Building
- **Date:** 2026-12-10
- **Epic:** None
- **Depends on:** [FEAT-003](FEAT-003-asset-management.md)
- **Issue:** [#38](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/38)

## Summary
Shows every asset on an interactive map, distinguishes assets by status, shows an asset's data when selected, lets the System Admin set a location when creating or editing an asset, supports search and filtering, and warns when a new asset is registered near an existing one.

## In scope
- Map with every asset as a marker.
- Status distinction and asset details on selection.
- Reusing the asset-form location picker built in [FEAT-003](FEAT-003-asset-management.md).
- Search by name or number and filtering by status and category.
- Proximity warning with explicit confirmation within 50 meters.

## Out of scope
- Advanced GIS analysis, buffers, or overlays.
- Line and polygon geometries.
- Real-time GPS tracking or routing.
