# Components

This file specifies the components the product needs. Each spec names the Mantine component it customizes and the tokens that drive it. Values live in `tokens.md`.

## Inventory

| Component | Used on |
|---|---|
| App shell | Every signed-in screen. |
| Button | All actions. |
| Text input, Password input, Select, Textarea | Sign-in, account, category, and asset forms. |
| Form field | Wraps every input. |
| Search input | Asset list and map. |
| Filter bar | Asset list and map. |
| Data table | Assets, categories, accounts. |
| Pagination | Paged lists. |
| Status badge | Assets and dashboard. |
| Role and account badge | Accounts. |
| Card | Detail and form containers. |
| Stat card | Dashboard. |
| Modal and confirm dialog | Create, edit, delete, proximity confirmation. |
| Notification and toast | Feedback. |
| Empty state | Lists with no results. |
| Loading and skeleton | Data loading. |
| Image upload | Asset form. |
| Map marker and popup | Interactive map. |
| Language switch | Header. |
| Theme toggle | Header. |
| User menu | Header. |
| Dashboard breakdown | Dashboard. |
| Tooltip | Icon-only controls. |

## App shell

- **Purpose.** Persistent frame with navigation, header, and content area.
- **Library.** `AppShell`, `Burger`, `NavLink`, `Menu`, `Group`, `ActionIcon`.
- **Variants.** Desktop sidebar; mobile drawer.
- **Sizes.** `appShell.navbarWidth`, `appShell.headerHeight`.
- **States.** Default, active navigation item, hover, mobile open, collapsed.
- **Tokens.** `appShell.*`, `nav.*`, `color.bg.page`, `color.bg.surface`, `color.border.default`.
- **Accessibility.** Provide a skip link; use `nav` and `main` landmarks; mark the active item with `aria-current="page"`; keep focus visible; the mobile drawer traps focus and closes on Escape.
- **RTL.** The sidebar sits on the inline-start side; the burger stays at the inline-start; use logical spacing.
- **Do.** Keep navigation labels short and in the user's language.
- **Don't.** Hide the only sign-out control in a collapsed area.

## Button

- **Purpose.** Trigger an action.
- **Library.** `Button`, `ActionIcon`.
- **Variants.** Primary (filled), secondary (filled or outline), ghost, danger, link.
- **Sizes.** `button.height.sm`, `button.height.md`, `button.height.lg`; icon-only uses `ActionIcon`.
- **States.** Default, hover, active, focus, disabled, loading.
- **Tokens.** `button.*`, `color.action.*`, `color.border.focus`, `radius.sm`.
- **Accessibility.** Icon-only buttons need an `aria-label` and a tooltip; loading sets `aria-busy` and disables the button; keep the label visible while loading.
- **RTL.** Place the icon before the label in reading order; use `gap` rather than fixed margins.
- **Do.** Use one primary button per screen region.
- **Don't.** Use a primary button for destructive actions.

## Text input

- **Purpose.** Single-line text entry.
- **Library.** `TextInput`.
- **Variants.** Default, with start icon, error, disabled, read-only.
- **Sizes.** `input.height.sm`, `input.height.md`, `input.height.lg`.
- **States.** Default, hover, focus, filled, error, disabled, read-only.
- **Tokens.** `input.*`, `color.border.*`, `color.border.focus`, `color.text.*`, `color.disabled.*`.
- **Accessibility.** Always pair with a visible label; connect description and error with `aria-describedby`; set `aria-invalid` on error.
- **RTL.** Text aligns to the inline-start; email, asset numbers, and coordinates use `dir="ltr"` and the mono stack.
- **Do.** Show the expected format in the description.
- **Don't.** Use a placeholder as the only label.

## Password input

- **Purpose.** Enter a password during sign-in or account creation.
- **Library.** `PasswordInput`.
- **Variants.** Default, error, disabled.
- **Sizes.** `input.height.md` and `input.height.lg`.
- **States.** Default, focus, revealed, error, disabled.
- **Tokens.** Same as text input.
- **Accessibility.** The reveal toggle has an accessible name; the error text is linked; never autofill with a visible value.
- **RTL.** Keep the reveal control at the inline-end.
- **Do.** State the minimum length in the description.
- **Don't.** Show password strength as color alone.

## Select

- **Purpose.** Choose one value from a list (category, status, role).
- **Library.** `Select`.
- **Variants.** Default, searchable (categories), clearable, error, disabled.
- **Sizes.** `input.height.sm`, `input.height.md`.
- **States.** Default, open, hover, focus, selected, error, disabled.
- **Tokens.** `input.*`, `color.border.*`, `color.bg.surface`, `shadow.2`.
- **Accessibility.** Use the built-in combobox semantics; keyboard arrows and Enter work; the selected value is announced; the label is visible.
- **RTL.** The dropdown aligns to the inline-start; the chevron sits at the inline-end.
- **Do.** Use a searchable select when the category list grows.
- **Don't.** Use a select for more than one value in this product.

