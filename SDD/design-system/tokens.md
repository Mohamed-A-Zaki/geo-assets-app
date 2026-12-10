# Design Tokens

This file is the single source of truth for every design value. Other files refer to tokens by name and never repeat a raw value.

## Naming convention

- Three tiers: **primitive** (raw values), **semantic** (purpose in the UI), and **component** (a specific component's use).
- Token names are lowercase and dot-separated: `color.primary.800`, `color.text.primary`, `button.height.md`.
- CSS variable form replaces dots with hyphens and adds the `--geo-` prefix: `--geo-color-primary-800`, `--geo-color-text-primary`, `--geo-button-height-md`.
- Components use semantic or component tokens, never primitives directly.
- Never hard-code a value in application code.

## Primitive tokens

### Color scales

| Step | Primary (blue) | Secondary (teal) | Neutral (cool gray) |
|---|---|---|---|
| 50 | #EFF6FF | #F0FDFA | #F8FAFC |
| 100 | #DBEAFE | #CCFBF1 | #F1F5F9 |
| 200 | #BFDBFE | #99F6E4 | #E2E8F0 |
| 300 | #93C5FD | #5EEAD4 | #CBD5E1 |
| 400 | #60A5FA | #2DD4BF | #94A3B8 |
| 500 | #3B82F6 | #14B8A6 | #64748B |
| 600 | #2563EB | #0D9488 | #475569 |
| 700 | #1D4ED8 | #0F766E | #334155 |
| 800 | #1E40AF | #115E59 | #1E293B |
| 900 | #1E3A8A | #134E4A | #0F172A |
| 950 | #172554 | #042F2E | #020617 |

| Step | Success (green) | Warning (amber) | Danger (red) | Info (sky) |
|---|---|---|---|---|
| 50 | #F0FDF4 | #FFFBEB | #FEF2F2 | #F0F9FF |
| 100 | #DCFCE7 | #FEF3C7 | #FEE2E2 | #E0F2FE |
| 200 | #BBF7D0 | #FDE68A | #FECACA | #BAE6FD |
| 300 | #86EFAC | #FCD34D | #FCA5A5 | #7DD3FC |
| 400 | #4ADE80 | #FBBF24 | #F87171 | #38BDF8 |
| 500 | #22C55E | #F59E0B | #EF4444 | #0EA5E9 |
| 600 | #16A34A | #D97706 | #DC2626 | #0284C7 |
| 700 | #15803D | #B45309 | #B91C1C | #0369A1 |
| 800 | #166534 | #92400E | #991B1B | #075985 |
| 900 | #14532D | #78350F | #7F1D1D | #0C4A6E |
| 950 | #052E16 | #451A03 | #450A0A | #082F49 |

The 950 steps are available as CSS variables and Tailwind values but are not part of the 10-step Mantine tuple; Mantine uses steps 50–900.

### Typography primitives

| Token | Value |
|---|---|
| `font.family.arabic` | `"Tajawal", "Noto Sans Arabic", "Segoe UI", system-ui, sans-serif` |
| `font.family.latin` | `"Roboto", "Segoe UI", system-ui, sans-serif` |
| `font.family.mono` | `"Roboto Mono", "SFMono-Regular", Consolas, monospace` |
| `font.size.xs` | 12px |
| `font.size.sm` | 14px |
| `font.size.md` | 16px |
| `font.size.lg` | 19px |
| `font.size.xl` | 23px |
| `font.size.2xl` | 28px |
| `font.size.3xl` | 33px |
| `font.size.4xl` | 40px |
| `font.size.5xl` | 48px |
| `font.weight.regular` | 400 |
| `font.weight.medium` | 500 |
| `font.weight.bold` | 700 |
| `font.lineHeight.tight` | 1.2 |
| `font.lineHeight.snug` | 1.35 |
| `font.lineHeight.normal` | 1.5 |
| `font.lineHeight.relaxed` | 1.65 |
| `font.lineHeight.loose` | 1.8 |

### Spacing primitives

| Token | Value | Token | Value |
|---|---|---|---|
| `space.0` | 0 | `space.8` | 32px |
| `space.1` | 4px | `space.9` | 36px |
| `space.2` | 8px | `space.10` | 40px |
| `space.3` | 12px | `space.11` | 44px |
| `space.4` | 16px | `space.12` | 48px |
| `space.5` | 20px | `space.14` | 56px |
| `space.6` | 24px | `space.16` | 64px |
| `space.7` | 28px | `space.20` | 80px |
| | | `space.24` | 96px |

### Radius, border, shadow, motion, depth

| Token | Value |
|---|---|
| `radius.none` | 0 |
| `radius.xs` | 2px |
| `radius.sm` | 4px |
| `radius.md` | 6px |
| `radius.lg` | 8px |
| `radius.xl` | 12px |
| `radius.full` | 9999px |
| `border.width.thin` | 1px |
| `border.width.thick` | 2px |
| `shadow.0` | none |
| `shadow.1` | `0 1px 2px rgb(2 6 23 / 0.05)` |
| `shadow.2` | `0 2px 4px rgb(2 6 23 / 0.07)` |
| `shadow.3` | `0 4px 8px rgb(2 6 23 / 0.09)` |
| `shadow.4` | `0 8px 16px rgb(2 6 23 / 0.12)` |
| `motion.duration.instant` | 0ms |
| `motion.duration.fast` | 100ms |
| `motion.duration.normal` | 150ms |
| `motion.duration.slow` | 200ms |
| `motion.duration.slower` | 250ms |
| `motion.easing.standard` | `cubic-bezier(0.2, 0, 0, 1)` |
| `motion.easing.decelerate` | `cubic-bezier(0, 0, 0, 1)` |
| `motion.easing.accelerate` | `cubic-bezier(0.3, 0, 1, 1)` |
| `zIndex.base` | 0 |
| `zIndex.sticky` | 100 |
| `zIndex.dropdown` | 200 |
| `zIndex.overlay` | 300 |
| `zIndex.modal` | 400 |
| `zIndex.toast` | 500 |
| `zIndex.tooltip` | 600 |

### Layout and sizing primitives

| Token | Value |
|---|---|
| `breakpoint.xs` | 36em |
| `breakpoint.sm` | 48em |
| `breakpoint.md` | 62em |
| `breakpoint.lg` | 75em |
| `breakpoint.xl` | 88em |
| `container.max` | 1600px |
| `container.narrow` | 720px |
| `container.form` | 560px |
| `layout.navbarWidth` | 240px |
| `layout.headerHeight` | 56px |
| `layout.contentPaddingX.mobile` | 16px |
| `layout.contentPaddingX.desktop` | 24px |
| `layout.contentPaddingY` | 24px |
| `control.height.xs` | 24px |
| `control.height.sm` | 28px |
| `control.height.md` | 32px |
| `control.height.lg` | 36px |
| `control.height.xl` | 40px |
| `control.touchTarget` | 44px |
| `icon.size.sm` | 16px |
| `icon.size.md` | 20px |
| `icon.size.lg` | 24px |

## Semantic tokens

Semantic tokens describe purpose. The light and dark columns are the values for each color scheme.

| Token | Light | Dark |
|---|---|---|
| `color.bg.page` | neutral.50 | neutral.950 |
| `color.bg.surface` | white | neutral.900 |
| `color.bg.surfaceMuted` | neutral.100 | neutral.800 |
| `color.bg.overlay` | `rgb(2 6 23 / 0.5)` | `rgb(0 0 0 / 0.6)` |
| `color.text.primary` | neutral.900 | neutral.50 |
| `color.text.secondary` | neutral.700 | neutral.300 |
| `color.text.muted` | neutral.600 | neutral.400 |
| `color.text.subtle` | neutral.500 | neutral.500 |
| `color.text.inverse` | white | neutral.950 |
| `color.text.link` | primary.700 | primary.400 |
| `color.border.default` | neutral.300 | neutral.700 |
| `color.border.strong` | neutral.400 | neutral.600 |
| `color.border.focus` | primary.600 | primary.400 |
| `color.action.primary.bg` | primary.800 | primary.600 |
| `color.action.primary.bgHover` | primary.900 | primary.700 |
| `color.action.primary.bgActive` | primary.950 | primary.800 |
| `color.action.primary.text` | white | white |
| `color.action.secondary.bg` | secondary.700 | secondary.700 |
| `color.action.secondary.bgHover` | secondary.800 | secondary.800 |
| `color.action.secondary.text` | white | white |
| `color.action.ghost.bgHover` | neutral.100 | neutral.800 |
| `color.action.danger.bg` | danger.700 | danger.600 |
| `color.action.danger.bgHover` | danger.800 | danger.700 |
| `color.action.danger.text` | white | white |
| `color.disabled.bg` | neutral.200 | neutral.800 |
| `color.disabled.text` | neutral.600 | neutral.500 |
| `color.selection.bg` | primary.100 | primary.900 |
| `color.status.success.fg` | success.700 | success.400 |
| `color.status.success.bg` | success.50 | success.950 |
| `color.status.success.border` | success.200 | success.800 |
| `color.status.warning.fg` | warning.700 | warning.400 |
| `color.status.warning.bg` | warning.50 | warning.950 |
| `color.status.warning.border` | warning.200 | warning.800 |
| `color.status.danger.fg` | danger.700 | danger.400 |
| `color.status.danger.bg` | danger.50 | danger.950 |
| `color.status.danger.border` | danger.200 | danger.800 |
| `color.status.info.fg` | info.700 | info.400 |
| `color.status.info.bg` | info.50 | info.950 |
| `color.status.info.border` | info.200 | info.800 |

## Component tokens

| Token | Value | Used by |
|---|---|---|
| `button.height.sm` | control.height.sm | Small buttons, table actions |
| `button.height.md` | control.height.md | Default buttons |
| `button.height.lg` | control.height.lg | Primary page actions |
| `button.paddingX.sm` | space.3 | Small buttons |
| `button.paddingX.md` | space.4 | Default buttons |
| `button.paddingX.lg` | space.5 | Large buttons |
| `button.radius` | radius.sm | All buttons |
| `button.gap` | space.2 | Icon plus label |
| `input.height.sm` | control.height.sm | Inline and table filters |
| `input.height.md` | control.height.md | Default inputs |
| `input.height.lg` | control.height.lg | Prominent forms |
| `input.paddingX` | space.3 | All inputs |
| `input.radius` | radius.sm | All inputs |
| `field.labelGap` | space.1 | Label to control |
| `field.errorGap` | space.1 | Control to error text |
| `table.rowHeight` | control.height.md | Compact table rows |
| `table.headerHeight` | control.height.md | Table header |
| `table.cellPaddingX` | space.3 | Table cells |
| `table.cellPaddingY` | space.1 | Table cells |
| `card.padding` | space.4 | Cards and stat cards |
| `card.radius` | radius.lg | Cards |
| `card.shadow` | shadow.1 | Cards |
| `modal.width.sm` | 400px | Confirmations |
| `modal.width.md` | 560px | Small forms |
| `modal.width.lg` | 720px | Asset and account forms |
| `modal.radius` | radius.lg | Modals |
| `modal.padding` | space.6 | Modal body |
| `toast.width` | 360px | Notifications |
| `toast.radius` | radius.md | Notifications |
| `toast.padding` | space.3 | Notifications |
| `badge.height.sm` | 20px | Inline badges |
| `badge.height.md` | 24px | Status chips |
| `badge.paddingX` | space.2 | Badges |
| `badge.radius` | radius.full | Badges |
| `pagination.itemSize` | control.height.md | Pagination buttons |
| `pagination.radius` | radius.sm | Pagination buttons |
| `nav.itemHeight` | control.height.md | Sidebar links |
| `nav.itemPaddingX` | space.3 | Sidebar links |
| `nav.radius` | radius.sm | Sidebar links |
| `map.marker.size` | 24px | Map markers |
| `map.marker.selectedSize` | 32px | Selected marker |
| `map.popup.maxWidth` | 280px | Asset popup |
| `map.popup.radius` | radius.md | Asset popup |
| `appShell.navbarWidth` | layout.navbarWidth | App shell |
| `appShell.headerHeight` | layout.headerHeight | App shell |
| `appShell.contentMaxWidth` | container.max | App shell |
| `appShell.contentPaddingX` | layout.contentPaddingX.desktop | App shell |
| `appShell.contentPaddingY` | layout.contentPaddingY | App shell |
| `emptyState.padding` | space.12 | Empty states |
| `emptyState.iconSize` | 48px | Empty states |
| `skeleton.radius` | radius.sm | Loading skeletons |
| `dropzone.minHeight` | 160px | Image upload |
| `dropzone.radius` | radius.lg | Image upload |
| `statCard.padding` | space.4 | Dashboard |
| `statCard.valueSize` | font.size.3xl | Dashboard |

## How to add a token

1. Add the value at the correct tier; prefer an existing primitive over a new one.
2. Name it by purpose at the semantic tier, not by appearance.
3. Record the decision in `README.md` with the next `DS-0XX` number.
4. Map it in `framework-mapping.md` and update the code package.
