# TASK-010: Rebuild the app shell with the approved frame and header controls

- **Status:** Blocked
- **Date:** 2026-12-10
- **Feature:** None (project-wide)
- **Kind:** Build
- **Depends on:** [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md), [TASK-006](TASK-006-add-fonts-base-styles-and-tailwind-aliases.md), [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md)
- **Blocked by:** [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md), [TASK-006](TASK-006-add-fonts-base-styles-and-tailwind-aliases.md), [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md)
- **Sources:** [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [TDR-005](../tdrs/TDR-005-mantine-tailwind-ui.md), [TDR-007](../tdrs/TDR-007-mantine-form-notifications.md), [DS-014](../design-system/README.md#ds-014), [DS-015](../design-system/README.md#ds-015), [DS-016](../design-system/README.md#ds-016), [DS-020](../design-system/README.md#ds-020), [DS-021](../design-system/README.md#ds-021), [DS-023](../design-system/README.md#ds-023), [ARCH-023](../ARCHITECTURE.md#arch-023), [ARCH-025](../ARCHITECTURE.md#arch-025), [ARCH-027](../ARCHITECTURE.md#arch-027), [ARCH-028](../ARCHITECTURE.md#arch-028)
- **Touches:** apps/web/src/app/app-shell.tsx, apps/web/src/app/home-page.tsx, apps/web/e2e/home.spec.ts
- **Thread:** None
- **Issue:** [#49](https://github.com/Mohamed-A-Zaki/geo-assets-app/issues/49)

## What
Replace the hardcoded shell with the approved frame, translated navigation, language switch, and theme control.

**Out of scope:** Sign-in, the user/account menu, and any feature navigation entries ([FEAT-001](../features/FEAT-001-authentication-and-roles.md) and later features add them); asset, category, map, and dashboard content.

## Why
The current shell uses a 64px header, hardcoded Arabic strings, a single Home link, and no language or theme controls. [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md) and [DS-020](../design-system/README.md#ds-020) require a bilingual RTL/LTR shell, [DS-021](../design-system/README.md#ds-021) requires an OS theme with a user override, and [DS-014](../design-system/README.md#ds-014) and [DS-015](../design-system/README.md#ds-015) set a 56px header and 240px navbar. [ARCH-027](../ARCHITECTURE.md#arch-027) and [ARCH-028](../ARCHITECTURE.md#arch-028) keep the shell in `app/` and let features add their own routes and navigation.

## How
1. Rewrite `apps/web/src/app/app-shell.tsx` with `header={{ height: tokens.layout.headerHeight }}` (56) and `navbar={{ width: tokens.layout.navbarWidth }}` (240), importing the layout tokens from `@geo/design-system`.
2. Translate every shell string with `useTranslation()`: `app.name`, `nav.home`, `nav.mainLabel`, `nav.skipToContent`, `language.label`, `language.arabic`, `language.english`, `theme.label`, `theme.light`, `theme.dark`, and `theme.system`. Use only those keys from [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md).
3. Header: keep the mobile Burger (44×44, translated accessible name), show the app name, and place the controls at the inline end. Language control: a Mantine `Menu` opened by a 44×44 `ActionIcon` with `IconLanguage` and `aria-label={t('language.label')}`; items are 44px high and call `i18n.changeLanguage('ar' | 'en')`. Theme control: a 44×44 `ActionIcon` with `IconSun`/`IconMoon` and a Menu offering light, dark, and system via `useMantineColorScheme().setColorScheme`.
4. Navbar: `aria-label={t('nav.mainLabel')}`; render only the Home `NavLink`, with `active`/`aria-current="page"` on `/` and `closeSidebar` on click. Do not render Assets, Categories, Map, Dashboard, Accounts, or a user menu yet.
5. Skip link: `href="#main-content"` with `nav.skipToContent`, visible on focus, using the semantic utilities (`bg-surface`, `text-fg`, `border-border`) and the focus ring.
6. Main: `id="main-content"`, `tabIndex={-1}`, `bg-canvas`, content padding from the layout tokens. Close the mobile navbar on route change.
7. Rewrite `apps/web/src/app/home-page.tsx` with `t('app.name')` and `t('app.tagline')` instead of hardcoded Arabic.
8. Replace `apps/web/e2e/home.spec.ts` with tests for the Arabic RTL default, the English switch (`html[lang="en"]`, `dir="ltr"`), the theme toggle and persistence after reload, the Home-only navigation, and the mobile Burger opening the navbar. Keep the heading and navigation assertions accessible-name based.
9. Run `npm run typecheck`, `npm run lint`, `npm test -w @geo/web`, and `npm run test:e2e -w @geo/web`.

## Acceptance criteria
- **Given** the app on first load, **Then** the header is 56px, the navbar is 240px on desktop, the document is `lang="ar" dir="rtl"`, and the heading and nav use the Arabic resources.
- **Given** the language menu, **When** English is chosen, **Then** the document becomes `lang="en" dir="ltr"` without a reload, the nav label and Home link switch to English, and Mantine follows LTR.
- **Given** the theme menu, **When** Dark is chosen, **Then** the computed scheme is dark and the choice survives a reload; choosing System returns to the OS preference.
- **Given** the navbar, **Then** it contains Home only and marks it `aria-current="page"` on `/`; no account or feature links are present.
- **Given** keyboard focus, **When** Tab reaches the skip link, **Then** it becomes visible and moves focus to `#main-content`.
- **Given** a mobile viewport, **When** the Burger is activated, **Then** the navbar opens and the Burger has a translated accessible name; choosing Home closes it.
- **Given** the Playwright suite, **When** it runs, **Then** the RTL, language, theme, navigation, and mobile tests pass.

## Blockers
- [TASK-002](TASK-002-add-i18n-and-rtl-foundation.md), [TASK-006](TASK-006-add-fonts-base-styles-and-tailwind-aliases.md), and [TASK-007](TASK-007-wire-language-direction-and-theme-persistence.md) must be Done.

## Open questions
- None.

## Planning decisions
**Q1:** Which navigation should the foundation shell show?

| # | Option | Recommended | Your choice |
|---|---|---|---|
| A | Frame and header controls only; each feature adds its nav entry | ✅ | ✅ |
| B | All five feature links now, enabled later | | |
| C | Home plus a disabled preview menu | | |
| D | Not decided yet | | |

**Outcome:** Approved: option A chosen. No user/account menu until [FEAT-001](../features/FEAT-001-authentication-and-roles.md).

## Spec changes
None.