## Textarea

- **Purpose.** Multi-line text for notes and category descriptions.
- **Library.** `Textarea`.
- **Variants.** Default, autosize up to a maximum of six rows, error, disabled.
- **Sizes.** `input.height.md` base; grows with content.
- **States.** Default, focus, error, disabled.
- **Tokens.** Same as text input.
- **Accessibility.** Visible label; character counter linked with `aria-describedby`; error text linked.
- **RTL.** Text aligns to the inline-start.
- **Do.** Show the remaining characters when a limit applies.
- **Don't.** Allow unlimited notes without a documented limit.

## Form field

- **Purpose.** Consistent label, description, required mark, and error around an input.
- **Library.** A small layout wrapper around Mantine input props; no new behavior.
- **Variants.** Default, required, with description, with error.
- **Sizes.** Follows the wrapped input.
- **States.** Default, focus, error, disabled.
- **Tokens.** `field.labelGap`, `field.errorGap`, `font.size.sm`, `color.text.secondary`, `color.status.danger.fg`.
- **Accessibility.** Label is always visible; required is conveyed in text, not only an asterisk; error text is announced.
- **RTL.** Label and description align to the inline-start.
- **Do.** Keep labels short and noun-based.
- **Don't.** Put instructions only inside a placeholder.

## Search input

- **Purpose.** Find assets by name or number.
- **Library.** `TextInput` with `IconSearch` and a clear `ActionIcon`.
- **Variants.** Default, filled, with result count.
- **Sizes.** `input.height.md` on desktop, `control.touchTarget` on mobile.
- **States.** Default, focus, typing, loading, empty.
- **Tokens.** `input.*`, `icon.size.sm`, `color.text.subtle`.
- **Accessibility.** Give it a visible or visually hidden label; announce the result count with a polite live region.
- **RTL.** The search icon sits at the inline-start; the clear button at the inline-end.
- **Do.** Debounce input and show a loading indicator.
- **Don't.** Search on every keystroke without debounce.

## Filter bar

- **Purpose.** Combine search, status, and category filters.
- **Library.** `Group`, `Select`, `Button`, `ActionIcon`.
- **Variants.** Inline on desktop; stacked on mobile.
- **Sizes.** `input.height.sm` or `md`.
- **States.** Default, active filters, no results, loading.
- **Tokens.** `space.*`, `color.action.ghost.bgHover`.
- **Accessibility.** Each control has a label; the clear action has a name; active filters are described in text.
- **RTL.** Controls follow reading order; the clear action sits at the inline-end.
- **Do.** Keep the filter bar in one row on wide screens.
- **Don't.** Reset filters without user action.

## Data table

- **Purpose.** Show paged assets, categories, or accounts.
- **Library.** `Table` with `ScrollArea`.
- **Variants.** Default, compact, with actions column, loading, empty.
- **Sizes.** `table.rowHeight`, `table.headerHeight`; cells use `table.cellPaddingX` and `table.cellPaddingY`.
- **States.** Default, hover row, sorted column, loading, empty, error.
- **Tokens.** `table.*`, `color.bg.surfaceMuted`, `color.border.default`, `color.text.*`.
- **Accessibility.** Use a `caption` (can be visually hidden), `th scope="col"`, and sort buttons with `aria-sort`; row actions have names; on mobile, switch to a card list instead of horizontal scrolling for primary data.
- **RTL.** Column order follows the DOM; numeric and asset-number cells use `dir="ltr"` and align to the inline-end.
- **Do.** Keep the number of columns small and the primary identifier first.
- **Don't.** Use color alone to mark a row state.

## Pagination

- **Purpose.** Move through paged lists.
- **Library.** `Pagination`.
- **Variants.** Page numbers with previous and next; total count text.
- **Sizes.** `pagination.itemSize`.
- **States.** Default, current page, disabled previous or next.
- **Tokens.** `pagination.*`, `color.action.*`, `color.border.focus`.
- **Accessibility.** Wrap in `nav` with a label; mark the current page with `aria-current="page"`; keyboard reachable.
- **RTL.** Chevrons mirror; page numbers keep their logical order.
- **Do.** Show the total count near the pagination.
- **Don't.** Hide pagination on small screens without an alternative.

## Status badge

- **Purpose.** Show an asset status.
- **Library.** `Badge` with a Tabler icon.
- **Variants.** Good, Needs Maintenance, Out of Service.
- **Sizes.** `badge.height.sm`, `badge.height.md`.
- **States.** Default; no interactive state.
- **Tokens.** `color.status.*`, `badge.*`, `radius.full`.
- **Accessibility.** Always include the text label; the icon is decorative; do not rely on color.
- **RTL.** Icon sits at the inline-start.
- **Do.** Use the same label in the list, map popup, and dashboard.
- **Don't.** Shorten to a color dot without a label.

