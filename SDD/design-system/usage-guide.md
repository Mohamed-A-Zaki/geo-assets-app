# Usage guide (one page)

Quick reference for building GeoAssets screens with Mantine + Tailwind. The theme is the single value source ([tokens.md](tokens.md)); components come from Mantine ([components.md](components.md)).

## Do

- Use Mantine components directly: `import { Button, TextInput, Card, Table } from '@mantine/core';`
- Use Mantine theme keys: `color="blue"`, `radius="md"`, `size="md"`, `variant="filled"|"default"|"subtle"`.
- Use Tailwind for layout and spacing: `flex`, `grid`, `gap-md`, `p-lg`, `mx-auto max-w-md`.
- Use logical utilities for RTL: `ms-*`, `me-*`, `ps-*`, `pe-*`, `text-start`, `border-s`.
- Use `@mantine/form` for forms and show Arabic validation messages.
- Show every state: default, hover, focus, disabled, loading, error, empty.

## Don't

- Don't create wrapper components or a second component library ([DS-043](README.md#ds-043)).
- Don't add `--geo-*` tokens or a token-generation script ([DS-040](README.md#ds-040)).
- Don't hard-code hex colors, pixel spacing, or shadows; use theme keys/utilities.
- Don't remove the focus ring or use color alone to convey meaning.
- Don't use `left`/`right`/`ml-*` in product UI.

## Common snippets

Primary action:

```tsx
<Button color="blue" radius="md">
  حفظ
</Button>
```

Labeled input with error:

```tsx
<TextInput
  label="اسم المؤسسة"
  placeholder="اكتب الاسم"
  error={errors.name}
  withAsterisk
/>
```

Card section on a page:

```tsx
<Card withBorder radius="lg" shadow="sm" p="lg">
  <Stack gap="md">{/* content */}</Stack>
</Card>
```

Page container:

```tsx
<Container size="md" py="xl">{/* content */}</Container>
```

Icon-only button (Arabic label required):

```tsx
<ActionIcon aria-label="حذف">
  <IconTrash size={18} />
</ActionIcon>
```

Technical value in Arabic text:

```tsx
<span dir="ltr" className="font-mono">30.0444, 31.2357</span>
```

## Checklist before PR

- [ ] Uses Mantine components, not wrappers.
- [ ] No raw colors/spacing/shadows.
- [ ] RTL logical utilities; no `left`/`right` in RTL layout.
- [ ] Focus visible; labels present; errors announced.
- [ ] Tajawal loads from the bundle (no Google Fonts request).
- [ ] Light default; dark still renders correctly.
