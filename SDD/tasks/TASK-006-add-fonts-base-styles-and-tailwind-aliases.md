# TASK-006: Add Roboto, global base styles, and semantic Tailwind utilities

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** None (project-wide)
- **Kind:** Build
- **Depends on:** [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md)
- **Blocked by:** None
- **Sources:** [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md), [TDR-006](../tdrs/TDR-006-tanstack-query-zustand.md), [DS-006](../design-system/README.md#ds-006), [DS-007](../design-system/README.md#ds-007), [DS-020](../design-system/README.md#ds-020), [DS-023](../design-system/README.md#ds-023), [ARCH-024](../ARCHITECTURE.md#arch-024), [ARCH-025](../ARCHITECTURE.md#arch-025)
- **Touches:** apps/web/package.json, apps/web/src/main.tsx, packages/design-system/src/styles.css
- **Thread:** None
- **Issue:** [#45](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/45)

## What
Load the Latin font and make the global base layer use the new semantic tokens and direction-aware Tailwind aliases.

**Out of scope:** Direction and theme providers ([TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md)), the app shell ([TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md)), and feature-specific component styles.

## Why
[TDR-006](../tdrs/TDR-006-tanstack-query-zustand.md) requires Roboto for English alongside Tajawal for Arabic, and [DS-007](../design-system/README.md#ds-007) and [DS-020](../design-system/README.md#ds-020) define the two font families and the logical-property rules. After [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md), the old global styles still reference Meridian variables (`--geo-color-background`, `--geo-color-text`, `--geo-color-focus`) and hardcode right alignment, which breaks English/LTR.

## How
1. Add `@fontsource/roboto` to `apps/web/package.json`, then import `@fontsource/roboto/400.css`, `500.css`, and `700.css` in `apps/web/src/main.tsx` next to Tajawal.
2. In `packages/design-system/src/styles.css`, replace the Meridian comment and remove the map/chart `@theme` aliases.
3. Define the semantic Tailwind aliases with `@theme inline`: `--color-canvas` (`color.bg.page`), `--color-surface` (`color.bg.surface`), `--color-surface-muted` (`color.bg.surfaceMuted`), `--color-fg` (`color.text.primary`), `--color-fg-muted` (`color.text.muted`), `--color-border` (`color.border.default`), `--color-primary-action` (`color.action.primary.bg`), `--color-on-primary` (`color.action.primary.text`), and status `fg`/`bg`/`border` pairs (`good`, `maintenance`, `out-of-service`) mapped to the `color.status.*` tokens.
4. In `@layer base`, set `html[lang="ar"]` to `font-family: var(--geo-font-family-arabic)` and `html[lang="en"]` to `var(--geo-font-family-latin)`; set body background to `var(--geo-color-bg-page)` and text to `var(--geo-color-text-primary)`.
5. Replace hardcoded `text-align: right` on inputs, textareas, selects, and placeholders with logical `text-align: start`; set placeholders to `var(--geo-color-text-subtle)`. Keep the focus-visible outline at 2px with a 2px offset using `var(--geo-color-border-focus)` and keep the reduced-motion block.
6. Keep the 44px touch-target rule for interactive controls via a utility or base rule that does not shrink below `var(--geo-control-touch-target)`.
7. Run `npm run typecheck`, `npm run lint`, and `npm run build -w @geo/web`; verify a page still renders in Arabic and an English `lang` override uses Roboto.

## Acceptance criteria
- **Given** the web app, **When** it loads, **Then** Tajawal 400/500/700 and Roboto 400/500/700 are available, with Arabic using Tajawal and English using Roboto.
- **Given** `html[lang="ar"]` or `html[lang="en"]`, **When** the page renders, **Then** the font family follows the language and inputs align to the logical start edge.
- **Given** `bg-canvas`, `bg-surface`, `text-fg`, `text-fg-muted`, `border-border`, `bg-primary-action`, and `text-on-primary`, **When** used in markup, **Then** each resolves to the matching `--geo-color-*` variable.
- **Given** a keyboard focus, **Then** the visible outline is 2px with a 2px offset in both schemes.
- **Given** a touch device, **Then** interactive header and navigation controls expose at least a 44×44px target.
- **Given** the old map/chart aliases, **When** searched, **Then** none remain in `styles.css`.

## Blockers
- None.

## Open questions
- None.

## Planning decisions
**Assumed default (confirmed in the confirmation summary):** The semantic utility names are `bg-canvas`, `bg-surface`, `text-fg`, `text-fg-muted`, `border-border`, `bg-primary-action`, `text-on-primary`, plus status utilities; no alternative was offered.

## Spec changes
None.

## Implementation record

- **Started:** 2026-12-10
- **Finished:** 2026-12-10
- **Result:** Done

### Files
| Path | Change | Purpose |
|---|---|---|
| apps/web/package.json | Updated | Added `@fontsource/roboto` `^5.3.1` (How step 1) |
| package-lock.json | Updated | Lockfile entry for Roboto |
| apps/web/src/main.tsx | Updated | Import Roboto 400/500/700 next to Tajawal (How step 1) |
| packages/design-system/src/styles.css | Updated | Arabic/English font families, semantic Tailwind aliases, logical input alignment, focus ring, 44px `touch-target` utility; removed map/chart aliases (How steps 2–6) |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | Tajawal 400/500/700 and Roboto 400/500/700 are available, Arabic uses Tajawal, English uses Roboto | `vite build` emitted both font families' woff/woff2; compiled CSS: `html[lang=ar]{font-family:var(--geo-font-family-arabic)}`, `html[lang=en]{font-family:var(--geo-font-family-latin)}` | Pass |
| 2 | Font follows `html[lang]`; inputs align to the logical start edge | Compiled CSS: both `html[lang]` rules present; `input,textarea,select{--input-text-align:start;text-align:start}` and `::placeholder{...text-align:start}` | Pass |
| 3 | `bg-canvas`, `bg-surface`, `text-fg`, `text-fg-muted`, `border-border`, `bg-primary-action`, `text-on-primary` resolve to the matching `--geo-color-*` | Temporary usage compiled to `.bg-canvas{background-color:var(--geo-color-bg-page)}` … `.text-on-primary{color:var(--geo-color-action-primary-text)}`; status pairs map to success/warning/danger | Pass |
| 4 | Keyboard focus outline is 2px with a 2px offset in both schemes | Compiled CSS `:focus-visible{outline:2px solid var(--geo-color-border-focus);outline-offset:2px}`; the variable is scheme-aware in `css-variables-resolver` | Pass |
| 5 | Touch devices expose at least 44×44px targets | `@utility touch-target` compiles to `min-width/min-height: var(--geo-control-touch-target)` (token = `44px`); applied to header/navigation controls in [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) | Pass |
| 6 | No old map/chart aliases remain in `styles.css` | Source has no `--color-map-*`, `--color-chart-*`, or `Meridian` references | Pass |

Commands run: `npm run typecheck --workspace @geo/web` : passed. `npm run lint --workspace @geo/web` : passed (only the pre-existing multiple-tsconfig warning). `npm run build --workspace @geo/web` : passed; Roboto and Tajawal assets bundled.

### Deviations
- None.

### Follow-ups
- None. (The web suite passes 22/22 after [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md) landed.)
