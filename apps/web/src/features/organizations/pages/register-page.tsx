import {
  Alert,
  Anchor,
  Button,
  Card,
  Container,
  PasswordInput,
  Stack,
  Text,
  TextInput,
  Title,
} from '@mantine/core';
import { useForm } from '@mantine/form';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useRegister } from '../hooks/use-register';
import {
  EMPTY_REGISTRATION_FORM,
  type RegisterOrganizationInput,
  type RegistrationFormValues,
} from '../types/registration';
import { registrationFormValidate } from '../types/registration-form-schema';

const LTR_INPUT_STYLES = { input: { direction: 'ltr' as const } };
const PASSWORD_TOGGLE_PROPS = { 'aria-label': 'إظهار كلمة المرور' };

export function RegisterPage() {
  const [registered, setRegistered] = useState(false);
  const form = useForm<RegistrationFormValues>({
    initialValues: EMPTY_REGISTRATION_FORM,
    validate: registrationFormValidate,
  });
  const register = useRegister(form);

  const handleSubmit = form.onSubmit(async (values) => {
    if (register.isPending) {
      return;
    }

    const input: RegisterOrganizationInput = {
      organizationName: values.organizationName,
      organizationEmail: values.organizationEmail,
      adminName: values.adminName,
      adminEmail: values.adminEmail,
      password: values.password,
    };

    try {
      await register.mutateAsync(input);
      setRegistered(true);
    } catch {
      // The mutation hook maps field errors and announces general failures.
    }
  });

  if (registered) {
    return (
      <Container size="xs">
        <Card withBorder padding="xl">
          <Stack gap="lg">
            <Title order={1}>تم تسجيل المؤسسة</Title>
            <Alert color="teal" title="تم التسجيل بنجاح" role="status" variant="light">
              تم إنشاء مؤسستك وحساب المسؤول الأول. يمكنك الآن الانتقال إلى تسجيل الدخول.
            </Alert>
            <Anchor component={Link} to="/login" fw={600}>
              الانتقال إلى تسجيل الدخول
            </Anchor>
            <Button
              variant="light"
              onClick={() => {
                form.reset();
                setRegistered(false);
              }}
            >
              تسجيل مؤسسة أخرى
            </Button>
          </Stack>
        </Card>
      </Container>
    );
  }

  return (
    <Container size="xs">
      <Card withBorder padding="xl">
        <Stack gap="lg">
          <div>
            <Title order={1}>تسجيل مؤسسة</Title>
            <Text c="dimmed" mt="xs">
              أنشئ مؤسستك وحساب المسؤول الأول. بعد التسجيل يمكنك تسجيل الدخول وإدارة مؤسستك.
            </Text>
          </div>

          <form onSubmit={handleSubmit} noValidate>
            <Stack gap="md">
              <TextInput
                label="اسم المؤسسة"
                name="organizationName"
                autoComplete="organization"
                maxLength={255}
                required
                {...form.getInputProps('organizationName')}
              />
              <TextInput
                label="البريد الإلكتروني للتواصل"
                name="organizationEmail"
                type="email"
                autoComplete="email"
                inputMode="email"
                maxLength={320}
                required
                styles={LTR_INPUT_STYLES}
                {...form.getInputProps('organizationEmail')}
              />
              <TextInput
                label="اسم المسؤول"
                name="adminName"
                autoComplete="name"
                maxLength={255}
                required
                {...form.getInputProps('adminName')}
              />
              <TextInput
                label="البريد الإلكتروني للمسؤول"
                name="adminEmail"
                type="email"
                autoComplete="email"
                inputMode="email"
                maxLength={320}
                required
                styles={LTR_INPUT_STYLES}
                {...form.getInputProps('adminEmail')}
              />
              <PasswordInput
                label="كلمة المرور"
                name="password"
                autoComplete="new-password"
                description="8 أحرف على الأقل، وتشمل حرفًا كبيرًا وحرفًا صغيرًا ورقمًا ورمزًا."
                required
                styles={LTR_INPUT_STYLES}
                visibilityToggleButtonProps={PASSWORD_TOGGLE_PROPS}
                {...form.getInputProps('password')}
              />
              <PasswordInput
                label="تأكيد كلمة المرور"
                name="confirmPassword"
                autoComplete="new-password"
                required
                styles={LTR_INPUT_STYLES}
                visibilityToggleButtonProps={PASSWORD_TOGGLE_PROPS}
                {...form.getInputProps('confirmPassword')}
              />
              <Button type="submit" loading={register.isPending} disabled={register.isPending} fullWidth>
                تسجيل المؤسسة
              </Button>
            </Stack>
          </form>
        </Stack>
      </Card>
    </Container>
  );
}
