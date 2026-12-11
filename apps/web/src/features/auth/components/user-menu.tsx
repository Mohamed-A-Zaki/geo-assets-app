import { Avatar, Box, Menu, Text, UnstyledButton } from '@mantine/core';
import { useState, type SVGProps } from 'react';
import { useTranslation } from 'react-i18next';
import { useNavigate } from 'react-router-dom';
import { useSession } from '../api/use-session';
import { SIGN_IN_PATH } from './require-auth';

function IconChevronDown(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={16}
      height={16}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="m6 9 6 6 6-6" />
    </svg>
  );
}

function IconLogout(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={18}
      height={18}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
      <path d="m16 17 5-5-5-5" />
      <path d="M21 12H9" />
    </svg>
  );
}

export function UserMenu() {
  const { t } = useTranslation();
  const { user, signOut } = useSession();
  const navigate = useNavigate();
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  if (!user) {
    return null;
  }

  const roleLabel = t(`role.${user.role}`);
  const initial = user.email.slice(0, 1).toUpperCase();

  const handleSignOut = async () => {
    if (submitting) {
      return;
    }

    setSubmitting(true);
    setError(null);

    try {
      await signOut();
      setSubmitting(false);
      navigate(SIGN_IN_PATH, { replace: true });
    } catch {
      setSubmitting(false);
      setError(t('auth.userMenu.signOutError'));
    }
  };

  return (
    <Menu position="bottom-end" shadow="md" withinPortal onOpen={() => setError(null)}>
      <Menu.Target>
        <UnstyledButton
          aria-label={t('auth.userMenu.open')}
          aria-busy={submitting}
          className="flex items-center gap-2 rounded-md p-1 text-fg transition-colors hover:bg-surface focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2"
        >
          <Avatar size={32} radius="xl" color="primary">
            {initial}
          </Avatar>
          <Box maw={180}>
            <Text size="sm" fw={600} truncate>
              {user.email}
            </Text>
            <Text size="xs" c="dimmed" truncate>
              {roleLabel}
            </Text>
          </Box>
          <IconChevronDown />
        </UnstyledButton>
      </Menu.Target>
      <Menu.Dropdown>
        {error ? (
          <Text role="alert" c="red" size="xs" px="sm" py={6}>
            {error}
          </Text>
        ) : null}
        <Menu.Item
          leftSection={<IconLogout />}
          onClick={() => void handleSignOut()}
          disabled={submitting}
          closeMenuOnClick={false}
        >
          {submitting ? t('auth.userMenu.signingOut') : t('auth.userMenu.signOut')}
        </Menu.Item>
      </Menu.Dropdown>
    </Menu>
  );
}
