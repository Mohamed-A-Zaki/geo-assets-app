import { render, screen } from '@testing-library/react';
import { tokens } from '@geo/design-system';
import { MemoryRouter } from 'react-router-dom';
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

describe('web smoke', () => {
  it('renders the GeoAssets home heading inside RTL Mantine', () => {
    renderHome();

    expect(screen.getByRole('heading', { name: 'GeoAssets' })).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute('dir', 'rtl');
  });

  it('exposes the Meridian tokens as --geo-* variables', () => {
    renderHome();

    const root = getComputedStyle(document.documentElement);

    expect(root.getPropertyValue('--geo-color-brand-deep-teal').trim()).toBe(
      tokens.colors.brand.deepTeal,
    );
    expect(root.getPropertyValue('--geo-color-surface').trim()).toBe(
      tokens.colors.neutral.surface,
    );
    expect(root.getPropertyValue('--geo-space-4').trim()).toBe('1rem');
    expect(document.documentElement).toHaveAttribute('data-mantine-color-scheme', 'light');
  });

  it('maps accent to Signal Blue and amber to Amber', () => {
    expect(tokens.colorScales.accent[6]).toBe(tokens.colors.brand.signalBlue);
    expect(tokens.colorScales.amber[6]).toBe(tokens.colors.brand.amber);
  });
});
