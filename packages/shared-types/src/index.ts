export type UserRole = 'PLATFORM_ADMIN' | 'ORGANIZATION_ADMIN';

export interface ApiFieldError {
  field: string;
  message: string;
}

export interface ApiErrorBody {
  code: string;
  message: string;
  details?: ApiFieldError[];
}

export interface ApiSuccess<T> {
  data: T;
}

export interface ApiError {
  error: ApiErrorBody;
}

export type ApiResponse<T> = ApiSuccess<T> | ApiError;

export interface PaginationMeta {
  page: number;
  pageSize: number;
  total: number;
}

export interface PaginatedData<T> {
  data: T[];
  meta: PaginationMeta;
}

export interface OrganizationSummary {
  id: string;
  name: string;
  contactEmail: string;
}

export interface UserSummary {
  id: string;
  email: string;
  role: UserRole;
  organizationId: string | null;
}
