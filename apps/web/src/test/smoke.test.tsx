import { DirectionProvider, Button, MantineProvider, Modal, Table, TextInput } from '@mantine/core';
import { cssVariablesResolver, theme, tokens } from '@geo/design-system';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import type { ReactNode } from 'react';
import { describe, expect, it } from 'vitest';
import { HomePage } from '@/app/home-page';
import { AppProviders } from '@/app/providers';

function renderHome() {
  return render(
    <AppProviders>
      <MemoryRouter initialEntries={['/']}>
        <HomePage />
      </MemoryRouter>
    </AppProviders>,
  );
}

function renderWithTheme(ui: ReactNode) {
  return render(
    <DirectionProvider initialDirection="rtl">
      <MantineProvider theme={theme} cssVariablesResolver={cssVariablesResolver} defaultColorScheme="light">
        {ui}
      </MantineProvider>
    </DirectionProvider>,
  );
}

describe('web smoke', () => {
  it('renders the GeoAssets home heading inside RTL Mantine', () => {
    renderHome();

    expect(screen.getByRole('heading', { name: 'GeoAssets' })).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute('dir', 'rtl');
  });

  it('uses the approved primary color and ten-step scale', () => {
    expect(theme.primaryColor).toBe('primary');
    expect(theme.primaryShade).toEqual({ light: 8, dark: 6 });
    expect(theme.colors?.primary).toHaveLength(10);
    expect(theme.colors?.primary?.[8]).toBe('#1E40AF');
    expect(theme.colors?.primary?.[6]).toBe('#2563EB');
    // The 950 step stays out of the Mantine tuple (CSS variable only).
    expect(theme.colors?.primary).not.toContain('#172554');
  });

  it('resolves the semantic action tokens per color scheme', () => {
    expect(tokens.semanticColors.light.action.primary.bg).toBe('#1E40AF');
    expect(tokens.semanticColors.dark.action.primary.bg).toBe('#2563EB');
    expect(tokens.cssVariables.light['--geo-color-action-primary-bg']).toBe('#1E40AF');
    expect(tokens.cssVariables.dark['--geo-color-action-primary-bg']).toBe('#2563EB');
    expect(tokens.cssVariables.shared['--geo-color-primary-950']).toBe('#172554');
    expect(tokens.cssVariables.shared).not.toHaveProperty('--geo-color-brand-deep-teal');
    expect(tokens.cssVariables.light).not.toHaveProperty('--geo-color-brand-deep-teal');
  });

  it('applies the compact component defaults from the theme', () => {
    const { container } = renderWithTheme(
      <>
        <Button>Save</Button>
        <TextInput label="Name" />
        <Table>
          <Table.Tbody>
            <Table.Tr>
              <Table.Td>cell</Table.Td>
            </Table.Tr>
          </Table.Tbody>
        </Table>
      </>,
    );

    const button = screen.getByRole('button', { name: 'Save' });
    const input = screen.getByRole('textbox', { name: 'Name' });
    const cell = container.querySelector('td');

    expect(button.style.height).toBe('32px');
    expect(button.style.borderRadius).toBe('4px');
    expect(input.style.height).toBe('32px');
    expect(cell?.style.height).toBe('32px');
  });

  it('gives the modal a 560px default width', () => {
    renderWithTheme(
      <Modal opened onClose={() => undefined} title="New category">
        <span>body</span>
      </Modal>,
    );

    const dialog = screen.getByRole('dialog');
    expect(dialog.style.maxWidth).toBe('560px');
  });

  it('exposes the approved --geo-* variables on the root', () => {
    renderHome();

    const root = getComputedStyle(document.documentElement);

    expect(root.getPropertyValue('--geo-color-primary-800').trim()).toBe('#1E40AF');
    expect(root.getPropertyValue('--geo-color-action-primary-bg').trim()).toBe('#1E40AF');
    expect(root.getPropertyValue('--geo-space-4').trim()).toBe('16px');
    expect(root.getPropertyValue('--geo-color-brand-deep-teal').trim()).toBe('');
    expect(document.documentElement).toHaveAttribute('data-mantine-color-scheme', 'light');
  });
});
