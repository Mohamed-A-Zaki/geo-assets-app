import { useDirection } from '@mantine/core';
import { act, render, screen, waitFor } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import i18n from '@/shared/i18n';
import { AppProviders } from '@/app/providers';

const COLOR_SCHEME_KEY = 'mantine-color-scheme-value';

function DirectionProbe() {
  const { dir } = useDirection();
  return <output data-testid="direction">{dir}</output>;
}

function renderProviders() {
  return render(
    <AppProviders>
      <DirectionProbe />
    </AppProviders>,
  );
}

function mockPreferredColorScheme(scheme: 'light' | 'dark') {
  Object.defineProperty(window, 'matchMedia', {
    writable: true,
    value: (query: string) => ({
      matches: scheme === 'dark' && query.includes('prefers-color-scheme: dark'),
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn(),
    }),
  });
}

function expectComputedScheme(scheme: 'light' | 'dark') {
  return waitFor(() =>
    expect(document.documentElement.getAttribute('data-mantine-color-scheme')).toBe(scheme),
  );
}

describe('AppProviders', () => {
  beforeEach(async () => {
    localStorage.clear();
    document.documentElement.lang = 'ar';
    document.documentElement.dir = 'rtl';
    document.documentElement.removeAttribute('data-mantine-color-scheme');
    mockPreferredColorScheme('light');
    await i18n.changeLanguage('ar');
  });

  it('starts in Arabic RTL and sets the document attributes', async () => {
    renderProviders();

    await waitFor(() => expect(document.documentElement.lang).toBe('ar'));
    expect(document.documentElement.dir).toBe('rtl');
    expect(screen.getByTestId('direction')).toHaveTextContent('rtl');
  });

  it('switches the document and Mantine direction to LTR when the language changes', async () => {
    renderProviders();

    await act(async () => {
      await i18n.changeLanguage('en');
    });

    await waitFor(() => expect(document.documentElement.lang).toBe('en'));
    expect(document.documentElement.dir).toBe('ltr');
    expect(screen.getByTestId('direction')).toHaveTextContent('ltr');
  });

  it('follows the OS dark scheme when no theme is stored', async () => {
    mockPreferredColorScheme('dark');

    renderProviders();

    await expectComputedScheme('dark');
  });

  it('keeps an explicitly chosen dark theme after a remount', async () => {
    mockPreferredColorScheme('light');
    localStorage.setItem(COLOR_SCHEME_KEY, 'dark');

    const first = renderProviders();
    await expectComputedScheme('dark');

    first.unmount();
    renderProviders();
    await expectComputedScheme('dark');
  });

  it('keeps an explicitly chosen light theme when the OS is dark', async () => {
    mockPreferredColorScheme('dark');
    localStorage.setItem(COLOR_SCHEME_KEY, 'light');

    renderProviders();

    await expectComputedScheme('light');
  });

  it('lets an auto theme follow the OS', async () => {
    mockPreferredColorScheme('dark');
    localStorage.setItem(COLOR_SCHEME_KEY, 'auto');

    renderProviders();

    await expectComputedScheme('dark');
  });
});
