# Accessibility

Target: **WCAG 2.2 AA** (from the project specification and [TDR-003](../tdrs/TDR-003-ui-and-styling.md)). All values are tokens in [tokens.md](tokens.md).

## Contrast results

Ratios are computed with the WCAG 2.x relative-luminance formula from the palette in [tokens.md](tokens.md). Generated shades are re-checked when the theme is built.

| Foreground | Background | Ratio | Result |
|---|---|---:|---|
| `text.primary` | `background.surface` | 16.89:1 | Pass |
| `text.primary` | `background.canvas` | 15.99:1 | Pass |
| `text.secondary` | `background.surface` | 8.13:1 | Pass |
| `text.muted` | `background.surface` | 5.52:1 | Pass |
| `text.muted` | `background.canvas` | 5.23:1 | Pass |
| `action.primary.foreground` | `action.primary.background` | 5.01:1 | Pass |
| `action.primary.foreground` | `action.primary.hover` | 6.58:1 | Pass |
| `text.link` | `background.surface` | 4.86:1 | Pass |
| `text.link` | `background.canvas` | 4.60:1 | Pass |
| `action.danger.foreground` | `action.danger.background` | 5.04:1 | Pass |
| `status.success.foreground` | `background.surface` | 5.33:1 | Pass |
| `status.success.foreground` | `status.success.background` | 5.02:1 | Pass |
| `status.warning.foreground` | `background.surface` | 6.10:1 | Pass |
| `status.warning.foreground` | `status.warning.background` | 5.50:1 | Pass |
| `text.primary` (Ink) | `color.status.warning` (filled) | 5.05:1 | Pass |
| `status.danger.foreground` | `background.surface` | 5.04:1 | Pass |
| `status.danger.foreground` | `status.danger.background` | 4.68:1 | Pass |
| `status.info.foreground` | `background.surface` | 4.86:1 | Pass |
| `status.info.foreground` | `status.info.background` | 4.56:1 | Pass |
| `status.neutral.foreground` | `status.neutral.background` | 7.22:1 | Pass |
| `text.on-selected` | `background.selected` | 15.75:1 | Pass |
| `border.strong` | `background.surface` | 3.52:1 | Pass (UI) |
| `border.focus` | `background.surface` | 4.86:1 | Pass (UI) |
| `text.primary` (Ink) | `color.signature.amber` | 8.34:1 | Pass (background use only) |

### Dark mode

| Foreground | Background | Ratio | Result |
|---|---|---:|---|
| `text.primary` | `background.surface` | 12.03:1 | Pass |
| `text.primary` | `background.canvas` | 15.99:1 | Pass |
| `text.primary` | `background.elevated` | 10.07:1 | Pass |
| `text.secondary` | `background.surface` | 6.19:1 | Pass |
| `text.secondary` | `background.elevated` | 5.18:1 | Pass |
| `text.link` | `background.surface` | 7.44:1 | Pass |
| `text.link` | `background.elevated` | 6.22:1 | Pass |
| `focus.ring` | `background.surface` | 7.44:1 | Pass (UI) |
| `border.strong` | `background.surface` | 5.26:1 | Pass (UI) |
| `status.success.foreground` | `status.success.background` | 8.39:1 | Pass |
| `status.warning.foreground` | `status.warning.background` | 7.62:1 | Pass |
| `status.danger.foreground` | `status.danger.background` | 9.57:1 | Pass |
| `status.info.foreground` | `status.info.background` | 9.41:1 | Pass |
| `status.neutral.foreground` | `status.neutral.background` | 10.07:1 | Pass |

### Forbidden pairs (fail)

- White text on `color.signature.amber` or `color.status.warning` — 2.02:1 / 3.34:1.
- Amber as small text on a light surface — 2.02:1.
- `color.status.success` as small text on a light surface — 3.97:1; use `status.success.foreground`.
- `color.status.warning` as small text on a light surface — 3.34:1; use `status.warning.foreground`.
- Ink text on `action.primary.background` — 3.37:1; use `action.primary.foreground`.
- `border.default` as the only interactive border — 1.32:1; use `border.strong`.

## Focus

- Visible focus on every interactive element: `focus.width` ring in `focus.ring`, offset `focus.offset.width` showing `focus.offset`.
- Do not remove outlines; do not rely on color change alone. Dark mode uses the same tokens (lighter focus color).
- Focus must be visible on `background.canvas`, `background.surface`, and `background.elevated`.

## Target size and spacing

- Minimum interactive target: `target.min`.
- Map controls and touch-first controls: at least `target.map`.
- Keep enough spacing between adjacent targets to avoid mis-taps; never shrink icon buttons below the height tokens.

## Keyboard and semantics

- Every control is reachable and operable by keyboard, in logical order.
- Dialogs trap focus, close on Escape when allowed, and restore focus to the trigger.
- Menus/selects use arrow keys; tabs use arrow keys; tables expose sortable headers as buttons with `aria-sort`.
- Provide a skip link to main content in the app shell.
- Use correct landmarks (`header`, `nav`, `main`, `aside`) and one `h1` per page.

## Color is never the only signal

- Status uses text + icon/shape, not color alone.
- Selected rows/items add a check or indicator.
- Selected asset markers change shape/outline as well as color.
- Charts have labels/legends.

## Screen readers and language

- Document is `lang="ar"` and `dir="rtl"`.
- Arabic accessible names for inputs, icon buttons, map controls, pagination, and dialogs.
- Errors are linked with `aria-describedby` and announced; toasts use `role="status"`/`role="alert"`.
- Technical values (IDs, coordinates) are isolated with `dir="ltr"`.

## Reduced motion and zoom

- Honor `prefers-reduced-motion: reduce` (see [motion.md](motion.md)).
- Content reflows at 200% zoom and narrow mobile widths without loss; wide tables scroll inside their own container.
- Do not disable pinch-zoom.

## Do / Don't

- Do test every component in light and dark tokens with keyboard and a screen reader.
- Do verify generated shades before shipping.
- Don't use color-only errors or statuses.
- Don't use `border.default` for focusable controls.
- Don't use white text on Amber or raw Warning.
