# TDR-005: Use Mantine components with Tailwind CSS for the UI

- **Status:** Approved
- **Date:** 2026-12-10
- **Related:** [PRD-003](../prds/PRD-003-arabic-default-bilingual-interface.md), [PRD-004](../prds/PRD-004-responsive-web-capacity.md), [TDR-004](TDR-004-react-vite-spa.md)

## Context
The UI must be bilingual with RTL support, accessible, and consistent across desktop and mobile. The current code uses Mantine for components and Tailwind for utility styling, and the design system defines tokens for both.

## Options offered and your choice
**Assumption:** Mantine + Tailwind CSS is part of the reused current stack. Assumed default, confirmed by the user in the summary.

## Decision
Use Mantine for accessible components (inputs, modals, notifications, tables) and Tailwind CSS for layout and utility styling. Design tokens from `SDD/design-system/` feed both the Mantine theme and the Tailwind configuration.

## Options considered
### Option A: Mantine + Tailwind (chosen)
- Pros: accessible components; flexible styling; existing code and tokens.
- Cons: two styling layers to keep consistent.
### Option B: Mantine only
- Pros: one styling model.
- Cons: slower custom layout work; discards existing Tailwind usage.
### Option C: Tailwind + headless components
- Pros: full control.
- Cons: rebuilds accessible components that Mantine already provides.

## Consequences
- Positive: fast, accessible UI with a shared token source.
- Negative / trade-offs we accept: contributors must know both layers and when to use each.
- Follow-ups: token integration is handled by the design system step.

## Verification
The app renders in Arabic (RTL) and English with consistent spacing and color from the design tokens, and keyboard navigation works on core forms.

## Revisit when
The two styling layers cause persistent duplication or conflicting overrides.
