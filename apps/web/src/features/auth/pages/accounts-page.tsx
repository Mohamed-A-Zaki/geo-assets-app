import type { AccountSummary, UserStatus } from '@geo/shared-types';
import {
  Alert,
  Badge,
  Button,
  Center,
  Group,
  Loader,
  Pagination,
  Paper,
  Select,
  Stack,
  Table,
  Text,
  Title,
} from '@mantine/core';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useAccounts } from '../api/use-accounts';
import { AccountFormModal } from '../components/account-form-modal';
import { AccountStatusDialog } from '../components/account-status-dialog';

const PAGE_SIZE = 20;

type StatusFilter = 'all' | UserStatus;

export function AccountsPage() {
  const { t } = useTranslation();
  const [page, setPage] = useState(1);
  const [statusFilter, setStatusFilter] = useState<StatusFilter>('all');
  const [formOpen, setFormOpen] = useState(false);
  const [editingAccount, setEditingAccount] = useState<AccountSummary | null>(null);
  const [statusTarget, setStatusTarget] = useState<AccountSummary | null>(null);

  const accountsQuery = useAccounts({
    page,
    limit: PAGE_SIZE,
    status: statusFilter === 'all' ? undefined : statusFilter,
  });

  const accounts = accountsQuery.data?.data ?? [];
  const meta = accountsQuery.data?.meta;

  const openCreate = () => {
    setEditingAccount(null);
    setFormOpen(true);
  };

  const openEdit = (account: AccountSummary) => {
    setEditingAccount(account);
    setFormOpen(true);
  };

  const closeForm = () => {
    setFormOpen(false);
  };

  return (
    <Stack gap="lg">
      <Group justify="space-between" align="flex-start" gap="md">
        <Stack gap={4}>
          <Title order={1}>{t('accounts.title')}</Title>
          <Text c="dimmed">{t('accounts.description')}</Text>
        </Stack>
        <Button onClick={openCreate}>{t('accounts.create')}</Button>
      </Group>

      <Select
        label={t('accounts.filter.status')}
        value={statusFilter}
        onChange={(value) => {
          setStatusFilter((value as StatusFilter | null) ?? 'all');
          setPage(1);
        }}
        data={[
          { value: 'all', label: t('accounts.filter.all') },
          { value: 'active', label: t('account.active') },
          { value: 'deactivated', label: t('account.deactivated') },
        ]}
        allowDeselect={false}
        w={{ base: '100%', xs: 220 }}
      />

      <Paper withBorder p="md">
        {accountsQuery.isPending ? (
          <Center role="status" aria-live="polite" py="xl">
            <Group gap="sm">
              <Loader />
              <Text c="dimmed">{t('common.loading')}</Text>
            </Group>
          </Center>
        ) : accountsQuery.isError ? (
          <Alert color="danger" role="alert" title={t('common.error')}>
            <Stack gap="sm" align="flex-start">
              <Text>{t('accounts.errors.load')}</Text>
              <Button variant="light" onClick={() => void accountsQuery.refetch()}>
                {t('common.retry')}
              </Button>
            </Stack>
          </Alert>
        ) : accounts.length === 0 ? (
          <Stack align="center" gap="xs" py="xl">
            <Title order={3}>{t('accounts.empty.title')}</Title>
            <Text c="dimmed" ta="center">
              {t('accounts.empty.description')}
            </Text>
          </Stack>
        ) : (
          <Table.ScrollContainer minWidth={560}>
            <Table verticalSpacing="sm" highlightOnHover>
              <Table.Caption className="sr-only">{t('accounts.tableCaption')}</Table.Caption>
              <Table.Thead>
                <Table.Tr>
                  <Table.Th scope="col">{t('accounts.columns.email')}</Table.Th>
                  <Table.Th scope="col">{t('accounts.columns.role')}</Table.Th>
                  <Table.Th scope="col">{t('accounts.columns.status')}</Table.Th>
                  <Table.Th scope="col" ta="end">
                    {t('accounts.columns.actions')}
                  </Table.Th>
                </Table.Tr>
              </Table.Thead>
              <Table.Tbody>
                {accounts.map((account) => (
                  <Table.Tr key={account.id}>
                    <Table.Td dir="ltr">{account.email}</Table.Td>
                    <Table.Td>
                      <Badge color={account.role === 'system_admin' ? 'primary' : 'neutral'}>
                        {t(`role.${account.role}`)}
                      </Badge>
                    </Table.Td>
                    <Table.Td>
                      <Badge color={account.status === 'active' ? 'success' : 'neutral'}>
                        {t(`account.${account.status}`)}
                      </Badge>
                    </Table.Td>
                    <Table.Td>
                      <Group gap="xs" justify="flex-end" wrap="nowrap">
                        <Button size="xs" variant="subtle" onClick={() => openEdit(account)}>
                          {t('common.edit')}
                        </Button>
                        <Button
                          size="xs"
                          variant="subtle"
                          color={account.status === 'active' ? 'danger' : 'success'}
                          onClick={() => setStatusTarget(account)}
                        >
                          {account.status === 'active'
                            ? t('accounts.deactivate')
                            : t('accounts.reactivate')}
                        </Button>
                      </Group>
                    </Table.Td>
                  </Table.Tr>
                ))}
              </Table.Tbody>
            </Table>
          </Table.ScrollContainer>
        )}
      </Paper>

      {meta ? (
        <Group justify="space-between" gap="md" wrap="wrap">
          <Text size="sm" c="dimmed">
            {t('accounts.pagination.total', { total: meta.total })}
          </Text>
          {meta.totalPages > 1 ? (
            <nav aria-label={t('accounts.pagination.label')}>
              <Pagination value={meta.page} total={meta.totalPages} onChange={setPage} />
            </nav>
          ) : null}
        </Group>
      ) : null}

      <AccountFormModal
        opened={formOpen}
        mode={editingAccount ? 'edit' : 'create'}
        account={editingAccount ?? undefined}
        onClose={closeForm}
      />
      <AccountStatusDialog
        account={statusTarget}
        opened={statusTarget !== null}
        onClose={() => setStatusTarget(null)}
      />
    </Stack>
  );
}
