import { Center, Loader, Stack, Text } from '@mantine/core';
import { useTranslation } from 'react-i18next';
import { Navigate, Outlet, useLocation } from 'react-router-dom';
import { useSession } from '../api/use-session';

export const SIGN_IN_PATH = '/sign-in';

function isSafeInternalPath(path: string | null): path is string {
  return Boolean(path && path.startsWith('/') && !path.startsWith('//'));
}

export function buildSignInPath(attemptedPath: string): string {
  const safePath = isSafeInternalPath(attemptedPath) ? attemptedPath : '/';
  return `${SIGN_IN_PATH}?redirect=${encodeURIComponent(safePath)}`;
}

export function getSignInRedirectPath(search: string, fallback = '/'): string {
  const redirect = new URLSearchParams(search).get('redirect');
  return isSafeInternalPath(redirect) ? redirect : fallback;
}

export function RequireAuth() {
  const { t } = useTranslation();
  const location = useLocation();
  const { status } = useSession();

  if (status === 'loading') {
    return (
      <Center mih="50vh" role="status" aria-live="polite">
        <Stack align="center" gap="sm">
          <Loader />
          <Text c="dimmed">{t('common.loading')}</Text>
        </Stack>
      </Center>
    );
  }

  if (status === 'anonymous') {
    const attemptedPath = `${location.pathname}${location.search}${location.hash}`;
    return <Navigate to={buildSignInPath(attemptedPath)} replace />;
  }

  return <Outlet />;
}
