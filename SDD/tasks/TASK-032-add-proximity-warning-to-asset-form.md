# TASK-032: Add the 50 m proximity warning and confirmation to the asset form

- **Status:** Blocked
- **Date:** 2026-12-11
- **Feature:** [FEAT-004](../features/FEAT-004-interactive-map.md)
- **Kind:** Build
- **Depends on:** [TASK-030](TASK-030-extend-asset-api-with-search-map-and-proximity-reads.md), [TASK-029](TASK-029-build-asset-write-flow-with-image-and-location.md)
- **Blocked by:** [TASK-030](TASK-030-extend-asset-api-with-search-map-and-proximity-reads.md) and [TASK-029](TASK-029-build-asset-write-flow-with-image-and-location.md) must be Done.
- **Sources:** [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [PRD-021](../prds/PRD-021-set-location-on-map.md), [PRD-023](../prds/PRD-023-proximity-duplicate-warning.md), [TDR-024](../tdrs/TDR-024-frontend-testing.md), [TDR-026](../tdrs/TDR-026-leaflet-osm.md), [DB-008](../DATABASE.md#db-008), [DS-016](../design-system/README.md#ds-016), [DS-018](../design-system/README.md#ds-018), [DS-024](../design-system/README.md#ds-024), [ARCH-027](../ARCHITECTURE.md#arch-027), [ARCH-034](../ARCHITECTURE.md#arch-034), [ARCH-037](../ARCHITECTURE.md#arch-037)
- **Touches:** apps/web/src/features/assets/api/assets-api.ts, apps/web/src/features/assets/api/use-assets.ts, apps/web/src/features/assets/components/proximity-warning-modal.tsx, apps/web/src/features/assets/pages/asset-form-page.tsx, apps/web/src/features/assets/__tests__/, apps/web/src/shared/i18n/locales/ar.json, apps/web/src/shared/i18n/locales/en.json, apps/web/e2e/assets.spec.ts
- **Thread:** None
- **Issue:** [#71](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/71)

## What
Warn the System Admin and require an explicit confirmation when a chosen asset location is within 50 meters of another existing asset.

**Out of scope:** the proximity backend query ([TASK-030](TASK-030-extend-asset-api-with-search-map-and-proximity-reads.md)); the asset form and location picker themselves ([TASK-029](TASK-029-build-asset-write-flow-with-image-and-location.md)); the map display screen ([TASK-031](TASK-031-build-interactive-map-screen.md)); changing the 50 m rule or making it a hard block ([PRD-023](../prds/PRD-023-proximity-duplicate-warning.md)).

## Why
[PRD-023](../prds/PRD-023-proximity-duplicate-warning.md) requires that when an asset is created or edited within 50 meters of another asset (exactly 50 m counts), the system names the nearby asset(s) and requires an explicit confirmation before saving, while still letting the System Admin cancel and change the location. [PRD-021](../prds/PRD-021-set-location-on-map.md) and [TASK-029](TASK-029-build-asset-write-flow-with-image-and-location.md) provide the map location picker this guard protects. Without this warning duplicate assets can be registered silently.

## How
1. Add `findNearbyAssets({ latitude, longitude, excludeId? })` to `apps/web/src/features/assets/api/assets-api.ts` using the envelope-aware client; it calls `GET /assets/proximity` and returns `NearbyAsset[]` ([TDR-010](../tdrs/TDR-010-rest-contract-envelope.md)).
2. Add `useNearbyAssetsQuery({ latitude, longitude }, excludeId?)` to `use-assets.ts` with a stable key such as `['assets', 'proximity', { latitude, longitude, excludeId }]`; enable it only when a valid point is set, and debounce the location so it does not fire on every keystroke ([TDR-006](../tdrs/TDR-006-tanstack-query-zustand.md), [ARCH-037](../ARCHITECTURE.md#arch-037)).
3. Create `proximity-warning-modal.tsx`: an accessible Mantine `Modal` (`role="dialog"`, focus trap, Escape = cancel) titled with a warning, explaining that the location is within 50 meters of existing asset(s), and listing each nearby asset by asset number (LTR) and name. Provide explicit Confirm and Cancel buttons ([DS-016](../design-system/README.md#ds-016), [DS-018](../design-system/README.md#ds-018), [DS-024](../design-system/README.md#ds-024)).
4. Wire the CHECK into `asset-form-page.tsx` (built in [TASK-029](TASK-029-build-asset-write-flow-with-image-and-location.md)):
   - After the location is set (a map click or a valid coordinate edit), run `useNearbyAssetsQuery` with `excludeId` set to the current asset id on edit and omitted on create.
   - When the result is non-empty, open the warning modal naming the nearby asset(s) and block Save until the admin explicitly confirms ([PRD-023](../prds/PRD-023-proximity-duplicate-warning.md)).
   - Confirm records the acknowledgement for the current point and allows Save to proceed; Cancel closes the modal, keeps Save blocked, and returns focus to the location picker so the point can be changed.
   - Reset the acknowledgement whenever the location changes; a location more than 50 meters from every asset shows no warning and does not block Save ([PRD-023](../prds/PRD-023-proximity-duplicate-warning.md)).
5. Add i18n keys to `ar.json` and `en.json` for the warning title, body, nearby-asset label, Confirm, and Cancel, keeping Arabic/English parity and RTL ([PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md)).
6. Tests:
   - API client tests: `/assets/proximity` query parameters include `latitude`, `longitude`, and `excludeId` when present, and the envelope is unwrapped.
   - Component tests: no warning at 60 m; warning at 40 m and at exactly 50 m; the warning names the nearby asset(s); Confirm allows Save; Cancel blocks Save and returns to picking; changing the location resets the acknowledgement; on edit the asset itself is excluded while other nearby assets still warn; the modal closes on Escape; Viewer never reaches the form.
   - Extend `apps/web/e2e/assets.spec.ts` with a proximity Confirm and a Cancel journey.
   - Run `npm run typecheck`, `npm run lint`, `npm test -w @geo/web`, and `npm run test:e2e -w @geo/web`.

## Acceptance criteria
- **Given** a new asset whose location is within 50 meters of an existing asset, **When** the location is set, **Then** a warning names the nearby asset(s) and saving requires an explicit confirmation ([PRD-023](../prds/PRD-023-proximity-duplicate-warning.md)).
- **Given** a location exactly 50 meters away, **Then** the warning is shown; **Given** a location more than 50 meters from every asset, **Then** no warning is shown ([PRD-023](../prds/PRD-023-proximity-duplicate-warning.md), [DB-008](../DATABASE.md#db-008)).
- **Given** the warning, **When** the System Admin confirms, **Then** the asset can be saved; **When** they cancel, **Then** it is not saved and they can change the location ([PRD-023](../prds/PRD-023-proximity-duplicate-warning.md)).
- **Given** an edit, **Then** the asset being edited is excluded from its own proximity check while other nearby assets still trigger the warning ([PRD-023](../prds/PRD-023-proximity-duplicate-warning.md)).
- **Given** a Viewer, **Then** they cannot open the form or set a location, so the warning is never reachable for them ([PRD-021](../prds/PRD-021-set-location-on-map.md), [PRD-001](../prds/PRD-001-user-roles-and-permissions.md)).
- **Given** Arabic or English, **Then** the warning is localized, RTL-correct, and keyboard-accessible ([PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [DS-016](../design-system/README.md#ds-016)).
- **Given** the web workspace, **When** `npm run typecheck`, `npm run lint`, `npm test -w @geo/web`, and `npm run test:e2e -w @geo/web` run, **Then** all pass.

## Blockers
- [TASK-030](TASK-030-extend-asset-api-with-search-map-and-proximity-reads.md) must be Done for `GET /assets/proximity` and the `NearbyAsset` type.
- [TASK-029](TASK-029-build-asset-write-flow-with-image-and-location.md) must be Done for the asset form and the map location picker this warning hooks into.

## Open questions
- None.

## Planning decisions
**Q1:** How should [FEAT-004](../features/FEAT-004-interactive-map.md) be split into tasks?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Five tasks: 3 backend + map screen + proximity UI | ✅ | |
| B | Three tasks: backend + map screen + proximity UI | | ✅ |
| C | Two tasks: backend + one combined frontend task | | |
| D | Not decided yet | | |

**Outcome:** Approved: option B chosen. This task owns the proximity warning UI in the asset form.

**Q4:** When and how should the proximity confirmation happen in the asset form?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Warning modal on location set, confirm then Save | ✅ | ✅ |
| B | Check and confirm on Save | | |
| C | Inline warning on set, confirm at Save | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen. The check runs as soon as the location is set; a modal names the nearby asset(s); Confirm acknowledges the point and allows Save; Cancel returns to picking.

## Spec changes
None.
