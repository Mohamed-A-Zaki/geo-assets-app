import type { AccountSummary, UserRole } from '@geo/shared-types';
import {
  Alert,
  Button,
  Group,
  Modal,
  PasswordInput,
  Select,
  Stack,
  TextInput,
} from '@mantine/core';
import { useForm, type UseFormReturnType } from '@mantine/form';
import { notifications } from '@mantine/notifications';
import { useEffect, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { ApiClientError } from '@/shared/api/http-client';
import { useCreateAccount, useUpdateAccount } from '../api/use-accounts';

type AccountFormMode = 'create' | 'edit';

interface AccountFormValues {
  email: string;
  role: UserRole;
  password: string;
}

interface AccountFormModalProps {
  opened: boolean;
  mode: AccountFormMode;
  account?: AccountSummary;
  onClose: () => void;
}

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const MIN_PASSWORD_LENGTH = 8;

function applyApiFieldErrors(
  form: UseFormReturnType<AccountFormValues>,
  error: ApiClientError,
  fallbackEmailError: string,
): boolean {
  const fieldErrors = error.fieldErrors;
  let applied = false;

  for (const field of ['email', 'role', 'password'] as const) {
    const message = fieldErrors[field]?.[0];
    if (message) {
      form.setFieldError(field, message);
      applied = true;
    }
  }

  if (applied) {
    return true;
  }

  if (error.code === 'EMAIL_IN_USE') {
    form.setFieldError('email', fallbackEmailError);
    return true;
  }

  return false;
}

export function AccountFormModal({
  opened,
  mode,
  account,
  onClose,
}: AccountFormModalProps) {
  const { t } = useTranslation();
  const createAccount = useCreateAccount();
  const updateAccount = useUpdateAccount();
  const [error, setError] = useState<string | null>(null);
  const submitting = createAccount.isPending || updateAccount.isPending;
  const isEdit = mode === 'edit';

  const form = useForm<AccountFormValues>({
    initialValues: { email: '', role: 'viewer', password: '' },
    validate: {
      email: (value) => {
        const email = value.trim();
        if (!email) {
          return t('accounts.form.emailRequired');
        }
        return EMAIL_PATTERN.test(email) ? null : t('accounts.form.emailInvalid');
      },
      role: (value) => (value ? null : t('accounts.form.roleRequired')),
      password: (value) => {
        if (isEdit) {
          return null;
        }
        if (!value) {
          return t('accounts.form.passwordRequired');
        }
        return value.length >= MIN_PASSWORD_LENGTH
          ? null
          : t('accounts.form.passwordTooShort');
      },
    },
  });

  useEffect(() => {
    if (!opened) {
      return;
    }

    setError(null);
    form.setErrors({});
    form.setValues({
      email: account?.email ?? '',
      role: account?.role ?? 'viewer',
      password: '',
    });
  }, [opened, account]);

  const handleSubmit = form.onSubmit(async (values) => {
    if (submitting) {
      return;
    }

    setError(null);
    const email = values.email.trim();

    try {
      if (isEdit) {
        await updateAccount.mutateAsync({
          id: account?.id ?? '',
          input: { email, role: values.role },
        });
        notifications.show({
          color: 'success',
          message: t('accounts.notifications.updated'),
        });
      } else {
        await createAccount.mutateAsync({
          email,
          role: values.role,
          password: values.password,
        });
        notifications.show({
          color: 'success',
          message: t('accounts.notifications.created'),
        });
      }
      onClose();
    } catch (caught) {
      if (
        caught instanceof ApiClientError &&
        applyApiFieldErrors(form, caught, t('accounts.errors.emailInUse'))
      ) {
        return;
      }
      setError(t('accounts.errors.save'));
    }
  });

  return (
    <Modal
      opened={opened}
      onClose={onClose}
      title={isEdit ? t('accounts.form.editTitle') : t('accounts.form.createTitle')}
      centered
      transitionProps={{ duration: 0 }}
    >
      <form onSubmit={handleSubmit} noValidate>
        <Stack gap="md">
          {error ? (
            <Alert color="danger" role="alert">
              {error}
            </Alert>
          ) : null}
          <TextInput
            label={t('accounts.form.emailLabel')}
            type="email"
            dir="ltr"
            autoComplete="email"
            inputMode="email"
            required
            withAsterisk
            {...form.getInputProps('email')}
          />
          <Select
            label={t('accounts.form.roleLabel')}
            data={[
              { value: 'system_admin', label: t('role.system_admin') },
              { value: 'viewer', label: t('role.viewer') },
            ]}
            allowDeselect={false}
            required
            withAsterisk
            {...form.getInputProps('role')}
          />
          {isEdit ? null : (
            <PasswordInput
              label={t('accounts.form.passwordLabel')}
              description={t('accounts.form.passwordDescription')}
              autoComplete="new-password"
              required
              withAsterisk
              {...form.getInputProps('password')}
            />
          )}
          <Group justify="flex-end" gap="sm">
            <Button variant="default" onClick={onClose} disabled={submitting}>
              {t('common.cancel')}
            </Button>
            <Button type="submit" loading={submitting} aria-busy={submitting}>
              {isEdit ? t('accounts.form.submitEdit') : t('accounts.form.submitCreate')}
            </Button>
          </Group>
        </Stack>
      </form>
    </Modal>
  );
}
