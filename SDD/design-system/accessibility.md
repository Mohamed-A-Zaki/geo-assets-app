# Accessibility

Target: **WCAG 2.2 Level AA** ([DS-022](README.md#ds-022), [DS-045](README.md#ds-045)). Mantine supplies accessible primitives; the app must keep them intact and verify contrast.

## Requirements

- **Contrast:** text ≥ 4.5:1, large text ≥ 3:1, UI components/borders/focus ≥ 3:1. Verify Mantine pairs at implementation; the primary filled shade is chosen for AA ([tokens.md](tokens.md)). Prefer Mantine `blue` shade 8 (`bg-blue-800`) for normal blue text on light surfaces.
- **Keyboard:** every interactive element reachable and operable by keyboard; logical focus order; no keyboard trap. Mantine handles focus trapping in modals/drawers.
- **Focus:** keep Mantine's visible focus ring; never remove it. Focus must not be indicated by color alone.
- **Forms:** visible labels; programmatic label association; errors linked to the field and announced; error text in Arabic; required fields marked; success/error announced via a live region.
- **Targets:** aim for ≥ 44px touch targets on primary actions; never below 24px. Use Mantine `sm`/`md` sizes.
- **Semantics:** one `h1` per page, ordered headings, landmark regions (`main`, `nav`), meaningful Arabic link text.
- **Images/icons:** meaningful images need Arabic `alt`; decorative icons are `aria-hidden`; icon-only buttons need an Arabic `aria-label`.
- **Status and errors:** never color-only; pair with text and/or icon.
- **Zoom/reflow:** usable at 200% zoom and 320px width without loss of content; horizontal scrolling is acceptable only for data tables/map.
- **Motion:** honor `prefers-reduced-motion` ([motion.md](motion.md)).
- **Language:** `html lang="ar" dir="rtl"`; set `dir="ltr"` on technical values ([rtl-and-i18n.md](rtl-and-i18n.md)).

## Design-time checklist

- [ ] Contrast verified for text, borders, icons, and focus on each surface.
- [ ] Focus ring visible on all interactive elements.
- [ ] Every input has a visible label and an error path.
- [ ] Icon-only buttons have Arabic `aria-label`s.
- [ ] Status uses text + color, not color alone.
- [ ] Keyboard path works for every flow (register, edit, delete).
- [ ] Empty/loading/error states are announced and clear.

## Do / Don't

- Do use Mantine's accessible components instead of hand-rolled widgets.
- Do test with keyboard and a screen reader (Arabic).
- Don't remove outlines or rely on hover alone.
- Don't use placeholder text as a label.
