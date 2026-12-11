import type { AuthUser } from '@geo/shared-types';
import { MantineProvider } from '@mantine/core';
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import {
  RouterProvider,
  createMemoryRouter,
  useLocation,
  type RouteObject,
} from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiClientError } from '@/shared/api/http-client';
import i18n from '@/shared/i18n';
import { useAuthStore } from '@/shared/stores/auth-store';
import * as authApi from '../api/auth-api';
import { RequireAuth, SIGN_IN_PATH } from '../components/require-auth';
import { signInRoute } from '../routes';

vi.mock('../api/auth-api');

const admin: AuthUser = {
  id: 'user-1',
  email: 'admin@example.com',
  role: 'system_admin',
  status: 'active',
  language: 'ar',
};

function LocationProbe() {
  const location = useLocation();
  return <output data-testid="location">{`${location.pathname}${location.search}`}</output>;
}

const testRoutes: RouteObject[] = [
  signInRoute,
  {
    element: <RequireAuth />,
    children: [
      { path: '/', element: <p>Home page</p> },
      {
        path: '/dashboard',
        element: (
          <>
            <p>Dashboard page</p>
            <LocationProbe />
          </>
        ),
      },
    ],
  },
];

function renderApp(initialEntries: string[] = [SIGN_IN_PATH]) {
  const router = createMemoryRouter(testRoutes, { initialEntries });

  return render(
    <MantineProvider>
      <RouterProvider router={router} />
    </MantineProvider>,
  );
}

async function fillCredentials(email = admin.email, password = 'password123') {
  const user = userEvent.setup();
  await user.type(screen.getByLabelText(/البريد الإلكتروني/), email);
  await user.type(screen.getByLabelText(/كلمة المرور/), password);
  return user;
}

describe('Sign-in page', () => {
  beforeEach(async () => {
    vi.resetAllMocks();
    localStorage.clear();
    await i18n.changeLanguage('ar');
    useAuthStore.setState({ user: null, status: 'anonymous' });
  });

  it('renders Arabic by default and switches the labels and direction to English', async () => {
    renderApp();

    expect(await screen.findByLabelText(/البريد الإلكتروني/)).toBeInTheDocument();
    expect(screen.getByLabelText(/كلمة المرور/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'تسجيل الدخول' })).toBeInTheDocument();
    expect(i18n.dir()).toBe('rtl');

    const user = userEvent.setup();
    await user.click(screen.getByText('الإنجليزية'));

    expect(await screen.findByLabelText(/Email/)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Sign in' })).toBeInTheDocument();
    expect(i18n.language).toBe('en');
    expect(i18n.dir()).toBe('ltr');
  });

  it('blocks an empty submission with visible field errors', async () => {
    renderApp();

    const user = userEvent.setup();
    await user.click(await screen.findByRole('button', { name: 'تسجيل الدخول' }));

    expect(await screen.findByText('أدخل بريدك الإلكتروني')).toBeInTheDocument();
    expect(screen.getByText('أدخل كلمة المرور')).toBeInTheDocument();
    expect(authApi.signIn).not.toHaveBeenCalled();
  });

  it('shows a generic error and stays on the page for invalid credentials', async () => {
    vi.mocked(authApi.signIn).mockRejectedValue(
      new ApiClientError('Invalid email or password', {
        code: 'INVALID_CREDENTIALS',
        status: 401,
      }),
    );
    renderApp();

    const user = await fillCredentials(admin.email, 'wrong-password');
    await user.click(screen.getByRole('button', { name: 'تسجيل الدخول' }));

    expect(await screen.findByRole('alert')).toHaveTextContent(
      'البريد الإلكتروني أو كلمة المرور غير صحيحة',
    );
    expect(screen.getByLabelText(/البريد الإلكتروني/)).toBeInTheDocument();
    expect(authApi.signIn).toHaveBeenCalledWith({
      email: admin.email,
      password: 'wrong-password',
    });
    expect(useAuthStore.getState()).toMatchObject({ user: null, status: 'anonymous' });
  });

  it('navigates to the attempted path after a successful sign-in', async () => {
    vi.mocked(authApi.signIn).mockResolvedValue(admin);
    renderApp([`${SIGN_IN_PATH}?redirect=%2Fdashboard%3Fstatus%3Dgood`]);

    const user = await fillCredentials();
    await user.click(screen.getByRole('button', { name: 'تسجيل الدخول' }));

    expect(await screen.findByText('Dashboard page')).toBeInTheDocument();
    expect(screen.getByTestId('location')).toHaveTextContent('/dashboard?status=good');
  });

  it('redirects an authenticated user from /sign-in to home', async () => {
    useAuthStore.getState().setUser(admin);
    renderApp();

    expect(await screen.findByText('Home page')).toBeInTheDocument();
    expect(screen.queryByLabelText(/البريد الإلكتروني/)).not.toBeInTheDocument();
    expect(authApi.getMe).not.toHaveBeenCalled();
  });

  it('sends an anonymous protected route to sign-in and returns home after sign-in', async () => {
    vi.mocked(authApi.signIn).mockResolvedValue(admin);
    renderApp(['/']);

    expect(await screen.findByLabelText(/البريد الإلكتروني/)).toBeInTheDocument();

    const user = await fillCredentials();
    await user.click(screen.getByRole('button', { name: 'تسجيل الدخول' }));

    expect(await screen.findByText('Home page')).toBeInTheDocument();
    expect(screen.queryByLabelText(/البريد الإلكتروني/)).not.toBeInTheDocument();
  });
});