## Role and account badge

- **Purpose.** Show System Admin or Viewer and Active or Deactivated.
- **Library.** `Badge`.
- **Variants.** System Admin, Viewer, Active, Deactivated.
- **Sizes.** `badge.height.sm`.
- **States.** Default.
- **Tokens.** `color.primary.*`, `color.neutral.*`, `color.status.success.*`, `badge.*`.
- **Accessibility.** Text label always present.
- **RTL.** Icon at the inline-start when present.
- **Do.** Use a neutral treatment for Deactivated, not a danger color.
- **Don't.** Use the same color for role and status.

## Card

- **Purpose.** Group related content.
- **Library.** `Paper` or `Card`.
- **Variants.** Default, interactive (link or button), form section.
- **Sizes.** `card.padding`, `card.radius`.
- **States.** Default, hover for interactive cards, focus.
- **Tokens.** `card.*`, `color.bg.surface`, `color.border.default`.
- **Accessibility.** A clickable card uses a link or button element, not a click handler on a div.
- **RTL.** Content aligns to the inline-start.
- **Do.** Use a card for one concept.
- **Don't.** Nest cards inside cards.

## Stat card

- **Purpose.** Show a dashboard total or count.
- **Library.** `Paper`, `Text`, `ThemeIcon`.
- **Variants.** Total assets, status count, category count.
- **Sizes.** `statCard.padding`, `statCard.valueSize`.
- **States.** Default, loading.
- **Tokens.** `statCard.*`, `color.text.*`, `color.status.*`.
- **Accessibility.** Label and value are text; the status name is present; no color-only meaning.
- **RTL.** Value uses Latin numerals; label aligns to the inline-start.
- **Do.** Keep one number per card.
- **Don't.** Use a chart where a single number is enough.

## Modal and confirm dialog

- **Purpose.** Create or edit records and confirm destructive or proximity actions.
- **Library.** `Modal`, `Button`, `Group`.
- **Variants.** Form modal (`modal.width.md` or `lg`), confirmation (`sm`), destructive confirmation.
- **Sizes.** `modal.width.sm`, `modal.width.md`, `modal.width.lg`.
- **States.** Open, loading, error, disabled confirm.
- **Tokens.** `modal.*`, `shadow.3`, `color.bg.overlay`, `color.action.*`.
- **Accessibility.** Set `title` and `aria-labelledby`; trap focus; close on Escape; focus the first field or the cancel button; the close button has a name; the destructive action is not the default focus.
- **RTL.** The close button sits at the inline-end; content follows direction.
- **Do.** State the consequence in the description for destructive actions.
- **Don't.** Stack modals.

## Notification and toast

- **Purpose.** Confirm success or report an error.
- **Library.** `@mantine/notifications`.
- **Variants.** Success, error, warning, info; optional action.
- **Sizes.** `toast.width`, `toast.padding`.
- **States.** Enter, visible, exit.
- **Tokens.** `toast.*`, `color.status.*`, `motion.*`.
- **Accessibility.** Success uses `role="status"` and polite live region; errors use `role="alert"`; do not rely on the toast alone for critical errors.
- **RTL.** Position top-center; icon at the inline-start.
- **Do.** Keep messages short and actionable.
- **Don't.** Show a toast for every field error; keep field errors inline.

## Empty state

- **Purpose.** Explain a list or map with no results.
- **Library.** Custom layout with `Icon`, `Text`, `Button`.
- **Variants.** No data yet, no search results, no map results.
- **Sizes.** `emptyState.padding`, `emptyState.iconSize`.
- **States.** Default.
- **Tokens.** `emptyState.*`, `color.text.muted`, `color.action.ghost.bgHover`.
- **Accessibility.** Use a heading; the description explains the next step; the action is a real button or link.
- **RTL.** Icon and text align to the inline-start or center consistently.
- **Do.** Offer a clear action, such as clearing filters.
- **Don't.** Show a blank area without explanation.

## Loading and skeleton

- **Purpose.** Indicate loading without layout shift.
- **Library.** `Skeleton`, `Loader`, `Progress`.
- **Variants.** Table rows, card, page, button loading, upload progress.
- **Sizes.** Match the final component dimensions.
- **States.** Loading, loaded, error.
- **Tokens.** `skeleton.radius`, `motion.*`, `color.bg.surfaceMuted`.
- **Accessibility.** Set `aria-busy` on the region; provide a loading label; announce completion when data arrives.
- **RTL.** Skeletons follow the final layout direction.
- **Do.** Reserve space for the final content.
- **Don't.** Use a full-page spinner for a small table refresh.

## Image upload

