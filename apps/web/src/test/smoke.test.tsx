import { DirectionProvider, MantineProvider } from '@mantine/core';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { theme } from '@geo/design-system';
import { render, screen } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { describe, expect, it } from 'vitest';
import { RegisterPage } from '@/features/organizations';

describe('web test smoke', () => {
  it('renders the Arabic registration heading inside RTL Mantine', () => {
    render(
      <DirectionProvider initialDirection="rtl">
        <MantineProvider theme={theme}>
          <QueryClientProvider client={new QueryClient()}>
            <MemoryRouter initialEntries={['/register']}>
              <RegisterPage />
            </MemoryRouter>
          </QueryClientProvider>
        </MantineProvider>
      </DirectionProvider>,
    );

    expect(screen.getByRole('heading', { name: 'تسجيل مؤسسة' })).toBeInTheDocument();
    expect(document.documentElement).toHaveAttribute('dir', 'rtl');
  });
});
