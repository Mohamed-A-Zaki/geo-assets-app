import type { AuthUser, SignInRequest } from '@geo/shared-types';
import { useCallback, useEffect, useRef } from 'react';
import { ApiClientError } from '@/shared/api/http-client';
import { useAuthStore } from '@/shared/stores/auth-store';
import { getMe, refresh, signIn as signInRequest, signOut as signOutRequest } from './auth-api';

async function loadCurrentUser(): Promise<AuthUser> {
  try {
    return await getMe();
  } catch (error) {
    if (error instanceof ApiClientError && error.status === 401) {
      await refresh();
      return getMe();
    }
    throw error;
  }
}

export function useSession() {
  const user = useAuthStore((state) => state.user);
  const status = useAuthStore((state) => state.status);
  const setUser = useAuthStore((state) => state.setUser);
  const clear = useAuthStore((state) => state.clear);
  const loadSession = useAuthStore((state) => state.loadSession);
  const started = useRef(false);

  useEffect(() => {
    if (started.current || status !== 'loading') {
      return;
    }
    started.current = true;
    void loadSession(loadCurrentUser);
  }, [loadSession, status]);

  const signIn = useCallback(
    async (input: SignInRequest) => {
      try {
        const signedInUser = await signInRequest(input);
        setUser(signedInUser);
        return signedInUser;
      } catch (error) {
        clear();
        throw error;
      }
    },
    [clear, setUser],
  );

  const signOut = useCallback(async () => {
    await signOutRequest();
    clear();
  }, [clear]);

  return { user, status, signIn, signOut };
}
