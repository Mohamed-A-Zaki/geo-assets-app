import type {
  AccountListQuery,
  AccountSummary,
  CreateAccountRequest,
  Paginated,
  UpdateAccountRequest,
  UpdateAccountStatusRequest,
} from '@geo/shared-types';
import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import {
  createAccount,
  listAccounts,
  updateAccount,
  updateAccountStatus,
} from './account-api';

const ACCOUNTS_KEY = ['accounts'] as const;
const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20;

export function useAccounts(query: AccountListQuery) {
  return useQuery<Paginated<AccountSummary>>({
    queryKey: [
      ...ACCOUNTS_KEY,
      'list',
      {
        page: query.page ?? DEFAULT_PAGE,
        limit: query.limit ?? DEFAULT_LIMIT,
        status: query.status ?? null,
      },
    ],
    queryFn: () => listAccounts(query),
  });
}

function useInvalidateAccounts() {
  const queryClient = useQueryClient();
  return () => queryClient.invalidateQueries({ queryKey: ACCOUNTS_KEY });
}

export function useCreateAccount() {
  const invalidate = useInvalidateAccounts();

  return useMutation({
    mutationFn: (input: CreateAccountRequest) => createAccount(input),
    onSuccess: () => {
      void invalidate();
    },
  });
}

export function useUpdateAccount() {
  const invalidate = useInvalidateAccounts();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateAccountRequest }) =>
      updateAccount(id, input),
    onSuccess: () => {
      void invalidate();
    },
  });
}

export function useUpdateAccountStatus() {
  const invalidate = useInvalidateAccounts();

  return useMutation({
    mutationFn: ({ id, input }: { id: string; input: UpdateAccountStatusRequest }) =>
      updateAccountStatus(id, input),
    onSuccess: () => {
      void invalidate();
    },
  });
}