- **Purpose.** Add, replace, or remove the single optional asset image.
- **Library.** `FileInput` with a preview panel (or `Dropzone` if `@mantine/dropzone` is added).
- **Variants.** Empty, preview, replace, remove, uploading, error.
- **Sizes.** `dropzone.minHeight`, `dropzone.radius`.
- **States.** Default, drag over, uploading, success, invalid type, too large, error.
- **Tokens.** `dropzone.*`, `color.border.*`, `color.status.*`.
- **Accessibility.** Visible label; accept JPEG, PNG, and WebP up to the documented limit; the preview has alt text; remove and replace are named buttons; errors are text, not color only.
- **RTL.** Preview and actions follow the inline direction.
- **Do.** Show the accepted types and size limit before upload.
- **Don't.** Allow multiple images; the product allows one.

## Map marker and popup

- **Purpose.** Show assets on the map and their details.
- **Library.** `react-leaflet` `Marker` and `Popup`; Tabler icons inside markers.
- **Variants.** Good, Needs Maintenance, Out of Service, selected.
- **Sizes.** `map.marker.size`, `map.marker.selectedSize`.
- **States.** Default, hover, selected, focused.
- **Tokens.** `color.status.*`, `map.*` (if defined), `map.popup.*`.
- **Accessibility.** Give the map an accessible name; provide a synchronized asset list as the keyboard-accessible alternative; popup content uses a heading and readable text; do not rely on marker color alone.
- **RTL.** The map itself is not mirrored; popup content follows the page direction; keep zoom controls in their spatial position.
- **Do.** Use a distinct icon and label per status.
- **Don't.** Make the map the only way to reach asset data.

## Language switch

- **Purpose.** Switch the interface between Arabic and English.
- **Library.** `SegmentedControl` or `Menu`.
- **Variants.** Header compact, menu item.
- **Sizes.** `control.height.sm` or `md`.
- **States.** Arabic selected, English selected.
- **Tokens.** `color.action.*`, `color.border.*`, `radius.sm`.
- **Accessibility.** Label the control; expose the selected language; the labels are written in their own language ("العربية", "English").
- **RTL.** The control sits at the inline-end of the header; the layout flips with the language.
- **Do.** Persist the choice with the account.
- **Don't.** Translate the language names into the other language.

## Theme toggle

- **Purpose.** Switch between light and dark themes.
- **Library.** `ActionIcon` with `IconSun` and `IconMoon`, or a `Menu` with Light, Dark, and System.
- **Variants.** Two-state toggle; three-state menu.
- **Sizes.** `control.height.md`.
- **States.** Light, dark, system.
- **Tokens.** `color.action.ghost.bgHover`, `color.text.primary`.
- **Accessibility.** Accessible name; `aria-pressed` for a toggle; the system option is explicit.
- **RTL.** Sits next to the language switch at the inline-end.
- **Do.** Default to the operating-system preference.
- **Don't.** Reset the choice on reload.

## User menu

- **Purpose.** Show the signed-in account and sign-out.
- **Library.** `Menu`, `Avatar`, `Text`.
- **Variants.** Header menu.
- **Sizes.** `control.height.md`.
- **States.** Closed, open, focus.
- **Tokens.** `color.bg.surface`, `shadow.2`, `radius.md`.
- **Accessibility.** The trigger has a name; the menu is keyboard operable; sign-out is a menu item with a clear label.
- **RTL.** The menu opens toward the inline-start; items align to the inline-start.
- **Do.** Show the email and role in the menu header.
- **Don't.** Put destructive account actions in the header without confirmation.

## Dashboard breakdown

- **Purpose.** Show counts by status and by category.
- **Library.** `SimpleGrid`, `Paper`, `Progress`, `Table`.
- **Variants.** Status breakdown (three rows), category breakdown (list or table; zero categories shown).
- **Sizes.** `statCard.padding`, `space.*`.
- **States.** Default, loading, empty.
- **Tokens.** `color.status.*`, `color.primary.*`, `statCard.*`.
- **Accessibility.** Provide a table or definition list with labels and counts; progress bars expose `aria-valuenow` and a text value; color is not the only differentiator.
- **RTL.** Bars grow from the inline-start; numeric values use Latin numerals.
- **Do.** Keep status counts summing to the total.
- **Don't.** Omit zero-count categories.

## Tooltip

- **Purpose.** Explain an icon-only control.
- **Library.** `Tooltip`.
- **Variants.** Default.
- **Sizes.** Follow content; keep text short.
- **States.** Hidden, visible on hover or focus.
- **Tokens.** `color.bg.surface`, `shadow.2`, `radius.md`.
- **Accessibility.** The tooltip supplements an accessible name; it never replaces it; it appears on keyboard focus.
- **RTL.** Aligns to the inline-start or center; flips with direction.
- **Do.** Use for unfamiliar icons.
- **Don't.** Put essential information only in a tooltip.
