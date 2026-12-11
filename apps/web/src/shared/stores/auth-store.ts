import type { AuthUser } from '@geo/shared-types';
import { create } from 'zustand';

export type AuthStatus = 'loading' | 'authenticated' | 'anonymous';

export type SessionLoader = () => Promise<AuthUser>;

export interface AuthState {
  user: AuthUser | null;
  status: AuthStatus;
  setUser: (user: AuthUser) => void;
  clear: () => void;
  loadSession: (load: SessionLoader) => Promise<void>;
}

let pendingSession: Promise<void> | null = null;

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  status: 'loading',
  setUser: (user) => set({ user, status: 'authenticated' }),
  clear: () => set({ user: null, status: 'anonymous' }),
  loadSession: (load) => {
    if (pendingSession) {
      return pendingSession;
    }

    set({ status: 'loading' });
    pendingSession = (async () => {
      try {
        const user = await load();
        set({ user, status: 'authenticated' });
      } catch {
        set((state) =>
          state.status === 'authenticated' ? state : { user: null, status: 'anonymous' },
        );
      } finally {
        pendingSession = null;
      }
    })();

    return pendingSession;
  },
}));
