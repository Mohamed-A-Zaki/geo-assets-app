# TASK-007: Wire language direction and theme persistence

- **Status:** Blocked
- **Date:** 2026-12-10
- **Feature:** None (project-wide)
- **Kind:** Build
- **Depends on:** [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md), [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md)
- **Blocked by:** [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md), [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md)
- **Sources:** [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [TDR-008](../tdrs/TDR-008-i18next-rtl.md), [DS-020](../design-system/README.md#ds-020), [DS-021](../design-system/README.md#ds-021), [ARCH-026](../ARCHITECTURE.md#arch-026), [ARCH-027](../ARCHITECTURE.md#arch-027)
- **Touches:** apps/web/src/app/providers.tsx
- **Thread:** None
- **Issue:** [#46](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/46)

## What
Connect the language resources to direction and let the theme follow the OS with a persisted user override.

**Out of scope:** The visible language and theme controls ([TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md)), per-account language persistence ([FEAT-001](../features/FEAT-001-authentication-and-roles.md)), and feature content.

## Why
The app still hardcodes `initialDirection="rtl"` and `defaultColorScheme="light"`, so switching to English would keep an RTL layout and the user's theme choice would not follow the OS or survive a reload. [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md) and [DS-020](../design-system/README.md#ds-020) require RTL for Arabic and LTR for English, while [DS-021](../design-system/README.md#ds-021) requires an OS default with a persisted override.

## How
1. Import the i18n instance in `apps/web/src/app/providers.tsx` and read the active language with `useTranslation()` so the provider re-renders when the language changes.
2. Compute `getDirection(language)` from `@/shared/i18n/direction` and render `DirectionProvider` with `key={language}` and `initialDirection={direction}` so Mantine remounts its direction context.
3. In an effect, set `document.documentElement.lang = language` and `document.documentElement.dir = direction` after every change; keep the initial document direction consistent with the stored language.
4. Set `MantineProvider` `defaultColorScheme="auto"` so the first visit follows the OS. Keep Mantine's default color-scheme manager (local storage key `mantine-color-scheme-value`) so an explicit light/dark choice persists across reloads.
5. Add a provider test that renders with Arabic, switches to English, and asserts `lang`, `dir`, and the Mantine direction; add a theme test that stores `dark`, remounts, and asserts the computed dark scheme.
6. Do not add the header controls; [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) consumes `useMantineColorScheme` and `i18n.changeLanguage` from this wiring.

## Acceptance criteria
- **Given** no stored language, **When** the app starts, **Then** `html lang="ar"` and `dir="rtl"` are set and Mantine renders RTL.
- **Given** the user switches to English, **Then** `html lang="en"` and `dir="ltr"` are set without a reload, and Mantine components follow LTR.
- **Given** no stored theme and `prefers-color-scheme: dark`, **When** the app starts, **Then** the computed scheme is dark.
- **Given** the user selects dark, **When** the app reloads, **Then** dark is still active; selecting light persists the same way.
- **Given** the browser is set back to system, **Then** `auto` follows the OS again and does not override the stored explicit choice.

## Blockers
- [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md) and [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md) must be Done.

## Open questions
- None.

## Planning decisions
Fully determined by the Approved specs listed in Sources; no options were offered. The foundation switch is in-memory; per-account persistence is [FEAT-001](../features/FEAT-001-authentication-and-roles.md).

## Spec changes
None.
