import { expect, test, type Page } from '@playwright/test';

const API_URL = process.env.PLAYWRIGHT_API_URL ?? 'http://localhost:3000';

function uniqueSuffix(): string {
  return `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
}

async function fillRegistrationForm(
  page: Page,
  values: {
    organizationName: string;
    organizationEmail: string;
    adminName: string;
    adminEmail: string;
    password?: string;
  },
) {
  await page.getByLabel('اسم المؤسسة').fill(values.organizationName);
  await page.getByLabel('البريد الإلكتروني للتواصل').fill(values.organizationEmail);
  await page.getByLabel('اسم المسؤول').fill(values.adminName);
  await page.getByLabel('البريد الإلكتروني للمسؤول').fill(values.adminEmail);
  await page.getByLabel(/^كلمة المرور/).fill(values.password ?? 'Abcdef1!');
  await page.getByLabel('تأكيد كلمة المرور').fill(values.password ?? 'Abcdef1!');
}

test('registers an organization from the public page', async ({ page }) => {
  const suffix = uniqueSuffix();

  await page.goto('/register');
  await fillRegistrationForm(page, {
    organizationName: `مؤسسة ${suffix}`,
    organizationEmail: `contact-${suffix}@example.com`,
    adminName: 'مدير التسجيل',
    adminEmail: `admin-${suffix}@example.com`,
  });

  await page.getByRole('button', { name: 'تسجيل المؤسسة' }).click();

  await expect(
    page.getByRole('link', { name: 'الانتقال إلى تسجيل الدخول' }),
  ).toBeVisible({ timeout: 15_000 });
  await expect(page.getByRole('heading', { name: 'تم تسجيل المؤسسة' })).toBeVisible();
});

test('shows a duplicate admin email on the matching field and keeps the input', async ({
  page,
  request,
}) => {
  const suffix = uniqueSuffix();
  const adminEmail = `duplicate-${suffix}@example.com`;

  const seeded = await request.post(`${API_URL}/organizations/register`, {
    data: {
      organizationName: `مؤسسة أساسية ${suffix}`,
      organizationEmail: `contact-base-${suffix}@example.com`,
      adminName: 'مدير أساسي',
      adminEmail,
      password: 'Abcdef1!',
    },
  });
  expect(seeded.status()).toBe(201);

  await page.goto('/register');
  await fillRegistrationForm(page, {
    organizationName: `مؤسسة مكررة ${suffix}`,
    organizationEmail: `contact-duplicate-${suffix}@example.com`,
    adminName: 'مدير مكرر',
    adminEmail,
  });

  await page.getByRole('button', { name: 'تسجيل المؤسسة' }).click();

  await expect(page.getByText('البريد الإلكتروني للمسؤول مستخدم بالفعل')).toBeVisible({
    timeout: 15_000,
  });
  await expect(page.getByLabel('البريد الإلكتروني للمسؤول')).toHaveValue(adminEmail);
});
