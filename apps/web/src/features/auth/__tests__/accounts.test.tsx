import type { AccountSummary, Paginated } from '@geo/shared-types';
import { MantineProvider } from '@mantine/core';
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router-dom';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { ApiClientError } from '@/shared/api/http-client';
import i18n from '@/shared/i18n';
import { useAuthStore } from '@/shared/stores/auth-store';
import * as accountApi from '../api/account-api';
import { AccountsNavLink } from '../components/accounts-nav-link';
import { RequireRole } from '../components/require-role';
import { AccountsPage } from '../pages/accounts-page';

vi.mock('../api/account-api');

const admin = {
  id: 'user-1',
  email: 'admin@example.com',
  role: 'system_admin' as const,
  status: 'active' as const,
  language: 'ar' as const,
};

const viewer = {
  ...admin,
  id: 'user-2',
  email: 'viewer@example.com',
  role: 'viewer' as const,
};

function makeAccount(overrides: Partial<AccountSummary> = {}): AccountSummary {
  return {
    id: 'account-1',
    email: 'viewer@example.com',
    role: 'viewer',
    status: 'active',
    language: 'ar',
    ...overrides,
  };
}

function makePage(
  data: AccountSummary[],
  meta: Paginated<AccountSummary>['meta'] = {
    page: 1,
    limit: 20,
    total: data.length,
    totalPages: 1,
  },
): Paginated<AccountSummary> {
  return { data, meta };
}

function makeQueryClient() {
  return new QueryClient({
    defaultOptions: {
      queries: { retry: false },
      mutations: { retry: false },
    },
  });
}

function renderAccountsPage() {
  return render(
    <MantineProvider>
      <QueryClientProvider client={makeQueryClient()}>
        <AccountsPage />
      </QueryClientProvider>
    </MantineProvider>,
  );
}

function renderNav(initialPath = '/') {
  return render(
    <MantineProvider>
      <MemoryRouter initialEntries={[initialPath]}>
        <AccountsNavLink />
      </MemoryRouter>
    </MantineProvider>,
  );
}

function renderBlockedAccounts(role: 'system_admin' | 'viewer') {
  useAuthStore.setState({ user: role === 'viewer' ? viewer : admin, status: 'authenticated' });

  return render(
    <MantineProvider>
      <MemoryRouter initialEntries={['/accounts']}>
        <RequireRole role="system_admin">
          <p>Accounts content</p>
        </RequireRole>
      </MemoryRouter>
    </MantineProvider>,
  );
}

async function openCreateDialog() {
  const user = userEvent.setup();
  await user.click(await screen.findByRole('button', { name: i18n.t('accounts.create') }));
  await screen.findByRole('dialog');
  return user;
}

async function emailInput(): Promise<HTMLElement> {
  return screen.findByLabelText(i18n.t('accounts.form.emailLabel'), { exact: false });
}

async function passwordInput(): Promise<HTMLElement> {
  return screen.findByLabelText(i18n.t('accounts.form.passwordLabel'), { exact: false });
}

async function statusCell(label: string): Promise<HTMLElement> {
  return within(screen.getByRole('table')).findByText(label);
}

