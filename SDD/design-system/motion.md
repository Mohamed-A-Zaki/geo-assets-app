# Motion

Motion is functional and short; it never delays a task. Use Mantine's built-in transitions and Tailwind duration/easing utilities ([DS-042](README.md#ds-042)).

## Durations and easing

| Context | Duration / easing |
|---|---|
| Hover, focus, toggle feedback | ~150ms, standard ease (Tailwind `duration-150`) |
| Menus, selects, tabs | ~200ms (Mantine defaults) |
| Drawers, modals, panels | Mantine transition defaults |
| Large transitions | Only when justified; keep short |

- Use `transition-colors`, `transition-transform`, or `transition-opacity` in Tailwind for custom interactions.
- Let Mantine handle its own component transitions; do not override them without a reason.

## What animates

- Hover/focus color and border changes.
- Menu/select open/close (Mantine defaults).
- Drawer/modal entrance (Mantine defaults).
- Loading: a quiet `Loader`/`Skeleton`; avoid looping decorative motion.

## Reduced motion

- Respect `prefers-reduced-motion: reduce`; disable non-essential motion and keep immediate state changes.
- Never rely on motion alone to communicate a state; pair it with a visible state.

## Do / Don't

- Do keep task-UI motion short.
- Do animate transform/opacity rather than layout properties where possible.
- Don't use bounce/spring or decorative animation.
- Don't animate map panning/zoom with custom easing that fights Leaflet.
- Don't delay validation or save feedback for animation.
