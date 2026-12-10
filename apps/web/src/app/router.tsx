import { Navigate, RouterProvider, createBrowserRouter, type RouteObject } from 'react-router-dom';
import { RegisterPage } from '@/features/organizations';
import { AppShellLayout } from './app-shell';

export const routes: RouteObject[] = [
  {
    path: '/',
    element: <AppShellLayout />,
    children: [
      { index: true, element: <Navigate to="/register" replace /> },
      { path: 'register', element: <RegisterPage /> },
    ],
  },
];

let router: ReturnType<typeof createBrowserRouter> | undefined;

export function AppRouter() {
  router ??= createBrowserRouter(routes);
  return <RouterProvider router={router} />;
}
