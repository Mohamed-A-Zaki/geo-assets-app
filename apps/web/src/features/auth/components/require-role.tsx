import type { UserRole } from '@geo/shared-types';
import { Button, Center, Stack, Text, Title } from '@mantine/core';
import type { ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Link } from 'react-router-dom';
import { useSession } from '../api/use-session';

interface RequireRoleProps {
  role: UserRole;
  children: ReactNode;
}

export function RequireRole({ role, children }: RequireRoleProps) {
  const { t } = useTranslation();
  const { user } = useSession();

  if (user?.role !== role) {
    return (
      <Center mih="50vh">
        <Stack align="center" gap="sm">
          <Title order={2}>{t('accounts.notAllowed.title')}</Title>
          <Text c="dimmed" ta="center">
            {t('accounts.notAllowed.description')}
          </Text>
          <Button component={Link} to="/" variant="light">
            {t('accounts.notAllowed.back')}
          </Button>
        </Stack>
      </Center>
    );
  }

  return <>{children}</>;
}
