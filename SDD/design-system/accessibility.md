# Accessibility

The product targets **WCAG 2.2 Level AA** ([DS-016](README.md#ds-016)). Values and contrast pairs live in `tokens.md` and `colors.md`; this file defines the behavior rules.

## Contrast

- Body text, labels, and icons that carry meaning meet at least 4.5:1 against their background.
- Large text and UI component boundaries meet at least 3:1.
- `color.primary.500` on white is reserved for large text and UI only; do not use it for small body text (see `colors.md`).
- Disabled and decorative elements are exempt but must still be distinguishable.
- Status is never conveyed by color alone; always pair color with a text label and an icon.

## Keyboard

- Every interactive element is reachable and operable with the keyboard alone.
- Focus is always visible: `color.border.focus` ring with the documented width and offset.
- Focus order follows the reading order; do not reorder with CSS.
- Overlays (modal, drawer, menu) trap focus, close on Escape, and return focus to the trigger.
- Provide a skip link to the main content.
- No keyboard traps; no custom shortcuts without a documented alternative.
- Tables expose sort controls as buttons; row actions are reachable.

## Forms

- Every input has a visible label; placeholders are never the only label.
- Required fields are marked in text; the asterisk alone is not enough.
- Errors appear inline, in text, next to the field, and are announced through `aria-describedby` and `aria-invalid`.
- Error summaries at the top of long forms link to the failing fields.
- Autocomplete attributes are set (`email`, `current-password`, `new-password`).
- Help text is linked to the input, not placed far away.

## Screen readers and semantics

- One `h1` per page; headings descend without skipping levels.
- Use landmarks: `header`, `nav`, `main`, `footer`.
- The document title reflects the current page.
- Search results, counts, and toasts use appropriate live regions (polite for status, assertive for errors).
- Tables use `caption`, `th scope`, and `aria-sort`.
- Icon-only controls have accessible names; decorative icons are `aria-hidden`.
- The language of the page and of any language switch is set with `lang`.

## Images and the map

- Asset images have meaningful `alt` text; decorative images use empty `alt`.
- The map has an accessible name and a synchronized asset list that reaches every asset without the map.
- Map popups use headings and readable text; marker status is labeled, not color-only.
- Coordinate and asset-number values are marked as left-to-right.

## Touch and pointer

- Interactive targets are at least `control.touchTarget` on touch screens ([DS-022](README.md#ds-022)).
- Targets have enough spacing to avoid accidental activation.
- Hover-only information is also available on focus and on touch.

## Motion, zoom, and reflow

- Respect `prefers-reduced-motion`; reduce or remove non-essential motion ([DS-010](README.md#ds-010)).
- Content remains usable at 200% zoom and reflows at a 320px-wide viewport without loss of function.
- No content flashes more than three times per second.

## Status messages

- Success and background updates use `role="status"` with a polite live region.
- Errors that need attention use `role="alert"`.
- Toasts supplement, never replace, inline feedback for form errors.

## Verification

- Automated checks: axe with Vitest and Playwright ([TDR-024](../tdrs/TDR-024-frontend-testing.md)).
- Manual checks: keyboard-only pass, screen-reader pass, 200% zoom, reduced motion, and both languages in both themes.
- Record failures as Fix tasks; do not silently waive them.

## Do and don't

- **Do** test every screen in Arabic RTL and English LTR, light and dark.
- **Do** keep focus visible on every surface, including the map and tables.
- **Don't** remove focus outlines.
- **Don't** use `div` or `span` with click handlers as controls.
- **Don't** announce the same message twice from both a field error and a toast.
