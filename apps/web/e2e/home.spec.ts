import { test, expect } from '@playwright/test';

test.describe('app shell', () => {
  test('renders the Arabic RTL frame by default', async ({ page }) => {
    await page.goto('/');

    await expect(page.locator('html')).toHaveAttribute('lang', 'ar');
    await expect(page.locator('html')).toHaveAttribute('dir', 'rtl');
    await expect(page.locator('header')).toHaveCSS('height', '56px');

    const navigation = page.getByRole('navigation', { name: 'التنقل الرئيسي' });
    await expect(navigation).toBeVisible();
    await expect(navigation).toHaveCSS('width', '240px');
    await expect(page.getByRole('heading', { level: 1, name: 'GeoAssets' })).toBeVisible();
    await expect(navigation.getByRole('link', { name: 'الرئيسية' })).toHaveAttribute(
      'aria-current',
      'page',
    );
  });

  test('shows only the Home entry in the navigation', async ({ page }) => {
    await page.goto('/');

    const navigation = page.getByRole('navigation', { name: 'التنقل الرئيسي' });
    await expect(navigation.getByRole('link')).toHaveCount(1);
  });

  test('switches to English LTR from the language menu without a reload', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: 'اللغة' }).click();
    await page.getByRole('menuitem', { name: 'الإنجليزية' }).click();

    await expect(page.locator('html')).toHaveAttribute('lang', 'en');
    await expect(page.locator('html')).toHaveAttribute('dir', 'ltr');
    await expect(page.getByRole('navigation', { name: 'Main navigation' })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Home' })).toBeVisible();
  });

  test('persists the dark theme across a reload', async ({ page }) => {
    await page.goto('/');

    await page.getByRole('button', { name: 'المظهر' }).click();
    await page.getByRole('menuitem', { name: 'داكن' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-mantine-color-scheme', 'dark');

    await page.reload();
    await expect(page.locator('html')).toHaveAttribute('data-mantine-color-scheme', 'dark');
  });

  test('returns to the OS preference when System is chosen', async ({ page }) => {
    await page.emulateMedia({ colorScheme: 'dark' });
    await page.goto('/');

    await page.getByRole('button', { name: 'المظهر' }).click();
    await page.getByRole('menuitem', { name: 'داكن' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-mantine-color-scheme', 'dark');

    await page.getByRole('button', { name: 'المظهر' }).click();
    await page.getByRole('menuitem', { name: 'النظام' }).click();
    await expect(page.locator('html')).toHaveAttribute('data-mantine-color-scheme', 'dark');

    await page.emulateMedia({ colorScheme: 'light' });
    await expect(page.locator('html')).toHaveAttribute('data-mantine-color-scheme', 'light');
  });

  test('reveals the skip link on focus and moves focus to the main content', async ({ page }) => {
    await page.goto('/');

    await page.keyboard.press('Tab');
    const skipLink = page.getByRole('link', { name: 'تخطي إلى المحتوى' });
    await expect(skipLink).toBeFocused();
    await expect(skipLink).toBeVisible();

    await page.keyboard.press('Enter');
    await expect(page.locator('#main-content')).toBeFocused();
  });

  test('opens and closes the mobile navigation from the burger', async ({ page }) => {
    await page.setViewportSize({ width: 480, height: 800 });
    await page.goto('/');

    const burger = page.getByRole('button', { name: 'التنقل الرئيسي' });
    await expect(burger).toBeVisible();

    const navigation = page.getByRole('navigation', { name: 'التنقل الرئيسي' });
    await burger.click();
    await expect(navigation).toBeVisible();

    await navigation.getByRole('link', { name: 'الرئيسية' }).click();
    // Closed mobile navbars slide off-canvas rather than unmounting.
    await expect(navigation).not.toBeInViewport();
  });
});
