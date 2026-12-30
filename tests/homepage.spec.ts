import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('homepage loads', async ({ page }) => {
  const homePage = new HomePage(page);
  await homePage.navigate();

  await expect(page).toHaveTitle(/Your Store/);

  await expect(homePage.featuredProducts).toBeVisible();
});
