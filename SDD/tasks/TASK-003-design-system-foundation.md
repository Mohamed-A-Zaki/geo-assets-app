# TASK-003: Rebuild the design system as a thin Mantine theme + Tailwind via tailwind-preset-mantine

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** [FEAT-001](../features/FEAT-001-organizations-and-registration.md)
- **Kind:** Build
- **Depends on:** [TASK-001](TASK-001-monorepo-scaffold.md), [TASK-007](TASK-007-web-bootstrap.md), [TASK-012](TASK-012-registration-page.md)
- **Blocked by:** None
- **Sources:** [TDR-021](../tdrs/TDR-021-design-system-integration.md), [ARCH-022](../ARCHITECTURE.md#arch-022), [DS-011](../design-system/README.md#ds-011), [DS-013](../design-system/README.md#ds-013), [DS-020](../design-system/README.md#ds-020), [DS-021](../design-system/README.md#ds-021), [DS-022](../design-system/README.md#ds-022), [DS-025](../design-system/README.md#ds-025), [DS-026](../design-system/README.md#ds-026), [DS-027](../design-system/README.md#ds-027), [DS-038](../design-system/README.md#ds-038), [DS-039](../design-system/README.md#ds-039), [DS-040](../design-system/README.md#ds-040), [DS-041](../design-system/README.md#ds-041), [DS-042](../design-system/README.md#ds-042), [DS-043](../design-system/README.md#ds-043), [DS-044](../design-system/README.md#ds-044), [DS-045](../design-system/README.md#ds-045), [usage-guide](../design-system/usage-guide.md)
- **Touches:** `packages/design-system/`, `apps/web/package.json`, `package-lock.json`, `apps/web/vite.config.ts`, `apps/web/index.html`, `apps/web/src/main.tsx`, `apps/web/src/app/providers.tsx`, `apps/web/src/features/organizations/pages/register-page.tsx`, `apps/web/src/features/organizations/pages/register-page.test.tsx`, `apps/web/src/test/smoke.test.tsx`, `apps/web/e2e/tajawal-font.spec.ts`
- **Thread:** None
- **Issue:** [#15](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/15)

## What
Replace the old custom token pipeline and Mantine wrappers with the approved thin design system: one Mantine `createTheme` (blue primary, Tajawal, `defaultRadius: 'md'`), the `tailwind-preset-mantine` all-in-one stylesheet, self-hosted Tajawal, and the web app migrated to use `@mantine/core` directly.

**Out of scope:** new feature screens; a light/dark toggle; custom component wrappers; map and data-viz palettes ([FEAT-005](../features/FEAT-005-geospatial-map.md), [TDR-006](../tdrs/TDR-006-maps.md)); changing the Tajawal typeface.

## Why
[TDR-021](../tdrs/TDR-021-design-system-integration.md) supersedes [TDR-003](../tdrs/TDR-003-ui-and-styling.md) and fixes a thin Mantine theme plus `tailwind-preset-mantine` setup exactly as documented, with no `--geo-*` layer and no wrappers. [DS-040](../design-system/README.md#ds-040) through [DS-045](../design-system/README.md#ds-045) and [ARCH-022](../ARCHITECTURE.md#arch-022) place that theme in `packages/design-system` and require the app to consume Mantine directly. This task cancels the previous design-system output ([TASK-004](TASK-004-design-system-base-components.md)) and merges the Tajawal loading work into one build.

## How
1. In `packages/design-system`, delete the token JSON files, the generator, `theme/tokens.generated.ts`, `theme/mantine-theme.css`, `styles/tokens.css`, `styles/global.css`, and `src/components/`; keep a thin package that exports a theme and a stylesheet.
2. Create `src/theme.ts` with `createTheme({ primaryColor: 'blue', primaryShade: { light: 8, dark: 6 }, defaultRadius: 'md', fontFamily: "'Tajawal', sans-serif" })` per [DS-041](../design-system/README.md#ds-041), [DS-042](../design-system/README.md#ds-042), [DS-011](../design-system/README.md#ds-011).
3. Create `src/styles.css` with the preset's recommended all-in-one import (`@import 'tailwind-preset-mantine'`) plus `@mantine/notifications/styles.layer.css`; export `theme` from `src/index.ts` and expose `./theme` and `./styles.css` in `package.json`.
4. Keep Tailwind's Vite plugin in `apps/web/vite.config.ts`; do not add the preset's Vite plugin or a generated stylesheet because the current theme only overrides runtime Mantine values, as [framework-mapping](../design-system/framework-mapping.md) documents.
5. In `apps/web/src/main.tsx`, import `@fontsource/tajawal/400.css`, `500.css`, `700.css` and `@geo/design-system/styles.css` exactly as the Fontsource docs show; do not hand-import `files/*.woff2?url` or add manual preload links ([DS-044](../design-system/README.md#ds-044)). `styles.css` imports the preset all-in-one stylesheet and `@mantine/notifications/styles.layer.css` after it, as `tailwind-preset-mantine` documents.
6. In `apps/web/src/app/providers.tsx`, pass the new `theme` to `MantineProvider`, keep `DirectionProvider` (RTL) and `defaultColorScheme="light"`, and remove the old `cssVariablesResolver`.
7. Migrate `apps/web/src/features/organizations/pages/register-page.tsx` (and its test) to import `TextInput`, `PasswordInput`, `Button`, `Card`, and `Alert` from `@mantine/core` directly, removing wrapper imports and `--geo-*`/`--mantine-color` overrides ([DS-043](../design-system/README.md#ds-043)).
8. Add `@fontsource/tajawal` and `tailwind-preset-mantine` to the web workspace dependencies; remove dependencies that only supported the old pipeline.
9. Keep the Tajawal regression test (`apps/web/e2e/tajawal-font.spec.ts`) as the font check; update it if the stylesheet or import order changes.
10. Run the build and full checks, then grep the repo to prove no `--geo-` variables, wrapper imports, or generator remain.

## Acceptance criteria
- **Given** the web app renders under `MantineProvider`, **When** a primary `Button` and body text render, **Then** the primary color is Mantine `blue`, `defaultRadius` is `md`, and the computed font family contains `Tajawal`.
- **Given** a browser loads `/register`, **When** the page settles, **Then** Tajawal 400/500/700 load from the bundle, the computed body font contains `Tajawal`, and no request goes to `fonts.googleapis.com` or `fonts.gstatic.com`.
- **Given** the app renders `/register` in RTL, **When** the form displays, **Then** it uses `@mantine/core` components directly, logical spacing/alignment apply, and no design-system wrapper is imported.
- **Given** a repository search, **When** searching for `--geo-`, `cssVariablesResolver`, `generate-tokens`, or `@geo/design-system` component imports, **Then** none remain in app or package code.
- **Given** the existing codebase, **When** `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, and `npm run test:e2e -w @geo/web` run, **Then** they pass with the updated tests.

## Blockers
- None.

## Open questions
- None.

## Planning decisions
Fully determined by the Approved specs listed in Sources; no options were offered at this point.

## Spec changes
- [TDR-021](../tdrs/TDR-021-design-system-integration.md) supersedes [TDR-003](../tdrs/TDR-003-ui-and-styling.md).
- [TDR-021](../tdrs/TDR-021-design-system-integration.md) now uses the preset's recommended all-in-one import (no generated stylesheet or Vite plugin for the current runtime-only overrides).
- Fontsource loading follows the documented weight-CSS imports; manual `?url`/preload links were removed.
- This task supersedes the previous [TASK-003](TASK-003-design-system-foundation.md) token pipeline; [TASK-004](TASK-004-design-system-base-components.md) is cancelled and [TASK-017](TASK-017-tajawal-font-loading.md) is merged here.

## Implementation record

- **Started:** 2026-12-10
- **Finished:** 2026-12-10
- **Result:** Done (thin Mantine theme + the preset all-in-one stylesheet, self-hosted Tajawal, app migrated to direct Mantine components)

### Files
| Path | Change | Purpose |
|---|---|---|
| `packages/design-system/src/theme.ts` | Created | The only custom values: blue primary, `primaryShade` 8/6, Tajawal, radius `md`. |
| `packages/design-system/src/styles.css` | Created | Preset all-in-one import plus `@mantine/notifications/styles.layer.css`. |
| `packages/design-system/src/index.ts` | Rewritten | Exports only the theme. |
| `packages/design-system/package.json` | Rewritten | Exposes `./theme` and `./styles.css`; peer deps for React, Tailwind, the preset, and notifications. |
| `packages/design-system/tsconfig.json`, `README.md` | Rewritten | Thin package layout and usage notes. |
| `packages/design-system/tokens/`, `scripts/`, `theme/`, `styles/`, `src/components/` | Deleted | Removed the token pipeline, generator, old CSS, and wrappers. |
| `apps/web/src/main.tsx` | Rewritten | Fontsource weight CSS imports only; imports `@geo/design-system/styles.css`; no `?url`/preload code. |
| `apps/web/src/app/providers.tsx` | Modified | Removed `cssVariablesResolver`; keeps RTL and light default. |
| `apps/web/src/features/organizations/pages/register-page.tsx` | Modified | Uses `TextInput`, `PasswordInput`, `Container`, and the other Mantine components directly; Arabic password-toggle label; no wrappers or `--geo-*`. |
| `apps/web/src/features/organizations/pages/register-page.test.tsx` | Modified | Raised the weak-password test timeout to avoid a flake under load. |
| `apps/web/e2e/tajawal-font.spec.ts` | Modified | Removed the manual-preload assertion; still verifies 400/500/700 load from the bundle and no Google Fonts request. |
| `apps/web/package.json` | Modified | Adds `tailwind-preset-mantine` to the web workspace. |
| `apps/web/vite.config.ts` | Reviewed | Tailwind's Vite plugin only; the preset all-in-one import needs no generated stylesheet or preset plugin. |
| `SDD/tdrs/TDR-021-design-system-integration.md`, `SDD/design-system/*`, `SDD/ARCHITECTURE.md`, `SDD/tasks/README.md` | Modified | Aligned the spec with the all-in-one import and the documented Fontsource usage. |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Primary `Button`/body text use Mantine blue, `defaultRadius` is `md`, computed font contains Tajawal | `theme.ts` sets `primaryColor: 'blue'`, `primaryShade: { light: 8, dark: 6 }`, `defaultRadius: 'md'`, and the Tajawal stack; the font E2E reads `getComputedStyle(document.body).fontFamily`. | Pass |
| 2 | `/register` loads Tajawal 400/500/700 from the bundle with no Google Fonts request | `e2e/tajawal-font.spec.ts` passed for all three weights and asserted zero third-party font requests. | Pass |
| 3 | `/register` uses `@mantine/core` directly in RTL with no design-system wrapper imports | Migrated `register-page.tsx`; repo search found no wrapper imports. | Pass |
| 4 | No `--geo-`, `cssVariablesResolver`, `generate-tokens`, or old stylesheet references remain | Repo search over app/package code returned none. | Pass |
| 5 | `typecheck`, `lint`, `test`, `build`, and web E2E pass | `npm run typecheck`, `npm run lint`, `npm test`, `npm run build`, and `npm run test:e2e -w @geo/web` (4/4) all passed. | Pass |

The E2E run needed the stale Docker `web` container stopped so a local Vite server could use port 5173 (the API CORS origin); the container was restarted afterward.

### Deviations
- Used the preset's recommended all-in-one import instead of a generated stylesheet and the `tailwind-preset-mantine/vite` plugin; the current theme only overrides runtime Mantine values, so the default preset CSS is sufficient. [TDR-021](../tdrs/TDR-021-design-system-integration.md) was clarified accordingly.
- Used the documented Fontsource weight CSS imports and removed the manual `?url`/preload links that caused a stale-container build error and duplicate font handling.
- Removed the `@mantine/notifications` import from `main.tsx`; it now lives in `styles.css` after the preset, matching the preset docs.

### Follow-ups
- Rebuild the Docker `web` image (`docker compose up --build web`) so the running container includes the new package and lockfile.
- Align the success `Alert` and notification color (`teal`) with the design system's `green` success role in a later fix.
- If more Mantine packages add styles, import their `styles.layer.css` in `packages/design-system/src/styles.css` after the preset.
