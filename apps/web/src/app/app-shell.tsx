import {
  ActionIcon,
  AppShell,
  Burger,
  Group,
  Menu,
  NavLink,
  Text,
  useComputedColorScheme,
  useMantineColorScheme,
} from '@mantine/core';
import { tokens } from '@geo/design-system';
import { useEffect, type SVGProps } from 'react';
import { useTranslation } from 'react-i18next';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { AccountsNavLink, UserMenu } from '@/features/auth';
import { useUiStore } from '@/shared/stores/ui-store';

function IconLanguage(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="m5 8 6 6" />
      <path d="m4 14 6-6 2-3" />
      <path d="M2 5h12" />
      <path d="M7 2h1" />
      <path d="m22 22-5-10-5 10" />
      <path d="M14 18h6" />
    </svg>
  );
}

function IconSun(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2" />
      <path d="M12 20v2" />
      <path d="m4.93 4.93 1.41 1.41" />
      <path d="m17.66 17.66 1.41 1.41" />
      <path d="M2 12h2" />
      <path d="M20 12h2" />
      <path d="m6.34 17.66-1.41 1.41" />
      <path d="m19.07 4.93-1.41 1.41" />
    </svg>
  );
}

function IconMoon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      width={20}
      height={20}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </svg>
  );
}

export function AppShellLayout() {
  const { t, i18n } = useTranslation();
  const { pathname } = useLocation();
  const { setColorScheme } = useMantineColorScheme();
  const computedColorScheme = useComputedColorScheme('light');
  const sidebarOpened = useUiStore((state) => state.sidebarOpened);
  const toggleSidebar = useUiStore((state) => state.toggleSidebar);
  const closeSidebar = useUiStore((state) => state.closeSidebar);
  const isHomeRoute = pathname === '/';

  useEffect(() => {
    closeSidebar();
  }, [pathname, closeSidebar]);

  return (
    <AppShell
      header={{ height: tokens.layout.headerHeight }}
      navbar={{
        width: tokens.layout.navbarWidth,
        breakpoint: 'sm',
        collapsed: { mobile: !sidebarOpened },
      }}
      padding={0}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:rounded-md focus:border focus:border-border focus:bg-surface focus:px-4 focus:py-2 focus:text-fg focus:shadow-md"
      >
        {t('nav.skipToContent')}
      </a>
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between" wrap="nowrap">
          <Group gap="sm" wrap="nowrap">
            <Burger
              opened={sidebarOpened}
              onClick={toggleSidebar}
              hiddenFrom="sm"
              w={44}
              h={44}
              aria-label={t('nav.mainLabel')}
            />
            <Text fw={700} size="lg">
              {t('app.name')}
            </Text>
          </Group>
          <Group gap="xs" wrap="nowrap">
            <Menu position="bottom-end" shadow="md" withinPortal>
              <Menu.Target>
                <ActionIcon variant="subtle" w={44} h={44} aria-label={t('language.label')}>
                  <IconLanguage />
                </ActionIcon>
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Item h={44} onClick={() => void i18n.changeLanguage('ar')}>
                  {t('language.arabic')}
                </Menu.Item>
                <Menu.Item h={44} onClick={() => void i18n.changeLanguage('en')}>
                  {t('language.english')}
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
            <Menu position="bottom-end" shadow="md" withinPortal>
              <Menu.Target>
                <ActionIcon variant="subtle" w={44} h={44} aria-label={t('theme.label')}>
                  {computedColorScheme === 'dark' ? <IconSun /> : <IconMoon />}
                </ActionIcon>
              </Menu.Target>
              <Menu.Dropdown>
                <Menu.Item h={44} onClick={() => setColorScheme('light')}>
                  {t('theme.light')}
                </Menu.Item>
                <Menu.Item h={44} onClick={() => setColorScheme('dark')}>
                  {t('theme.dark')}
                </Menu.Item>
                <Menu.Item h={44} onClick={() => setColorScheme('auto')}>
                  {t('theme.system')}
                </Menu.Item>
              </Menu.Dropdown>
            </Menu>
            <UserMenu />
          </Group>
        </Group>
      </AppShell.Header>
      <AppShell.Navbar p="md" aria-label={t('nav.mainLabel')}>
        <NavLink
          component={Link}
          to="/"
          label={t('nav.home')}
          active={isHomeRoute}
          aria-current={isHomeRoute ? 'page' : undefined}
          onClick={closeSidebar}
        />
        <AccountsNavLink onNavigate={closeSidebar} />
      </AppShell.Navbar>
      <AppShell.Main id="main-content" tabIndex={-1} className="bg-canvas">
        <div className="min-h-screen px-4 py-6 sm:px-6">
          <Outlet />
        </div>
      </AppShell.Main>
    </AppShell>
  );
}
