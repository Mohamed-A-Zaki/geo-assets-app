import { Container, Stack, Text, Title } from '@mantine/core';

export function HomePage() {
  return (
    <Container size="md" py="xl">
      <Stack gap="xs">
        <Title order={1}>GeoAssets</Title>
        <Text c="dimmed">نظام إدارة الأصول الجغرافية</Text>
      </Stack>
    </Container>
  );
}
