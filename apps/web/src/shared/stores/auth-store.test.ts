import type { AuthUser } from '@geo/shared-types';
import { beforeEach, describe, expect, it } from 'vitest';
import { useAuthStore } from './auth-store';

const admin: AuthUser = {
  id: 'user-1',
  email: 'admin@example.com',
  role: 'system_admin',
  status: 'active',
  language: 'ar',
};

describe('useAuthStore', () => {
  beforeEach(() => {
    useAuthStore.setState({ user: null, status: 'loading' });
  });

  it('moves from loading to authenticated when the session loader succeeds', async () => {
    await useAuthStore.getState().loadSession(async () => admin);

    expect(useAuthStore.getState()).toMatchObject({ user: admin, status: 'authenticated' });
  });

  it('moves from loading to anonymous when the session loader fails', async () => {
    await useAuthStore.getState().loadSession(async () => {
      throw new Error('No session');
    });

    expect(useAuthStore.getState()).toMatchObject({ user: null, status: 'anonymous' });
  });

  it('clears the user and treats the visitor as anonymous', () => {
    useAuthStore.getState().setUser(admin);
    useAuthStore.getState().clear();

    expect(useAuthStore.getState()).toMatchObject({ user: null, status: 'anonymous' });
  });

  it('does not clear an authenticated session when an in-flight load fails', async () => {
    let rejectLoad: (error: Error) => void = () => undefined;
    const pending = useAuthStore.getState().loadSession(
      () =>
        new Promise((_, reject) => {
          rejectLoad = reject;
        }),
    );

    useAuthStore.getState().setUser(admin);
    rejectLoad(new Error('Expired request'));
    await pending;

    expect(useAuthStore.getState()).toMatchObject({ user: admin, status: 'authenticated' });
  });
});
