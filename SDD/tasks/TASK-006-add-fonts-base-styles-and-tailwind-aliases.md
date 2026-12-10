# TASK-006: Add Roboto, global base styles, and semantic Tailwind utilities

- **Status:** Blocked
- **Date:** 2026-12-10
- **Feature:** None (project-wide)
- **Kind:** Build
- **Depends on:** [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md)
- **Blocked by:** [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md)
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
- [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md) must be Done.

## Open questions
- None.

## Planning decisions
**Assumed default (confirmed in the confirmation summary):** The semantic utility names are `bg-canvas`, `bg-surface`, `text-fg`, `text-fg-muted`, `border-border`, `bg-primary-action`, `text-on-primary`, plus status utilities; no alternative was offered.

## Spec changes
None.
