import type { SignInRequest } from '@geo/shared-types';
import { Alert, Button, PasswordInput, Stack, TextInput } from '@mantine/core';
import { useForm } from '@mantine/form';
import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useSession } from '../api/use-session';

interface SignInFormProps {
  onSuccess: () => void;
}

export function SignInForm({ onSuccess }: SignInFormProps) {
  const { t } = useTranslation();
  const { signIn } = useSession();
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const form = useForm<SignInRequest>({
    initialValues: { email: '', password: '' },
    validate: {
      email: (value) => (value.trim() ? null : t('auth.signIn.emailRequired')),
      password: (value) => (value ? null : t('auth.signIn.passwordRequired')),
    },
  });

  const handleSubmit = form.onSubmit(async (values) => {
    if (submitting) {
      return;
    }

    setError(null);
    setSubmitting(true);

    try {
      await signIn({ email: values.email.trim(), password: values.password });
      onSuccess();
    } catch {
      setError(t('auth.signIn.invalidCredentials'));
    } finally {
      setSubmitting(false);
    }
  });

  return (
    <form onSubmit={handleSubmit} noValidate>
      <Stack gap="md">
        {error ? (
          <Alert color="danger" role="alert" title={t('auth.signIn.errorTitle')}>
            {error}
          </Alert>
        ) : null}
        <TextInput
          label={t('auth.signIn.emailLabel')}
          description={t('auth.signIn.required')}
          type="email"
          autoComplete="email"
          inputMode="email"
          required
          withAsterisk
          {...form.getInputProps('email')}
        />
        <PasswordInput
          label={t('auth.signIn.passwordLabel')}
          description={t('auth.signIn.required')}
          autoComplete="current-password"
          required
          withAsterisk
          {...form.getInputProps('password')}
        />
        <Button type="submit" loading={submitting} aria-busy={submitting} fullWidth>
          {t('auth.signIn.submit')}
        </Button>
      </Stack>
    </form>
  );
}
