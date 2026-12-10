# GeoAssets design system

The design system is deliberately thin: **Mantine v9 components + Tailwind CSS v4 layout utilities, integrated with `tailwind-preset-mantine` exactly as its documentation describes.** The Mantine theme is the single source of design values; the preset's all-in-one stylesheet aliases Tailwind utilities to Mantine's runtime variables, and `MantineProvider` applies the theme. The look is **modern minimalistic with one blue accent**, and the UI font is **Tajawal** (self-hosted with `@fontsource/tajawal`).

This folder is documentation only (Markdown). Code lives in `packages/design-system/` (a thin Mantine theme + one global stylesheet) and the web app, as [ARCH-022](../ARCHITECTURE.md#arch-022) says.

## Inputs

- **Brief:** modern, minimalistic, blue (provided by the user).
- **TDRs:** [TDR-021](../tdrs/TDR-021-design-system-integration.md) (supersedes [TDR-003](../tdrs/TDR-003-ui-and-styling.md)), [TDR-002](../tdrs/TDR-002-frontend-framework-and-build.md).
- **PRDs:** [PRD-001](../prds/PRD-001-user-roles-and-access-scope.md), [PRD-002](../prds/PRD-002-tenant-data-isolation.md), [PRD-004](../prds/PRD-004-atomic-organization-registration.md), [PRD-006](../prds/PRD-006-organization-profile-fields.md), [PRD-014](../prds/PRD-014-organization-profile-editing-in-feat-002.md).
- **Fonts:** Tajawal, self-hosted via Fontsource ([DS-044](#ds-044)).
- **Not decided yet:** none for this folder.

## Design principles

1. **Mantine-native** — use Mantine components directly; do not rebuild what the library provides ([DS-043](#ds-043)).
2. **Minimal by default** — Mantine defaults are the baseline; override only what the product needs ([DS-042](#ds-042)).
3. **One accent: blue** — a single blue primary over quiet neutrals; status colors carry meaning only ([DS-041](#ds-041)).
4. **Tailwind for layout** — Mantine for components and behavior, Tailwind for layout, spacing, and responsive utilities ([DS-040](#ds-040)).
5. **Arabic-first, RTL-first, accessible** — WCAG 2.2 AA and logical properties from the start ([DS-045](#ds-045)).
6. **One documented integration** — follow `tailwind-preset-mantine` and Fontsource documentation exactly ([TDR-021](../tdrs/TDR-021-design-system-integration.md)).

## How to use

1. Read [tokens.md](tokens.md): the Mantine theme values and the only custom overrides.
2. Build screens from **Mantine components** (`@mantine/core`); see [components.md](components.md).
3. Use [colors.md](colors.md), [typography.md](typography.md), [spacing-and-layout.md](spacing-and-layout.md), [shape-and-elevation.md](shape-and-elevation.md), [motion.md](motion.md), and [iconography.md](iconography.md) for usage rules.
4. Follow [accessibility.md](accessibility.md) and [rtl-and-i18n.md](rtl-and-i18n.md).
5. Wire the theme and stylesheet with [framework-mapping.md](framework-mapping.md); do not duplicate values.
6. For a quick reference, use the [usage guide](usage-guide.md).

## Files

| File | Purpose | Conditional? |
|---|---|---|
| [README.md](README.md) | This file: inputs, principles, index, decision log, pending | — |
| [usage-guide.md](usage-guide.md) | One-page usage reference | — |
| [tokens.md](tokens.md) | The Mantine theme values and overrides (single value source) | — |
| [colors.md](colors.md) | Blue primary, Mantine neutrals/status, contrast notes | — |
| [typography.md](typography.md) | Tajawal via Fontsource, Mantine type scale, mono | — |
| [spacing-and-layout.md](spacing-and-layout.md) | Mantine spacing, breakpoints, containers, page patterns | — |
| [shape-and-elevation.md](shape-and-elevation.md) | Mantine radius, borders, shadows, z-index | — |
| [motion.md](motion.md) | Mantine transitions, durations, reduced motion | Included (interactions use motion) |
| [iconography.md](iconography.md) | Tabler Icons: sizes, stroke, color, mirroring | Included (icons are used) |
| [components.md](components.md) | Mantine components used directly; no wrappers | — |
| [accessibility.md](accessibility.md) | WCAG 2.2 AA, focus, targets, keyboard | — |
| [rtl-and-i18n.md](rtl-and-i18n.md) | RTL setup, logical properties, LTR isolation | Included (Arabic-only MVP) |
| [framework-mapping.md](framework-mapping.md) | Mantine theme + `tailwind-preset-mantine` setup, per its docs | — |

Skipped: none.

## What was removed

The previous design system (a bespoke `--geo-*` token pipeline with primitive/semantic/component tiers, custom Meridian palettes, and wrapper components) is **superseded** by [DS-040](#ds-040)–[DS-045](#ds-045). Those decisions are kept in the log below for history only; do not build on them.

## Decision log

| ID | Decision (one line) | Source | Status | Options offered (⭐ recommended, ✅ chosen) | Related | Date |
|---|---|---|---|---|---|---|
| <a id="ds-001"></a>DS-001 | Signature palette (Deep Teal, Signal Blue, Amber) is fixed | Stated | Superseded by [DS-041](#ds-041) | Provided by the project specification (Meridian brief); no options were offered | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-002"></a>DS-002 | Neutral palette (Ink, Slate, Border, Cloud, Surface) is fixed | Stated | Superseded by [DS-041](#ds-041) | Provided by the project specification; no options were offered | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-003"></a>DS-003 | Status palette (Success, Warning, Danger, Info) is fixed | Stated | Superseded by [DS-041](#ds-041) | Provided by the project specification; no options were offered | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-004"></a>DS-004 | Map palette (Water, Land, Boundary, Asset, Selected, Cluster) is fixed | Stated | Superseded by [DS-041](#ds-041) | Provided by the project specification; no options were offered | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-005"></a>DS-005 | Data-viz palette and series order are fixed | Stated | Superseded by [DS-041](#ds-041) | Provided by the project specification; no options were offered | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-006"></a>DS-006 | Generated 50…900 scales for every color; base color at step 600; generated steps tagged | Default | Superseded by [DS-041](#ds-041) | Assumed default (Mantine needs 10 shades); no longer needed | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-007"></a>DS-007 | Interactive borders use a stronger neutral than the decorative Border token | Default | Superseded by [DS-045](#ds-045) | Assumed default from WCAG UI contrast; kept as an accessibility rule | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-008"></a>DS-008 | Semantic color roles and light mappings | Derived | Superseded by [DS-041](#ds-041) | Derived from the previous brief; replaced by Mantine theme roles | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-009"></a>DS-009 | Dark semantic mappings with generated dark surfaces; dark values ready, light is default | Derived | Superseded by [DS-041](#ds-041) | Derived from the previous brief; replaced by Mantine color schemes | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-010"></a>DS-010 | Color usage rules | Stated | Superseded by [DS-041](#ds-041) | Provided by the previous brief; replaced by Mantine palette rules | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-011"></a>DS-011 | UI typeface is Tajawal; technical values use a system monospace stack | Open | Approved | A ⭐ IBM Plex Sans Arabic + IBM Plex Mono; B IBM Plex Sans Arabic + system mono; C Not decided yet; ✅ user typed: Tajawal (UI), system mono default | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-012"></a>DS-012 | Type scale, weights, and line heights follow the brief's suggested set | Derived | Superseded by [DS-042](#ds-042) | Derived from the previous brief; replaced by Mantine's default type scale | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-013"></a>DS-013 | Arabic typography rules: no letter-spacing, generous line-height, ar-EG, mono isolation | Derived | Approved | Derived from the RTL/typography brief; no options were offered | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-014"></a>DS-014 | Spacing scale built on the base spacing unit | Stated | Superseded by [DS-042](#ds-042) | Provided by the previous brief; replaced by Mantine spacing | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-015"></a>DS-015 | Radius scale sm/md/lg/xl/full | Stated | Superseded by [DS-042](#ds-042) | Provided by the previous brief; replaced by Mantine radius | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-016"></a>DS-016 | Elevation scale shadow.0…3, Ink-derived, with dark variants | Stated | Superseded by [DS-042](#ds-042) | Provided by the previous brief; replaced by Mantine shadows | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-017"></a>DS-017 | Breakpoints, containers, and multi-column grid use Mantine-aligned values | Derived | Superseded by [DS-042](#ds-042) | Derived; now simply Mantine's defaults | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-018"></a>DS-018 | Density: comfortable forms/dialogs, compact tables/map panels | Default | Superseded by [DS-042](#ds-042) | Replaced by Mantine component sizes | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-019"></a>DS-019 | Motion durations and easing follow the brief; reduced motion is honored | Stated | Superseded by [DS-042](#ds-042) | Replaced by Mantine transitions + Tailwind durations | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-020"></a>DS-020 | Icon set is Tabler Icons (`@tabler/icons-react`) | Open | Approved | A ⭐✅ Tabler Icons; B Lucide; C Not decided yet | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-021"></a>DS-021 | Icon sizes/stroke/color and RTL mirroring rules | Derived | Approved | Derived from the icon brief; no options were offered | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-022"></a>DS-022 | WCAG 2.2 AA baseline, focus, target sizes, keyboard | Derived | Approved | Derived from the brief's accessibility target; no options were offered | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-023"></a>DS-023 | Contrast results and mandated compliant shades for success/warning/border | Derived | Superseded by [DS-041](#ds-041) | Replaced by Mantine palettes with contrast checked at implementation | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-024"></a>DS-024 | Focus style: ring plus offset gap | Default | Superseded by [DS-042](#ds-042) | Replaced by Mantine's default focus ring | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-025"></a>DS-025 | RTL-first: html lang/dir, Mantine DirectionProvider, logical properties | Derived | Approved | Derived from the RTL brief; no options were offered | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-026"></a>DS-026 | Arabic locale ar-EG; LTR isolation for emails, URLs, IDs, coordinates | Derived | Approved | Derived from the RTL brief; no options were offered | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-027"></a>DS-027 | Icon mirroring list: mirror directional icons, never the map/logos/media | Derived | Approved | Derived from the RTL brief; no options were offered | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-028"></a>DS-028 | Token architecture: three tiers, dot names, `--geo-` prefix, Generated tagging | Derived | Superseded by [DS-040](#ds-040) | Replaced by the Mantine theme as the single value source | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-029"></a>DS-029 | Component inventory: 14 priority components plus 5 foundational | Derived | Superseded by [DS-043](#ds-043) | Replaced by using Mantine components directly | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-030"></a>DS-030 | Button and IconButton specifications | Derived | Superseded by [DS-043](#ds-043) | Mantine `Button`/`ActionIcon` used directly | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-031"></a>DS-031 | Input, TextInput, PasswordInput, Select, Checkbox, Switch specifications | Derived | Superseded by [DS-043](#ds-043) | Mantine inputs used directly | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-032"></a>DS-032 | Table, Card/Panel, Badge/StatusPill specifications | Derived | Superseded by [DS-043](#ds-043) | Mantine `Table`, `Card`, `Badge` used directly | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-033"></a>DS-033 | Toast, Alert, Empty/Loading specifications | Derived | Superseded by [DS-043](#ds-043) | Mantine Notifications/`Alert`/`Loader` used directly | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-034"></a>DS-034 | Modal, Tabs, AppShell/Sidebar, Pagination specifications | Derived | Superseded by [DS-043](#ds-043) | Mantine components used directly | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-035"></a>DS-035 | Map Control Cluster and Asset Marker specifications | Derived | Superseded by [DS-043](#ds-043) | Map UI is decided with [TDR-006](../tdrs/TDR-006-maps.md) in its own feature | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-036"></a>DS-036 | Mantine v9 theme mapping (colors, primary, fonts, spacing, radius, shadows, breakpoints, components, other) | Derived | Superseded by [DS-040](#ds-040) | Replaced by a thin `createTheme` using Mantine defaults | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-037"></a>DS-037 | Tailwind v4 bridge via tailwind-preset-mantine v4 and `@theme` bound to `--geo-*` | Derived | Superseded by [DS-040](#ds-040) | Replaced by the preset's documented integration | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-038"></a>DS-038 | Dark mode exposure: light default, dark tokens ready, no user toggle in the MVP | Open | Approved | A ⭐✅ Light default; dark ready; B Light/dark toggle now; C Not decided yet | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-039"></a>DS-039 | Governance: new decisions, no raw values, supersede history | Default | Approved | Assumed default, confirmed by the user in the summary | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-040"></a>DS-040 | Design system is a thin Mantine theme + Tailwind via `tailwind-preset-mantine` exactly as documented; no custom `--geo-*` token layer | Stated | Approved | Provided by the user ("Tailwind + Mantine + tailwind-preset-mantine"); no options were offered | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-041"></a>DS-041 | Modern minimalistic look with one blue accent: Mantine `blue` primary, Mantine `gray` neutrals, built-in status palettes | Stated | Approved | Provided by the user (modern minimalistic, blue); no options were offered | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-042"></a>DS-042 | Foundation values use Mantine defaults; the only overrides are `primaryColor: blue` ([DS-041](#ds-041)), `primaryShade: { light: 8, dark: 6 }`, `fontFamily: 'Tajawal', sans-serif`, and `defaultRadius: md` | Stated | Approved | Provided by the user ("keep it simple, follow the docs"); no options were offered | [TDR-021](../tdrs/TDR-021-design-system-integration.md), [DS-011](#ds-011) | 2026-12-10 |
| <a id="ds-043"></a>DS-043 | No custom base-component wrappers; screens use `@mantine/core` directly with theme-level customization only | Stated | Approved | Provided by the user ("components already exist in Mantine"); no options were offered | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |
| <a id="ds-044"></a>DS-044 | Tajawal stays the UI font (400/500/700), self-hosted with `@fontsource/tajawal` per Fontsource docs; font loading is part of the design-system task | Stated | Approved | Provided by the user ("fonts stay as they are"); no options were offered | [TDR-021](../tdrs/TDR-021-design-system-integration.md), [DS-011](#ds-011) | 2026-12-10 |
| <a id="ds-045"></a>DS-045 | RTL-first and the WCAG 2.2 AA baseline are unchanged | Derived | Approved | Derived from [DS-013](#ds-013), [DS-020](#ds-020), [DS-021](#ds-021), [DS-022](#ds-022), [DS-025](#ds-025), [DS-026](#ds-026), [DS-027](#ds-027); no options were offered | [TDR-021](../tdrs/TDR-021-design-system-integration.md) | 2026-12-10 |

## Not approved (pending)

None. All DS decisions for this step are Approved.

### Deferred (recorded, not part of the MVP)

- Dark basemap tiles (dark mode is ready but not exposed; map theming belongs to [FEAT-005](../features/FEAT-005-geospatial-map.md)/[TDR-006](../tdrs/TDR-006-maps.md)).
- A user-facing light/dark toggle ([DS-038](#ds-038) keeps light default).
- Map and data-visualization palettes: use Mantine's palette until their feature decides (see [DS-041](#ds-041)).
- A brand logo/mark asset (none provided; text wordmark for now).

## Governance

- Values live in the Mantine theme (`createTheme`) and Mantine defaults; Tailwind derives its aliases from the theme through `tailwind-preset-mantine`.
- Add or change a design value through a new DS decision (next number); never renumber or reuse IDs.
- Do not edit an approved decision; record a new one and mark the old `Superseded by DS-0XX`, then update affected files and re-run the checker.
- Do not add wrapper components or a parallel token layer; use Mantine components and the theme.
