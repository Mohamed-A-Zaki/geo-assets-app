# TDR-006: Use Leaflet and React Leaflet for the interactive map

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [TDR-002](TDR-002-frontend-framework-and-build.md), [PRD-002](../prds/PRD-002-tenant-data-isolation.md)

## Context
Assets have a geographic point that must be shown on a calm, RTL-aware interactive map, with markers, clusters, location picking, and popups. The spec fixes `leaflet` as the map engine and `react-leaflet` as its React bindings, with OpenStreetMap-based tiles in development. This decision records the mapping library; the production tile provider is deferred.

## Options offered and your choice
Provided by the user; no options were offered.

## Decision
Use `leaflet` as the map engine and `react-leaflet` (v5.x, compatible with the chosen React version) as its React bindings, with `@types/leaflet` added as a dev dependency. Leaflet CSS is loaded once from a clear styles entry point and the map container height is set explicitly. RTL affects surrounding controls and panels but never the coordinates or the map geography. The production tile provider is a deferred decision (OpenStreetMap-based tiles in development, with attribution and usage policy).

## Options considered
### Option A: Leaflet + React Leaflet (chosen)
- Pros: lightweight, open-source, full control of markers/popups, broad tile-provider support; matches the spec.
- Cons: imperative under the hood; CSS and container sizing must be handled; no WebGL vector rendering.
### Option B: MapLibre GL / Mapbox GL
- Pros: GPU vector rendering, smooth clustering at scale.
- Cons: heavier, WebGL requirement, possible tile licensing costs. Why not: the spec fixes Leaflet for the MVP's point-only map.
### Option C: Google Maps
- Pros: familiar base map and tooling.
- Cons: API keys, billing, and usage limits. Why not: the spec fixes Leaflet and OSM-based tiles.

## Consequences
- Positive: small footprint, flexible markers and popups, works with open tiles.
- Negative / trade-offs we accept: manual clustering/performance work if markers grow large; tile provider still to choose for production.
- Follow-ups: production tile provider TDR; accessible alternative asset list/panel.

## Verification
The map renders with OpenStreetMap tiles, asset markers appear, selecting a marker shows details, and RTL layout keeps coordinates correct; Leaflet CSS is loaded once and the container has an explicit height.

## Revisit when
Marker volume requires vector rendering, or the production tile provider changes licensing/performance needs.
