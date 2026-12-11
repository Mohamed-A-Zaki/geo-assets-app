import { Center, Loader, Stack, Text } from '@mantine/core';
import { useTranslation } from 'react-i18next';
import { Navigate, type RouteObject } from 'react-router-dom';
import { useSession } from './api/use-session';
import { RequireRole } from './components/require-role';
import { SIGN_IN_PATH } from './components/require-auth';
import { AccountsPage } from './pages/accounts-page';
import { SignInPage } from './pages/sign-in-page';

export const ACCOUNTS_PATH = '/accounts';

function SignInRoute() {
  const { t } = useTranslation();
  const { status } = useSession();

  if (status === 'loading') {
    return (
      <Center mih="100vh" role="status" aria-live="polite">
        <Stack align="center" gap="sm">
          <Loader />
          <Text c="dimmed">{t('common.loading')}</Text>
        </Stack>
      </Center>
    );
  }

  if (status === 'authenticated') {
    return <Navigate to="/" replace />;
  }

  return <SignInPage />;
}

export const signInRoute: RouteObject = {
  path: SIGN_IN_PATH,
  element: <SignInRoute />,
};

export const accountsRoute: RouteObject = {
  path: ACCOUNTS_PATH,
  element: (
    <RequireRole role="system_admin">
      <AccountsPage />
    </RequireRole>
  ),
};
