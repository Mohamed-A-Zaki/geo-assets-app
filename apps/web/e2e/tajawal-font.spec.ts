import { test, expect } from '@playwright/test';

test('serves Tajawal 400/500/700 from the app bundle', async ({ page }) => {
  const fontResponses: Array<{ url: string; status: number }> = [];
  const thirdPartyFontRequests: string[] = [];

  page.on('response', (response) => {
    if (/tajawal-.*\.woff2(?:\?|$)/.test(response.url())) {
      fontResponses.push({ url: response.url(), status: response.status() });
    }
  });

  page.on('request', (request) => {
    if (/fonts\.(googleapis|gstatic)\.com/.test(request.url())) {
      thirdPartyFontRequests.push(request.url());
    }
  });

  await page.goto('/register');
  await expect(page.getByRole('heading', { name: 'تسجيل مؤسسة' })).toBeVisible();

  const result = await page.evaluate(async () => {
    await document.fonts.ready;

    const weights = ['400', '500', '700'] as const;
    const faces = [];

    for (const weight of weights) {
      const loaded = await document.fonts.load(`${weight} 16px Tajawal`, 'مرحبا');
      faces.push({
        weight,
        faces: loaded.map((face) => ({
          family: face.family,
          status: face.status,
          weight: face.weight,
        })),
      });
    }

    return {
      faces,
      fontFamily: getComputedStyle(document.body).fontFamily,
    };
  });

  expect(result.fontFamily).toContain('Tajawal');

  for (const entry of result.faces) {
    expect(entry.faces.length, `weight ${entry.weight} did not load`).toBeGreaterThan(0);
    expect(
      entry.faces.every((face) => face.family.replace(/["']/g, '') === 'Tajawal'),
      `weight ${entry.weight} resolved to another family`,
    ).toBe(true);
    expect(
      entry.faces.every((face) => face.status === 'loaded'),
      `weight ${entry.weight} was not loaded`,
    ).toBe(true);
  }

  expect(fontResponses.length).toBeGreaterThan(0);
  expect(fontResponses.every((response) => response.status === 200)).toBe(true);
  expect(thirdPartyFontRequests).toEqual([]);
});
