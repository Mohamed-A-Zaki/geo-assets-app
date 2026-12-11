import type { AuthUser } from '@geo/shared-types';
import { MantineProvider } from '@mantine/core';
import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { MemoryRouter, Route, Routes, useLocation } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import '@/shared/i18n';
import { useAuthStore } from '@/shared/stores/auth-store';
import { ApiClientError } from '@/shared/api/http-client';
import { RequireAuth, buildSignInPath, getSignInRedirectPath } from '../components/require-auth';
import { useSession } from '../api/use-session';
import * as authApi from '../api/auth-api';

vi.mock('../api/auth-api');

const admin: AuthUser = {
  id: 'user-1',
  email: 'admin@example.com',
  role: 'system_admin',
  status: 'active',
  language: 'ar',
};

function unauthorized(): ApiClientError {
  return new ApiClientError('The session is invalid', {
    code: 'INVALID_SESSION',
    status: 401,
  });
}

function LocationProbe() {
  const location = useLocation();
  return <output data-testid="location">{`${location.pathname}${location.search}`}</output>;
}

function renderProtectedApp(path = '/dashboard') {
  return render(
    <MantineProvider>
      <MemoryRouter initialEntries={[path]}>
        <Routes>
          <Route element={<RequireAuth />}>
            <Route path="/dashboard" element={<p>Protected dashboard</p>} />
          </Route>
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

function SessionActions() {
  const { user, status, signIn, signOut } = useSession();
  const [error, setError] = useState('');

  return (
    <>
      <output data-testid="session">{`${status}:${user?.email ?? 'none'}`}</output>
      <output data-testid="error">{error}</output>
      <button
        type="button"
        onClick={() => {
          void signIn({ email: admin.email, password: 'password123' }).catch((caught: unknown) => {
            setError(caught instanceof Error ? caught.message : 'Sign-in failed');
          });
        }}
      >
        Sign in
      </button>
      <button
        type="button"
        onClick={() => {
          void signOut().catch((caught: unknown) => {
            setError(caught instanceof Error ? caught.message : 'Sign-out failed');
          });
        }}
      >
        Sign out
      </button>
    </>
  );
}

describe('RequireAuth and useSession', () => {
  beforeEach(() => {
    vi.resetAllMocks();
    useAuthStore.setState({ user: null, status: 'loading' });
  });

  it('refreshes once and renders the protected route after a 401 from GET /auth/me', async () => {
    vi.mocked(authApi.getMe)
      .mockRejectedValueOnce(unauthorized())
      .mockResolvedValueOnce(admin);
    vi.mocked(authApi.refresh).mockResolvedValue(admin);

    renderProtectedApp();

    expect(await screen.findByText('Protected dashboard')).toBeInTheDocument();
    expect(authApi.getMe).toHaveBeenCalledTimes(2);
    expect(authApi.refresh).toHaveBeenCalledTimes(1);
    expect(useAuthStore.getState()).toMatchObject({ user: admin, status: 'authenticated' });
  });

  it('redirects an anonymous visitor to sign-in with the attempted path', async () => {
    vi.mocked(authApi.getMe).mockRejectedValue(unauthorized());
    vi.mocked(authApi.refresh).mockRejectedValue(unauthorized());

    renderProtectedApp('/dashboard?status=good');

    expect(await screen.findByText('Sign in page')).toBeInTheDocument();
    expect(screen.queryByText('Protected dashboard')).not.toBeInTheDocument();
    expect(screen.getByTestId('location')).toHaveTextContent(
      '/sign-in?redirect=%2Fdashboard%3Fstatus%3Dgood',
    );
    expect(useAuthStore.getState()).toMatchObject({ user: null, status: 'anonymous' });
  });

  it('renders an authenticated child without loading the session again', () => {
    useAuthStore.getState().setUser(admin);

    renderProtectedApp();

    expect(screen.getByText('Protected dashboard')).toBeInTheDocument();
    expect(authApi.getMe).not.toHaveBeenCalled();
  });

  it('authenticates after a successful sign-in', async () => {
    useAuthStore.getState().clear();
    vi.mocked(authApi.signIn).mockResolvedValue(admin);
    const user = userEvent.setup();

    render(<SessionActions />);
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    expect(await screen.findByTestId('session')).toHaveTextContent(`authenticated:${admin.email}`);
    expect(useAuthStore.getState()).toMatchObject({ user: admin, status: 'authenticated' });
  });

  it('stays anonymous and exposes the error after a failed sign-in', async () => {
    useAuthStore.getState().clear();
    vi.mocked(authApi.signIn).mockRejectedValue(
      new ApiClientError('Invalid email or password', {
        code: 'INVALID_CREDENTIALS',
        status: 401,
      }),
    );
    const user = userEvent.setup();

    render(<SessionActions />);
    await user.click(screen.getByRole('button', { name: 'Sign in' }));

    await waitFor(() =>
      expect(screen.getByTestId('error')).toHaveTextContent('Invalid email or password'),
    );
    expect(screen.getByTestId('session')).toHaveTextContent('anonymous:none');
    expect(useAuthStore.getState()).toMatchObject({ user: null, status: 'anonymous' });
  });

  it('clears the session after a successful sign-out', async () => {
    useAuthStore.getState().setUser(admin);
    vi.mocked(authApi.signOut).mockResolvedValue(undefined);
    const user = userEvent.setup();

    render(<SessionActions />);
    await user.click(screen.getByRole('button', { name: 'Sign out' }));

    expect(await screen.findByTestId('session')).toHaveTextContent('anonymous:none');
    expect(useAuthStore.getState()).toMatchObject({ user: null, status: 'anonymous' });
  });

  it('keeps the session when sign-out fails', async () => {
    useAuthStore.getState().setUser(admin);
    vi.mocked(authApi.signOut).mockRejectedValue(
      new ApiClientError('Sign-out failed', { code: 'HTTP_ERROR', status: 500 }),
    );
    const user = userEvent.setup();

    render(<SessionActions />);
    await user.click(screen.getByRole('button', { name: 'Sign out' }));

    await waitFor(() => expect(screen.getByTestId('error')).toHaveTextContent('Sign-out failed'));
    expect(screen.getByTestId('session')).toHaveTextContent(`authenticated:${admin.email}`);
  });

  it('round-trips the sign-in redirect through the route helpers', () => {
    const path = buildSignInPath('/dashboard?status=good');

    expect(path).toBe('/sign-in?redirect=%2Fdashboard%3Fstatus%3Dgood');
    expect(getSignInRedirectPath(path.slice(path.indexOf('?')))).toBe('/dashboard?status=good');
    expect(getSignInRedirectPath('?redirect=//evil.example')).toBe('/');
  });
});
