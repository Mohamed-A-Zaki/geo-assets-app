import type { AccountSummary } from '@geo/shared-types';
import { Alert, Button, Group, Modal, Stack, Text } from '@mantine/core';
import { notifications } from '@mantine/notifications';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ApiClientError } from '@/shared/api/http-client';
import { useUpdateAccountStatus } from '../api/use-accounts';

interface AccountStatusDialogProps {
  account: AccountSummary | null;
  opened: boolean;
  onClose: () => void;
}

export function AccountStatusDialog({
  account,
  opened,
  onClose,
}: AccountStatusDialogProps) {
  const { t } = useTranslation();
  const updateStatus = useUpdateAccountStatus();
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (opened) {
      setError(null);
    }
  }, [opened]);

  if (!account) {
    return null;
  }

  const nextStatus = account.status === 'active' ? 'deactivated' : 'active';
  const isDeactivating = nextStatus === 'deactivated';
  const confirmLabel = isDeactivating
    ? t('accounts.confirm.deactivate')
    : t('accounts.confirm.reactivate');

  const handleConfirm = async () => {
    setError(null);

    try {
      await updateStatus.mutateAsync({
        id: account.id,
        input: { status: nextStatus },
      });
      notifications.show({
        color: 'success',
        message: isDeactivating
          ? t('accounts.notifications.deactivated')
          : t('accounts.notifications.reactivated'),
      });
      onClose();
    } catch (caught) {
      setError(
        caught instanceof ApiClientError
          ? caught.message
          : t('accounts.errors.save'),
      );
    }
  };

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={
        isDeactivating
          ? t('accounts.status.deactivateTitle')
          : t('accounts.status.reactivateTitle')
      }
      centered
      size="sm"
      transitionProps={{ duration: 0 }}
    >
      <Stack gap="md">
        {error ? (
          <Alert color="danger" role="alert">
            {error}
          </Alert>
        ) : null}
        <Text>
          {isDeactivating
            ? t('accounts.status.deactivateDescription', { email: account.email })
            : t('accounts.status.reactivateDescription', { email: account.email })}
        </Text>
        <Group justify="flex-end" gap="sm">
          <Button variant="default" onClick={onClose} disabled={updateStatus.isPending}>
            {t('common.cancel')}
          </Button>
          <Button
            color={isDeactivating ? 'danger' : 'success'}
            loading={updateStatus.isPending}
            aria-busy={updateStatus.isPending}
            onClick={() => void handleConfirm()}
          >
            {confirmLabel}
          </Button>
        </Group>
      </Stack>
    </Modal>
  );
}
