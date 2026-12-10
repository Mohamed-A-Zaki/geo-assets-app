import { test, expect } from '@playwright/test';

test('registration shell renders in RTL', async ({ page }) => {
  await page.goto('/register');

  await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
  await expect(page.getByRole('heading', { name: 'تسجيل مؤسسة' })).toBeVisible();
  await expect(page.getByRole('navigation', { name: 'التنقل الرئيسي' })).toBeVisible();
});
