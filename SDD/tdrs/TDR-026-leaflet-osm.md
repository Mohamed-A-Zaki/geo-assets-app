# TDR-026: Render the map with Leaflet and OpenStreetMap-compatible tiles

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-020](../prds/PRD-020-map-display-and-status-distinction.md), [PRD-021](../prds/PRD-021-set-location-on-map.md), [PRD-022](../prds/PRD-022-search-and-filter.md), [PRD-023](../prds/PRD-023-proximity-duplicate-warning.md)

## Context
The map shows every asset as a status-distinct marker, shows details on selection, lets the System Admin pick a location, and supports search and filters. It must work without a paid key at this scale and support Arabic labels and RTL layout.

## Options offered and your choice
**Question:** Which map library and tile provider?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Leaflet + OSM-compatible tiles | ✅ | ✅ |
| B | Mapbox GL JS | | |
| C | Google Maps Platform | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen.

## Decision
Use Leaflet with React Leaflet and OpenStreetMap-compatible raster tiles from a configurable URL. Render one marker per asset with a style per status, show details in a popup, and let the System Admin set the location by clicking the map. Keep the tile URL and attribution in configuration.

## Options considered
### Option A: Leaflet + OSM (chosen)
- Pros: free; lightweight; no API key; existing code.
- Cons: raster tiles; usage policy must be respected.
### Option B: Mapbox GL
- Pros: smooth vector rendering.
- Cons: paid key and vendor dependency.
### Option C: Google Maps
- Pros: familiar basemap.
- Cons: paid key and stricter terms.
### Option D: Not decided yet
- Pros: none now.
- Cons: blocks the map feature.

## Consequences
- Positive: low cost and simple integration.
- Negative / trade-offs we accept: tile availability depends on the provider, and attribution is required.
- Follow-ups: choose a production tile provider if public OSM limits are hit.

## Verification
The map renders all assets with distinct status markers, a click on create/edit sets the coordinates, a popup shows asset details, and filters update the markers.

## Revisit when
Traffic outgrows the public tile policy or vector rendering is required.
