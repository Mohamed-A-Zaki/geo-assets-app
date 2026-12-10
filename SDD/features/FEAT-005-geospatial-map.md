# FEAT-005: Geospatial Map

- **Status:** Planned later
- **Date:** 2026-12-10
- **Epic:** [EPIC-003](../epics/EPIC-003-geospatial-mapping.md)
- **Depends on:** [FEAT-004](FEAT-004-assets.md)
- **Issue:** [#9](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/9)

## Summary
Shows the organization's assets on a calm interactive map, lets the admin pick or adjust an asset's location point, and lets the admin open an asset's details from its marker. Asset map data is also available as GeoJSON.

## In scope
- Interactive base map with the organization's assets as markers and clusters.
- Picking an asset location on the map when creating or editing an asset.
- Opening asset details when a marker is selected.
- Returning asset locations in a map-friendly / GeoJSON form.
- An accessible alternative list/panel so map data is reachable without marker interaction.

## Out of scope
- Lines, polygons, and advanced GIS analysis (out of MVP scope).
- Real-time GPS tracking (out of MVP scope).
- Asset attribute and category rules ([FEAT-004](FEAT-004-assets.md)).
