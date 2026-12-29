import { test, expect } from '@playwright/test';

test('homepage opens and has title', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Your Store/);
});
