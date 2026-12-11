import { Paper, SegmentedControl, Stack, Text, Title } from '@mantine/core';
import { useTranslation } from 'react-i18next';
import { useLocation, useNavigate } from 'react-router-dom';
import { isLanguage, type Language } from '@/shared/i18n/direction';
import { getSignInRedirectPath } from '../components/require-auth';
import { SignInForm } from '../components/sign-in-form';

export function SignInPage() {
  const { t, i18n } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();
  const language: Language = isLanguage(i18n.language) ? i18n.language : 'ar';
  const redirectTo = getSignInRedirectPath(location.search);

  return (
    <main className="flex min-h-screen items-center justify-center bg-canvas px-4 py-10">
      <Paper component="section" p="xl" w="100%" maw={420} withBorder aria-labelledby="sign-in-heading">
        <Stack gap="lg">
          <Stack gap={4} align="center">
            <Title order={1} id="sign-in-heading" ta="center">
              {t('app.name')}
            </Title>
            <Text c="dimmed" ta="center">
              {t('app.tagline')}
            </Text>
          </Stack>
          <SignInForm onSuccess={() => navigate(redirectTo, { replace: true })} />
          <SegmentedControl
            value={language}
            onChange={(value) => {
              if (isLanguage(value)) {
                void i18n.changeLanguage(value);
              }
            }}
            data={[
              { value: 'ar', label: t('language.arabic') },
              { value: 'en', label: t('language.english') },
            ]}
            aria-label={t('language.label')}
            fullWidth
          />
        </Stack>
      </Paper>
    </main>
  );
}
