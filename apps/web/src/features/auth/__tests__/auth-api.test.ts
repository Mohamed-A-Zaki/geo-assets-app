import { beforeEach, describe, expect, it, vi } from 'vitest';
import { http } from '@/shared/api/http-client';
import {
  getMe,
  refresh,
  signIn,
  signOut,
  updateLanguage,
} from '../api/auth-api';

vi.mock('@/shared/api/http-client', () => ({
  http: {
    request: vi.fn(),
    requestEnvelope: vi.fn(),
    get: vi.fn(),
    post: vi.fn(),
    patch: vi.fn(),
  },
}));

describe('auth-api', () => {
  beforeEach(() => {
    vi.resetAllMocks();
  });

  it('calls the session routes with the expected methods and bodies', async () => {
    await signIn({ email: 'admin@example.com', password: 'password123' });
    await refresh();
    await signOut();
    await getMe();
    await updateLanguage({ language: 'en' });

    expect(http.post).toHaveBeenNthCalledWith(1, '/auth/sign-in', {
      email: 'admin@example.com',
      password: 'password123',
    });
    expect(http.post).toHaveBeenNthCalledWith(2, '/auth/refresh');
    expect(http.post).toHaveBeenNthCalledWith(3, '/auth/sign-out');
    expect(http.get).toHaveBeenCalledWith('/auth/me');
    expect(http.patch).toHaveBeenCalledWith('/auth/me', { language: 'en' });
  });
});
