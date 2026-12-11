import type {
  AccountListQuery,
  AccountSummary,
  CreateAccountRequest,
  Paginated,
  UpdateAccountRequest,
  UpdateAccountStatusRequest,
} from '@geo/shared-types';
import { http } from '@/shared/api/http-client';

const ACCOUNTS_PATH = '/users';
const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20;

function buildListPath(query: AccountListQuery): string {
  const params = new URLSearchParams();

  if (query.page !== undefined) {
    params.set('page', String(query.page));
  }
  if (query.limit !== undefined) {
    params.set('limit', String(query.limit));
  }
  if (query.status !== undefined) {
    params.set('status', query.status);
  }

  const search = params.toString();
  return search ? `${ACCOUNTS_PATH}?${search}` : ACCOUNTS_PATH;
}

function accountPath(id: string): string {
  return `${ACCOUNTS_PATH}/${encodeURIComponent(id)}`;
}

export async function listAccounts(
  query: AccountListQuery = {},
): Promise<Paginated<AccountSummary>> {
  const envelope = await http.requestEnvelope<AccountSummary[]>(buildListPath(query));

  return {
    data: envelope.data,
    meta: envelope.meta ?? {
      page: query.page ?? DEFAULT_PAGE,
      limit: query.limit ?? DEFAULT_LIMIT,
      total: envelope.data.length,
      totalPages: 1,
    },
  };
}

export function createAccount(input: CreateAccountRequest): Promise<AccountSummary> {
  return http.post<AccountSummary>(ACCOUNTS_PATH, input);
}

export function updateAccount(
  id: string,
  input: UpdateAccountRequest,
): Promise<AccountSummary> {
  return http.patch<AccountSummary>(accountPath(id), input);
}

export function updateAccountStatus(
  id: string,
  input: UpdateAccountStatusRequest,
): Promise<AccountSummary> {
  return http.patch<AccountSummary>(`${accountPath(id)}/status`, input);
}
