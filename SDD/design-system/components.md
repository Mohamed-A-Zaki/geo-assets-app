# Components

Specifications for the components the product needs. Each one customizes a Mantine component (approved in [TDR-003](../tdrs/TDR-003-ui-and-styling.md)) and uses only semantic or component tokens from [tokens.md](tokens.md#9-component-tokens). Sizes map to `control.height.*` and component height tokens.

## Inventory

| # | Component | Mantine / library |
|---|---|---|
| 1 | Button | `Button` |
| 2 | IconButton | `ActionIcon` |
| 3 | Input / TextInput / PasswordInput / FormField | `TextInput`, `PasswordInput` |
| 4 | Select | `Select` |
| 5 | Checkbox | `Checkbox` |
| 6 | Toggle | `Switch` |
| 7 | Table | `Table` |
| 8 | Card / Panel | `Card`, `Paper` |
| 9 | Badge / StatusPill | `Badge` |
| 10 | Toast | `@mantine/notifications` |
| 11 | Modal | `Modal` |
| 12 | Tabs | `Tabs` |
| 13 | Map Control Cluster | `ActionIcon` in a `Paper` overlay |
| 14 | Asset Marker | Leaflet marker with `divIcon` |
| 15 | Link | `Anchor` |
| 16 | Alert / InlineError | `Alert` |
| 17 | App Shell / Sidebar / NavItem | `AppShell`, `NavLink` |
| 18 | Pagination | `Pagination` |
| 19 | Empty / Loading | `Center`, `Loader`, `Skeleton` |

## 1. Button

- **Purpose:** trigger an action.
- **Variants:** primary (filled teal), secondary (outline teal), danger (filled danger), ghost (text).
- **Sizes:** `sm`, `md`, `lg` -> `button.height.sm`, `.md`, `.lg`.
- **States:** default, hover, active, focus, disabled, loading.
- **Tokens:** `button.primary.*`, `button.secondary.*`, `button.danger.*`, `button.ghost.*`, `button.focus.*`.
- **Accessibility:** visible text label; loading keeps the label and announces busy; focus ring `button.focus.ring`.
- **RTL:** icon renders on the start side, text after it.
- **Do:** one primary action per view.
- **Don't:** use danger styling for non-destructive actions or icon-only buttons here (use IconButton).

## 2. IconButton

- **Purpose:** compact action with an icon.
- **Variants:** primary, subtle, danger, ghost (same palette as Button).
- **Sizes:** `sm`, `md`, `lg` -> `button.height.*`.
- **States:** default, hover, active, focus, disabled, loading.
- **Tokens:** `button.*`, `icon.size.md`, `icon.stroke`.
- **Accessibility:** mandatory Arabic `aria-label`; optional tooltip must not replace it.
- **RTL:** no mirroring of the button; mirror only directional icons.
- **Do:** reserve for well-known actions; provide a label.
- **Don't:** use an unlabeled icon-only control.

## 3. Input / TextInput / PasswordInput / FormField

- **Purpose:** collect text, email, and password; show label, help, and validation.
- **Components:** `TextInput` (text/email), `PasswordInput` (with reveal toggle), wrapped in the form field pattern.
- **Sizes:** `sm`, `md`, `lg` -> `input.height.*`.
- **States:** default, focus, filled, error, disabled, read-only.
- **Tokens:** `input.*`.
- **Form pattern:** visible label (`input.label`), optional description (`input.description`), required marker with a text/`aria` cue; error text (`input.error.text`) linked via `aria-describedby`; error border `input.border.error`.
- **Accessibility:** label bound to input; password reveal is a labeled button; errors announced; autocomplete attributes set.
- **RTL:** text aligns start (right); email/URLs/password values isolated `dir="ltr"`.
- **Do:** show errors next to the field and in a summary when submitting.
- **Don't:** use placeholder as the only label.

## 4. Select

- **Purpose:** choose one option from a list (e.g. future filters, category pickers).
- **Component:** `Select`.
- **Sizes:** `sm`, `md`, `lg` -> `input.height.*`.
- **States:** closed, open, selected, error, disabled, focus.
- **Tokens:** `select.*`, `input.*`.
- **Accessibility:** label, keyboard navigation, selected state announced; error state linked.
- **RTL:** menu and selected text align start; the chevron stays on the end side.
- **Do:** keep option labels short and searchable where long.
- **Don't:** use a Select for binary states (use Toggle).

## 5. Checkbox

- **Purpose:** independent boolean or multi-select.
- **Variant:** single and group.
- **States:** default, checked, indeterminate, disabled, focus.
- **Tokens:** `checkbox.*`.
- **Accessibility:** clickable label; indeterminate announced; group has a fieldset/legend.
- **RTL:** the box sits on the start side; label after it.
- **Do:** use for independent options.
- **Don't:** use a checkbox where one choice is exclusive (use radio).

## 6. Toggle

- **Purpose:** binary on/off setting.
- **Component:** `Switch`.
- **States:** off, on, disabled, focus.
- **Tokens:** `switch.*`.
- **Accessibility:** role `switch`, Arabic accessible name, state announced.
- **RTL:** track and thumb flow start-to-end logically.
- **Do:** use for settings that apply immediately.
- **Don't:** use a toggle for destructive or multi-step actions.

## 7. Table

- **Purpose:** dense lists (organizations now; assets/categories later).
- **States:** default, hover, selected, sorted, loading, empty.
- **Density:** `density.table.*.compact`; tokens `table.*`.
- **Accessibility:** real `table`/`th scope` semantics; sortable headers are buttons with `aria-sort`; selected rows also show a check/indicator; not color-only.
- **RTL:** columns flow start-to-end; numeric/ID/coordinate cells isolated `dir="ltr"`.
- **Do:** keep headers sticky with `z.sticky` when scrolling.
- **Don't:** encode status by row color alone.

## 8. Card / Panel

- **Purpose:** group related content or stats.
- **Component:** `Card` / `Paper`.
- **Variants:** static, interactive (has an action), selected.
- **Tokens:** `card.*`.
- **Accessibility:** an interactive card is a single link/button with a clear name; selected state exposed programmatically.
- **RTL:** action/icon on the end side, text start.
- **Do:** use `background.surface` + `border.default` + `radius.lg`.
- **Don't:** make a whole card clickable without a clear action.

## 9. Badge / StatusPill

- **Purpose:** show status or counts.
- **Variants:** neutral, success, warning, danger, info.
- **Tokens:** `badge.*`, `status.*`.
- **Accessibility:** text label with the color; optional icon; never color-only.
- **RTL:** icon on the start side of the label.
- **Do:** use `status.*.foreground` on `status.*.background`.
- **Don't:** use white text on Amber/raw Warning, or Amber as small text.

## 10. Toast

- **Purpose:** transient success/error/info feedback.
- **Component:** Mantine Notifications.
- **Variants:** success, warning, danger, info.
- **Tokens:** `toast.*`, `status.*`.
- **Accessibility:** short Arabic message; `role="status"` for success/info, `role="alert"` for errors; close button labeled; auto-close for non-critical.
- **RTL:** text and close button follow RTL order.
- **Do:** confirm the result of save/registration.
- **Don't:** use a toast for validation that belongs inline on a field.

## 11. Modal

- **Purpose:** focused task or confirmation.
- **Variants:** default, confirmation, destructive.
- **Tokens:** `modal.*`, `focus.*`.
- **Accessibility:** dialog role, labelled by title, focus trap, Escape closes when allowed, focus restored on close; destructive action is explicit.
- **RTL:** content start-aligned; close control at the end corner.
- **Do:** keep one primary action and one cancel.
- **Don't:** stack modals or put long scrolling content in one.

## 12. Tabs

- **Purpose:** switch between related views (e.g. profile sections later).
- **States:** default, active, disabled, focus.
- **Tokens:** `tabs.*`.
- **Accessibility:** `tablist`/`tab`/`tabpanel`, arrow-key navigation, `aria-selected`.
- **RTL:** tab order and arrow direction follow the UI direction; indicator on the active tab.
- **Do:** use when views are peers.
- **Don't:** hide required form steps in tabs.

## 13. Map Control Cluster

- **Purpose:** zoom, locate, layers, and selection tools over the map.
- **Component:** `ActionIcon` buttons inside a `Paper` overlay.
- **Sizes:** at least `target.map`.
- **States:** default, hover, focus, disabled.
- **Tokens:** `map-control.*`, `icon.size.lg`.
- **Accessibility:** each control has an Arabic `aria-label`; controls are reachable and ordered logically; the map has a non-map alternative (asset list/panel).
- **RTL:** cluster position and button order follow RTL; the map is never mirrored.
- **Do:** group related map controls and keep them off markers.
- **Don't:** rely on hover-only affordances.

## 14. Asset Marker

- **Purpose:** show an asset location on the map.
- **Implementation:** Leaflet marker with `divIcon` styled from tokens (see [TDR-006](../tdrs/TDR-006-maps.md)).
- **Variants:** default, selected, cluster, unavailable/disabled.
- **Tokens:** `asset-marker.*`, `map.*`.
- **Accessibility:** markers have accessible names; the same assets are available in a list/panel; selected state uses shape/outline plus color.
- **RTL:** never mirror marker position or coordinate order; only UI labels mirror.
- **Do:** keep markers above quiet land/water fills.
- **Don't:** use color alone for selected/unavailable state.

## 15. Link

- **Purpose:** navigation and inline references.
- **Component:** `Anchor`.
- **States:** default, hover, focus, visited (same as default unless a future decision adds one).
- **Tokens:** `link.*`, `text.link`.
- **Accessibility:** descriptive text; underline on hover/focus; external links name the destination.
- **RTL:** text flows RTL; URLs isolated `dir="ltr"`.
- **Do:** keep link text meaningful out of context.
- **Don't:** use a link for an action that changes server state (use Button).

## 16. Alert / InlineError

- **Purpose:** persistent info or inline form errors.
- **Variants:** info, success, warning, danger.
- **Tokens:** `status.*`, `background.surface`, `radius.md`.
- **Accessibility:** `role="alert"` for errors, `role="status"` for info; icon + text.
- **RTL:** icon on the start side.
- **Do:** use for blocking errors and form-level messages.
- **Don't:** duplicate the same message in both Alert and Toast.

## 17. App Shell / Sidebar / NavItem

- **Purpose:** application frame and navigation.
- **Component:** `AppShell`, `NavLink`.
- **States:** default, hover, active, focus, collapsed.
- **Tokens:** `nav.*`, `z.sticky`, `background.*`.
- **Accessibility:** semantic `nav`, current page marked `aria-current`, keyboard operable, skip link to content.
- **RTL:** sidebar on the start side; the active indicator on the start edge; collapse control mirrors.
- **Do:** show the current section clearly with text + indicator.
- **Don't:** use icons alone for navigation without labels.

## 18. Pagination

- **Purpose:** move through paged tables/lists.
- **Component:** `Pagination`.
- **States:** default, active, disabled, focus.
- **Tokens:** `pagination.*`, `control.height.sm`.
- **Accessibility:** `aria-current="page"`, labeled nav, previous/next have Arabic labels.
- **RTL:** order and arrow direction follow RTL.
- **Do:** show total pages/count where useful.
- **Don't:** use pagination for fewer items than one page.

## 19. Empty / Loading

- **Purpose:** communicate no data or in-progress state.
- **Components:** `Center`, `Loader`, `Skeleton`.
- **Tokens:** `empty.icon.color`, `text.muted`, `loading.overlay`, `space.*`.
- **Accessibility:** loading has a text status; skeletons are `aria-hidden`; empty state offers a clear next action.
- **RTL:** text centered/start-aligned per layout; no mirrored meaning.
- **Do:** pair an empty state with a primary action (e.g. create/register).
- **Don't:** show an endless spinner without a timeout/error path.