describe('Account management page', () => {
  beforeEach(async () => {
    vi.resetAllMocks();
    localStorage.clear();
    await i18n.changeLanguage('ar');
    useAuthStore.setState({ user: admin, status: 'authenticated' });
  });

  it('lists accounts with localized role and status and server pagination', async () => {
    vi.mocked(accountApi.listAccounts).mockResolvedValue(
      makePage(
        [
          makeAccount({ email: 'first@example.com' }),
          makeAccount({
            id: 'account-2',
            email: 'second@example.com',
            role: 'system_admin',
            status: 'deactivated',
          }),
        ],
        { page: 2, limit: 20, total: 41, totalPages: 3 },
      ),
    );

    renderAccountsPage();

    expect(await screen.findByText('first@example.com')).toBeInTheDocument();
    expect(screen.getByText('second@example.com')).toBeInTheDocument();
    expect(screen.getByText(i18n.t('role.system_admin'))).toBeInTheDocument();
    expect(await statusCell(i18n.t('account.deactivated'))).toBeInTheDocument();
    expect(
      screen.getByText(i18n.t('accounts.pagination.total', { total: 41 })),
    ).toBeInTheDocument();
    expect(screen.getByRole('button', { name: '3' })).toBeInTheDocument();
    expect(i18n.dir()).toBe('rtl');
    expect(accountApi.listAccounts).toHaveBeenCalledWith({
      page: 1,
      limit: 20,
      status: undefined,
    });
  });

  it('blocks a 7-character password and creates the account with 8 characters', async () => {
    vi.mocked(accountApi.listAccounts)
      .mockResolvedValueOnce(makePage([makeAccount()]))
      .mockResolvedValue(
        makePage([
          makeAccount(),
          makeAccount({ id: 'account-2', email: 'new@example.com' }),
        ]),
      );
    vi.mocked(accountApi.createAccount).mockResolvedValue(
      makeAccount({ id: 'account-2', email: 'new@example.com' }),
    );

    renderAccountsPage();
    const user = await openCreateDialog();

    await user.type(await emailInput(), 'new@example.com');
    await user.type(await passwordInput(), 'Passwd1');
    await user.click(screen.getByRole('button', { name: i18n.t('accounts.form.submitCreate') }));

    expect(
      await screen.findByText(i18n.t('accounts.form.passwordTooShort')),
    ).toBeInTheDocument();
    expect(accountApi.createAccount).not.toHaveBeenCalled();

    await user.clear(await passwordInput());
    await user.type(await passwordInput(), 'Passwd12');
    await user.click(screen.getByRole('button', { name: i18n.t('accounts.form.submitCreate') }));

    expect(await screen.findByText('new@example.com')).toBeInTheDocument();
    expect(accountApi.createAccount).toHaveBeenCalledWith({
      email: 'new@example.com',
      role: 'viewer',
      password: 'Passwd12',
    });
  });

  it('shows the duplicate-email error on the email field', async () => {
    vi.mocked(accountApi.listAccounts).mockResolvedValue(makePage([makeAccount()]));
    vi.mocked(accountApi.createAccount).mockRejectedValue(
      new ApiClientError('Email already in use', {
        code: 'EMAIL_IN_USE',
        status: 409,
      }),
    );

    renderAccountsPage();
    const user = await openCreateDialog();

    await user.type(await emailInput(), 'viewer@example.com');
    await user.type(await passwordInput(), 'Password123');
    await user.click(screen.getByRole('button', { name: i18n.t('accounts.form.submitCreate') }));

    expect(
      await screen.findByText(i18n.t('accounts.errors.emailInUse')),
    ).toBeInTheDocument();
    expect(await emailInput()).toHaveAttribute('aria-invalid', 'true');
  });

  it('accepts the same email in a different letter case', async () => {
    vi.mocked(accountApi.listAccounts).mockResolvedValue(makePage([makeAccount()]));
    vi.mocked(accountApi.createAccount).mockResolvedValue(
      makeAccount({ id: 'account-2', email: 'Viewer@Example.com' }),
    );

    renderAccountsPage();
    const user = await openCreateDialog();

    await user.type(await emailInput(), 'Viewer@Example.com');
    await user.type(await passwordInput(), 'Password123');
    await user.click(screen.getByRole('button', { name: i18n.t('accounts.form.submitCreate') }));

    expect(accountApi.createAccount).toHaveBeenCalledWith({
      email: 'Viewer@Example.com',
      role: 'viewer',
      password: 'Password123',
    });
    expect(
      screen.queryByText(i18n.t('accounts.errors.emailInUse')),
    ).not.toBeInTheDocument();
  });

  it('edits an account with email and role only, and no password field', async () => {
    const account = makeAccount({ email: 'old@example.com' });
    vi.mocked(accountApi.listAccounts)
      .mockResolvedValueOnce(makePage([account]))
      .mockResolvedValue(makePage([{ ...account, email: 'updated@example.com' }]));
    vi.mocked(accountApi.updateAccount).mockResolvedValue({
      ...account,
      email: 'updated@example.com',
    });

    renderAccountsPage();
    const user = userEvent.setup();

    await user.click(await screen.findByRole('button', { name: i18n.t('common.edit') }));

    expect(
      await screen.findByText(i18n.t('accounts.form.editTitle')),
    ).toBeInTheDocument();
    expect(
      screen.queryByLabelText(i18n.t('accounts.form.passwordLabel')),
    ).not.toBeInTheDocument();

    const email = await emailInput();
    await user.clear(email);
    await user.type(email, 'updated@example.com');
    await user.click(screen.getByRole('button', { name: i18n.t('accounts.form.submitEdit') }));

    expect(await screen.findByText('updated@example.com')).toBeInTheDocument();
    expect(accountApi.updateAccount).toHaveBeenCalledWith('account-1', {
      email: 'updated@example.com',
      role: 'viewer',
    });
  });

  it('deactivates an account after confirmation and updates the row', async () => {
    const account = makeAccount({ email: 'toggle@example.com' });
    vi.mocked(accountApi.listAccounts)
      .mockResolvedValueOnce(makePage([account]))
      .mockResolvedValue(makePage([{ ...account, status: 'deactivated' }]));
    vi.mocked(accountApi.updateAccountStatus).mockResolvedValue({
      ...account,
      status: 'deactivated',
    });

    renderAccountsPage();
    const user = userEvent.setup();

    await user.click(
      await screen.findByRole('button', { name: i18n.t('accounts.deactivate') }),
    );
    const dialog = await screen.findByRole('dialog');
    await user.click(
      within(dialog).getByRole('button', { name: i18n.t('accounts.confirm.deactivate') }),
    );

    expect(await statusCell(i18n.t('account.deactivated'))).toBeInTheDocument();
    expect(accountApi.updateAccountStatus).toHaveBeenCalledWith('account-1', {
      status: 'deactivated',
    });
  });

  it('reactivates an account after confirmation and updates the row', async () => {
    const account = makeAccount({
      email: 'toggle@example.com',
      status: 'deactivated',
    });
    vi.mocked(accountApi.listAccounts)
      .mockResolvedValueOnce(makePage([account]))
      .mockResolvedValue(makePage([{ ...account, status: 'active' }]));
    vi.mocked(accountApi.updateAccountStatus).mockResolvedValue({
      ...account,
      status: 'active',
    });

    renderAccountsPage();
    const user = userEvent.setup();

    await user.click(
      await screen.findByRole('button', { name: i18n.t('accounts.reactivate') }),
    );
    const dialog = await screen.findByRole('dialog');
    await user.click(
      within(dialog).getByRole('button', { name: i18n.t('accounts.confirm.reactivate') }),
    );

    expect(await statusCell(i18n.t('account.active'))).toBeInTheDocument();
    expect(accountApi.updateAccountStatus).toHaveBeenCalledWith('account-1', {
      status: 'active',
    });
  });

  it('offers no delete action for any account', async () => {
    vi.mocked(accountApi.listAccounts).mockResolvedValue(makePage([makeAccount()]));

    renderAccountsPage();

    expect(await screen.findByText('viewer@example.com')).toBeInTheDocument();
    expect(
      screen.queryByRole('button', { name: i18n.t('common.delete') }),
    ).not.toBeInTheDocument();
  });

  it('shows the Accounts navigation only to a System Admin', () => {
    renderNav('/');

    expect(
      screen.getByRole('link', { name: i18n.t('nav.accounts') }),
    ).toBeInTheDocument();
  });

  it('hides the Accounts navigation from a Viewer', () => {
    useAuthStore.setState({ user: viewer, status: 'authenticated' });

    renderNav('/');

    expect(
      screen.queryByRole('link', { name: i18n.t('nav.accounts') }),
    ).not.toBeInTheDocument();
  });

  it('blocks a Viewer from /accounts with a not-allowed state', () => {
    renderBlockedAccounts('viewer');

    expect(
      screen.getByText(i18n.t('accounts.notAllowed.title')),
    ).toBeInTheDocument();
    expect(screen.queryByText('Accounts content')).not.toBeInTheDocument();
  });

  it('allows a System Admin to reach /accounts', () => {
    renderBlockedAccounts('system_admin');

    expect(screen.getByText('Accounts content')).toBeInTheDocument();
    expect(
      screen.queryByText(i18n.t('accounts.notAllowed.title')),
    ).not.toBeInTheDocument();
  });
});
