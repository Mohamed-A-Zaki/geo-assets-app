import { NavLink } from '@mantine/core';
import { useTranslation } from 'react-i18next';
import { Link, useLocation } from 'react-router-dom';
import { useSession } from '../api/use-session';
import { ACCOUNTS_PATH } from '../routes';

interface AccountsNavLinkProps {
  onNavigate?: () => void;
}

export function AccountsNavLink({ onNavigate }: AccountsNavLinkProps) {
  const { t } = useTranslation();
  const { user } = useSession();
  const { pathname } = useLocation();

  if (user?.role !== 'system_admin') {
    return null;
  }

  const active =
    pathname === ACCOUNTS_PATH || pathname.startsWith(`${ACCOUNTS_PATH}/`);

  return (
    <NavLink
      component={Link}
      to={ACCOUNTS_PATH}
      label={t('nav.accounts')}
      active={active}
      aria-current={active ? 'page' : undefined}
      onClick={onNavigate}
    />
  );
}
