# Iconography

All values live in `tokens.md`. This file explains icon usage; it does not define values.

## Library

The product uses **Tabler Icons** ([DS-009](README.md#ds-009)). Import icons from `@tabler/icons-react` and render them as React components.

## Sizes

| Token | Use |
|---|---|
| `icon.size.sm` | Inline with captions, badges, and dense table actions. |
| `icon.size.md` | Default: buttons, inputs, navigation, menus. |
| `icon.size.lg` | Page headers, empty states, and map controls. |

The default icon size is `icon.size.md`. Icon-only buttons use the same size as the button's text.

## Style

- Use the outline style with the default stroke; do not mix filled and outline icons in one surface.
- Icons inherit `currentColor`; status icons use the matching `color.status.*.fg`.
- Keep icons decorative unless they carry meaning; decorative icons get `aria-hidden="true"`.
- An icon-only control always needs an accessible name and a tooltip.

## RTL mirroring

Mirror only directional icons:

| Mirror in RTL | Do not mirror |
|---|---|
| Chevron left/right, arrow left/right, back/forward | Search, plus, minus, check, x |
| Indent and outdent, text align start/end | Map pin, map, compass, layers |
| Send and reply arrows | Trash, edit, upload, download, filter |
| Progress arrows that imply direction | User, users, settings, language, sun, moon |

Apply mirroring with a transform that flips the icon on the horizontal axis under `[dir="rtl"]`; never remap the icon component itself.

## Product icon set

| Purpose | Icon |
|---|---|
| Assets | `IconBox` or `IconPackage` |
| Categories | `IconCategory` |
| Map | `IconMap` |
| Dashboard | `IconLayoutDashboard` |
| Accounts | `IconUsers` |
| Search | `IconSearch` |
| Add | `IconPlus` |
| Edit | `IconPencil` |
| Delete | `IconTrash` |
| Save | `IconDeviceFloppy` |
| Close | `IconX` |
| Menu | `IconMenu2` |
| Filter | `IconFilter` |
| Clear filters | `IconFilterOff` |
| Location | `IconMapPin` |
| Image | `IconPhoto` |
| Upload | `IconUpload` |
| Language | `IconLanguage` |
| Light theme | `IconSun` |
| Dark theme | `IconMoon` |
| Sign out | `IconLogout` |
| Good status | `IconCircleCheck` |
| Needs Maintenance | `IconAlertTriangle` |
| Out of Service | `IconCircleX` |
| Info | `IconInfoCircle` |
| Pagination | `IconChevronLeft`, `IconChevronRight` |

## Do and don't

- **Do** use one icon family across the product.
- **Do** keep the icon aligned with the text baseline in buttons and menus.
- **Do** add a tooltip to every icon-only button.
- **Don't** use an icon as the only signal for a status; pair it with a label.
- **Don't** mirror the map, logos, numbers, or status symbols.
- **Don't** scale icons with arbitrary values; use the size tokens.
