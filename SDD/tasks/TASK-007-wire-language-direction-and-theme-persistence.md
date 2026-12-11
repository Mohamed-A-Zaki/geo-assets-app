# TASK-007: Wire language direction and theme persistence

- **Status:** Done
- **Date:** 2026-12-10
- **Feature:** None (project-wide)
- **Kind:** Build
- **Depends on:** [TASK-001](TASK-001-migrate-design-system-tokens-and-theme.md), [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md)
- **Blocked by:** None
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
- None.

## Open questions
- None.

## Planning decisions
Fully determined by the Approved specs listed in Sources; no options were offered. The foundation switch is in-memory; per-account persistence is [FEAT-001](../features/FEAT-001-authentication-and-roles.md).

## Spec changes
None.

## Implementation record

- **Started:** 2026-12-10
- **Finished:** 2026-12-10
- **Result:** Done

### Files
| Path | Change | Purpose |
|---|---|---|
| `apps/web/src/app/providers.tsx` | Updated | Imports `@/shared/i18n`, reads the active language with `useTranslation`, derives `getDirection`, syncs `document.documentElement.lang/dir`, remounts `DirectionProvider` via `key={language}`, and sets `defaultColorScheme="auto"` (How 1-4) |
| `apps/web/src/app/providers.test.tsx` | Created | Arabic RTL, English LTR, OS dark default, persisted dark/light, and auto-follows-OS tests (How 5) |

### Verification
| # | Acceptance criterion | Check | Result |
|---|---|---|---|
| 1 | With no stored language, the app starts with `html lang="ar"`, `dir="rtl"`, and Mantine RTL | `providers.test.tsx > starts in Arabic RTL and sets the document attributes` | Pass |
| 2 | Switching to English sets `lang="en"`, `dir="ltr"` without a reload, and Mantine follows LTR | `providers.test.tsx > switches the document and Mantine direction to LTR when the language changes` | Pass |
| 3 | With no stored theme and `prefers-color-scheme: dark`, the computed scheme is dark | `providers.test.tsx > follows the OS dark scheme when no theme is stored` | Pass |
| 4 | Selecting dark survives a remount; selecting light persists the same way | `providers.test.tsx > keeps an explicitly chosen dark theme after a remount` and `> keeps an explicitly chosen light theme when the OS is dark` | Pass |
| 5 | An `auto` theme follows the OS and an explicit choice is not overridden | `providers.test.tsx > lets an auto theme follow the OS` plus `> keeps an explicitly chosen light theme when the OS is dark` | Pass |

Commands run: `npm run typecheck -w @geo/web` → passes; `npm run lint -w @geo/web` → passes (one pre-existing "Multiple projects found" notice); `npm test -w @geo/web` → 5 files, 22 tests passed.

### Deviations
- Added `apps/web/src/app/providers.test.tsx`, which was not in the task's `Touches`, because How step 5 requires provider and theme tests.
- Mantine v9's `useDirection()` returns a `{ dir, toggleDirection, setDirection }` object, so the test probe reads `.dir`.
- "Stored language" here means the active i18n language; browser/per-account persistence is out of scope ([TASK-021](TASK-021-persist-account-language-preference.md)), so the initial document direction is derived from the running i18n instance.

### Follow-ups
- [TASK-010](TASK-010-rebuild-app-shell-with-foreground-controls.md) adds the visible language and theme controls and consumes this wiring.
- [TASK-021](TASK-021-persist-account-language-preference.md) persists the language per account.
- jsdom cannot fire live OS colour-scheme changes; a Playwright check can cover that later.
