export type UserRole = 'system_admin' | 'viewer';

export type UserStatus = 'active' | 'deactivated';

export type Language = 'ar' | 'en';

export interface AuthUser {
  id: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  language: Language;
}

export interface SignInRequest {
  email: string;
  password: string;
}

export interface AccountSummary {
  id: string;
  email: string;
  role: UserRole;
  status: UserStatus;
  language: Language;
}

export interface CreateAccountRequest {
  email: string;
  role: UserRole;
  password: string;
}

export interface UpdateAccountRequest {
  email?: string;
  role?: UserRole;
}

export interface UpdateAccountStatusRequest {
  status: UserStatus;
}

export interface UpdateLanguageRequest {
  language: Language;
}

export interface AccountListQuery {
  page?: number;
  limit?: number;
  status?: UserStatus;
}

export interface PageMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface Paginated<T> {
  data: T[];
  meta: PageMeta;
}
