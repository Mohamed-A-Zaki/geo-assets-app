import type { AuthUser } from '@geo/shared-types';
import { MantineProvider } from '@mantine/core';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiClientError } from '@/shared/api/http-client';
import i18n from '@/shared/i18n';
import { useAuthStore } from '@/shared/stores/auth-store';
import * as authApi from '../api/auth-api';
import { UserMenu } from '../components/user-menu';

vi.mock('../api/auth-api');

const admin: AuthUser = {
  id: 'user-1',
  email: 'admin@example.com',
  role: 'system_admin',
  status: 'active',
  language: 'ar',
};

const viewer: AuthUser = {
  ...admin,
  id: 'user-2',
  email: 'viewer@example.com',
  role: 'viewer',
};

function LocationProbe() {
  const location = useLocation();
  return <output data-testid="location">{location.pathname}</output>;
}

function renderMenu() {
  return render(
    <MantineProvider env="test">
      <MemoryRouter initialEntries={['/']}>
        <Routes>
          <Route path="/" element={<UserMenu />} />
          <Route
            path="/sign-in"
            element={
              <>
                <p>Sign in page</p>
                <LocationProbe />
              </>
            }
          />
        </Routes>
      </MemoryRouter>
    </MantineProvider>,
  );
}

async function openMenu(label = 'فتح قائمة الحساب') {
  const user = userEvent.setup();
  await user.click(screen.getByRole('button', { name: label }));
  return user;
}

describe('User menu', () => {
  beforeEach(async () => {
    vi.resetAllMocks();
    localStorage.clear();
    await i18n.changeLanguage('ar');
    useAuthStore.setState({ user: admin, status: 'authenticated' });
  });

  it('shows the signed-in email and localized System Admin role', async () => {
    renderMenu();

    expect(screen.getByText(admin.email)).toBeInTheDocument();
    expect(screen.getByText('مسؤول النظام')).toBeInTheDocument();

    await openMenu();

    expect(await screen.findByRole('menuitem', { name: 'تسجيل الخروج' })).toBeInTheDocument();
  });

  it('shows the localized Viewer role and no account-management controls', async () => {
    useAuthStore.setState({ user: viewer, status: 'authenticated' });
    renderMenu();

    expect(screen.getByText(viewer.email)).toBeInTheDocument();
    expect(screen.getByText('مشاهد')).toBeInTheDocument();

    await openMenu();

    expect(await screen.findAllByRole('menuitem')).toHaveLength(1);
    expect(await screen.findByRole('menuitem', { name: 'تسجيل الخروج' })).toBeInTheDocument();
  });

  it('translates the menu labels in English', async () => {
    await i18n.changeLanguage('en');
    renderMenu();

    expect(screen.getByText('System Admin')).toBeInTheDocument();

    await openMenu('Open account menu');

    expect(await screen.findByRole('menuitem', { name: 'Sign out' })).toBeInTheDocument();
  });

  it('clears the session and redirects to sign-in after a successful sign-out', async () => {
    vi.mocked(authApi.signOut).mockResolvedValue(undefined);
    renderMenu();

    const user = await openMenu();
    await user.click(await screen.findByRole('menuitem', { name: 'تسجيل الخروج' }));

    expect(await screen.findByText('Sign in page')).toBeInTheDocument();
    expect(screen.getByTestId('location')).toHaveTextContent('/sign-in');
    expect(authApi.signOut).toHaveBeenCalledTimes(1);
    expect(useAuthStore.getState()).toMatchObject({ user: null, status: 'anonymous' });
  });

  it('keeps the session and shows a retry error when sign-out fails', async () => {
    vi.mocked(authApi.signOut).mockRejectedValue(
      new ApiClientError('Sign-out failed', { code: 'HTTP_ERROR', status: 500 }),
    );
    renderMenu();

    const user = await openMenu();
    await user.click(await screen.findByRole('menuitem', { name: 'تسجيل الخروج' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'تعذر تسجيل الخروج. حاول مرة أخرى.',
    );
    expect(useAuthStore.getState()).toMatchObject({ user: admin, status: 'authenticated' });
  });

  it('opens, navigates, and activates the sign-out item with the keyboard', async () => {
    vi.mocked(authApi.signOut).mockResolvedValue(undefined);
    renderMenu();

    const user = userEvent.setup();
    await user.tab();

    expect(screen.getByRole('button', { name: 'فتح قائمة الحساب' })).toHaveFocus();

    await user.keyboard('{Enter}');

    const signOutItem = await screen.findByRole('menuitem', { name: 'تسجيل الخروج' });
    await user.keyboard('{ArrowDown}');
    expect(signOutItem).toHaveFocus();

    await user.keyboard('{Enter}');

    expect(await screen.findByText('Sign in page')).toBeInTheDocument();
    expect(useAuthStore.getState()).toMatchObject({ user: null, status: 'anonymous' });
  });
});
