# Motion

Motion is functional, short, and never delays asset-management tasks. Values are in [tokens.md](tokens.md#6-motion).

## Durations and easing

| Token | Use |
|---|---|
| `motion.duration.fast` | Hover, focus, toggle feedback |
| `motion.duration.standard` | Menus, tabs, small transitions |
| `motion.duration.emphasis` | Drawers, dialogs, panels |
| `motion.duration.slow` | Large transitions only when justified |
| `motion.ease.enter` | Elements entering |
| `motion.ease.exit` | Elements leaving |
| `motion.ease.standard` | State changes |

## What animates

- Hover/focus color and border transitions at `motion.duration.fast`.
- Menu/select open/close at `motion.duration.standard`.
- Drawer, modal, and side-panel entrance at `motion.duration.emphasis`.
- Loading uses a quiet skeleton/loader; avoid looping decorative motion.

## Reduced motion

- Respect `prefers-reduced-motion: reduce`: set non-essential motion to none, keep immediate state changes, and avoid animated position/size transitions.
- Never rely on motion to communicate a state change; pair it with a visible state.

## Do / Don't

- Do keep motion under `motion.duration.emphasis` for task UI.
- Do animate transform/opacity, not layout properties, where possible.
- Don't use bounce/spring or decorative animation.
- Don't animate map panning/zoom with custom easing that fights Leaflet.
- Don't delay validation or save feedback for animation.
