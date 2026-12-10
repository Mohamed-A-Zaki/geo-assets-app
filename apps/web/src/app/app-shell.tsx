import { AppShell, Burger, Group, NavLink, Text } from '@mantine/core';
import { Link, Outlet, useLocation } from 'react-router-dom';
import { useUiStore } from '@/shared/stores/ui-store';

export function AppShellLayout() {
  const { pathname } = useLocation();
  const sidebarOpened = useUiStore((state) => state.sidebarOpened);
  const toggleSidebar = useUiStore((state) => state.toggleSidebar);
  const closeSidebar = useUiStore((state) => state.closeSidebar);
  const isRegisterRoute = pathname.startsWith('/register');

  return (
    <AppShell
      header={{ height: 64 }}
      navbar={{
        width: 240,
        breakpoint: 'sm',
        collapsed: { mobile: !sidebarOpened },
      }}
      padding={0}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:start-2 focus:z-50 focus:rounded-md focus:bg-surface focus:px-4 focus:py-2 focus:text-text-primary focus:shadow-1"
      >
        تخطي إلى المحتوى
      </a>
      <AppShell.Header>
        <Group h="100%" px="md" justify="space-between">
          <Group gap="sm">
            <Burger
              opened={sidebarOpened}
              onClick={toggleSidebar}
              hiddenFrom="sm"
              size="sm"
              aria-label="فتح قائمة التنقل"
            />
            <Text fw={700} size="lg">
              GeoAssets
            </Text>
          </Group>
        </Group>
      </AppShell.Header>
      <AppShell.Navbar p="md" aria-label="التنقل الرئيسي">
        <NavLink
          component={Link}
          to="/register"
          label="تسجيل مؤسسة"
          active={isRegisterRoute}
          aria-current={isRegisterRoute ? 'page' : undefined}
          onClick={closeSidebar}
        />
      </AppShell.Navbar>
      <AppShell.Main id="main-content" tabIndex={-1}>
        <div className="min-h-screen bg-canvas p-6">
          <Outlet />
        </div>
      </AppShell.Main>
    </AppShell>
  );
}
