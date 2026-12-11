import type { AuthUser, SignInRequest, UpdateLanguageRequest } from '@geo/shared-types';
import { http } from '@/shared/api/http-client';

export function signIn(input: SignInRequest): Promise<AuthUser> {
  return http.post<AuthUser>('/auth/sign-in', input);
}

export function refresh(): Promise<AuthUser> {
  return http.post<AuthUser>('/auth/refresh');
}

export function signOut(): Promise<void> {
  return http.post<void>('/auth/sign-out');
}

export function getMe(): Promise<AuthUser> {
  return http.get<AuthUser>('/auth/me');
}

export function updateLanguage(input: UpdateLanguageRequest): Promise<AuthUser> {
  return http.patch<AuthUser>('/auth/me', input);
}
