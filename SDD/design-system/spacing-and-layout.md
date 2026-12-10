# Spacing and Layout

All values live in `tokens.md`. This file explains how to use them; it does not define values.

## Spacing scale

Spacing follows a 4px base unit and a compact ramp. Use the smallest step that separates related items and the next step for groups.

| Token | Typical use |
|---|---|
| `space.1` | Label to control, icon to text, badge inner gap. |
| `space.2` | Inline groups, chips, table cell gaps. |
| `space.3` | Default control padding, table cell padding, form field gap. |
| `space.4` | Card padding, page padding on mobile, grid gutter. |
| `space.5` | Large button padding. |
| `space.6` | Section gap, page padding on desktop, modal padding. |
| `space.8` | Space between major page sections. |
| `space.12` | Empty-state padding and large vertical breaks. |

## Density

The interface is compact.

- Default controls use `control.height.md`; dense tables and filters may use `control.height.sm`.
- Table rows use `table.rowHeight` and `table.cellPaddingY`.
- Navigation items use `nav.itemHeight`.
- On small screens, interactive controls expand to at least `control.touchTarget` in both dimensions; compact density never overrides the mobile touch minimum.

## Grid and breakpoints

- Mobile-first, 12-column grid.
- Gutter: `space.4`.
- Breakpoints: `breakpoint.xs`, `breakpoint.sm`, `breakpoint.md`, `breakpoint.lg`, `breakpoint.xl`.
- Content uses the full width up to `container.max`; forms use `container.form`; reading blocks use `container.narrow`.
- Page padding: `layout.contentPaddingX.mobile` on small screens and `layout.contentPaddingX.desktop` above `breakpoint.md`.

## App shell

- Sidebar width: `layout.navbarWidth`.
- Header height: `layout.headerHeight`.
- Content max width: `container.max`.
- Content padding: `layout.contentPaddingX` and `layout.contentPaddingY`.
- The sidebar collapses to a drawer below `breakpoint.md`; the header keeps the menu button, language switch, theme toggle, and user menu.

## Page patterns

| Pattern | Structure |
|---|---|
| Sign-in | Centered card on `color.bg.page`, max width `container.form`. |
| List (assets, categories, users) | Page title and primary action, filter bar, table, pagination. |
| Asset detail and edit | Header with number and status, form sections, sticky save/cancel bar. |
| Map | Full-height map area with a collapsible filter panel and an asset list fallback. |
| Dashboard | Stat grid at the top, then status and category breakdowns. |

## Do and don't

- **Do** align content to the same left or right start edge in both directions using logical properties.
- **Do** keep one primary action per page header.
- **Do** use `space.6` between sections and `space.3` between form fields.
- **Don't** mix arbitrary margins; use the scale.
- **Don't** create a second content container inside a card.
- **Don't** reduce touch targets below `control.touchTarget` on mobile.
