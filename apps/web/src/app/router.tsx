import { RouterProvider, createBrowserRouter, type RouteObject } from 'react-router-dom';
import { AppShellLayout } from './app-shell';
import { HomePage } from './home-page';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <AppShellLayout />,
    children: [{ index: true, element: <HomePage /> }],
  },
];

let router: ReturnType<typeof createBrowserRouter> | undefined;

export function AppRouter() {
  router ??= createBrowserRouter(routes);
  return <RouterProvider router={router} />;
}
