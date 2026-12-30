import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('Search with no results shows a message', async ({ page }) => {
  const homePage = new HomePage(page);

  await homePage.navigate();
  await homePage.searchProduct('xyz123notexist');

  // بررسی کن که پیام «محصولی پیدا نشد» آمده باشد
  await expect(page.locator('body')).toContainText(
    /no product|not found|matches your search/i
  );
});
