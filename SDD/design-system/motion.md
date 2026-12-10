# Motion

All values live in `tokens.md`. This file explains how motion is used; it does not define values.

## Durations and easing

| Interaction | Duration | Easing |
|---|---|---|
| Hover and focus color changes | `motion.duration.fast` | `motion.easing.standard` |
| Button press | `motion.duration.fast` | `motion.easing.accelerate` |
| Dropdown, menu, select | `motion.duration.normal` | `motion.easing.decelerate` |
| Modal and drawer | `motion.duration.slow` | `motion.easing.decelerate` |
| Toast enter and exit | `motion.duration.slow` | `motion.easing.standard` |
| Page or panel content swap | `motion.duration.normal` | `motion.easing.standard` |

Motion is subtle: short durations, small distances, and opacity-led transitions. Avoid bounce, spring, and long sequences.

## What animates

- Hover, focus, and pressed states of controls.
- Dropdown, menu, popover, and tooltip entry.
- Modal and drawer entry and exit.
- Toast entry and exit.
- Loading skeletons and spinners.
- Row highlight after a successful create or edit.

## What does not animate

- Table sorting and filtering results (instant swap).
- Map panning and zooming beyond Leaflet's own behavior.
- Form validation messages (instant, to keep feedback immediate).
- Route changes with large movement; use an instant swap or a short fade.

## Reduced motion

- Respect `prefers-reduced-motion` and Mantine's `respectReducedMotion` setting.
- When reduced motion is requested, set durations to `motion.duration.instant`, remove transforms, and keep opacity changes only where they aid comprehension.
- Spinners may remain but must not flash or pulse aggressively.

## Do and don't

- **Do** animate one property at a time where possible.
- **Do** keep transitions under `motion.duration.slower`.
- **Do** make loading states visible without motion.
- **Don't** animate layout size for tables or forms.
- **Don't** use motion to convey status; color, text, and icons do that.
- **Don't** block interaction while an exit animation plays.
