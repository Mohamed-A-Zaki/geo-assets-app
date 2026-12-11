import { RouterProvider, createBrowserRouter, type RouteObject } from 'react-router-dom';
import { RequireAuth, accountsRoute, signInRoute } from '@/features/auth';
import { AppShellLayout } from './app-shell';
import { HomePage } from './home-page';

export const routes: RouteObject[] = [
  signInRoute,
  {
    element: <RequireAuth />,
    children: [
      {
        path: '/',
        element: <AppShellLayout />,
        children: [{ index: true, element: <HomePage /> }, accountsRoute],
      },
    ],
  },
];

let router: ReturnType<typeof createBrowserRouter> | undefined;

export function AppRouter() {
  router ??= createBrowserRouter(routes);
  return <RouterProvider router={router} />;
}
