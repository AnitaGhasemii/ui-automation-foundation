import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test('search for MacBook from homepage', async ({ page }) => {
  const homePage = new HomePage(page);

  // رفتن به صفحه اصلی
  await homePage.navigate();

  // سرچ کردن MacBook با متد Page Object
  await homePage.searchProduct('MacBook');

  // بررسی نتیجه؛ expect فقط داخل تست است، نه داخل Page Object
  await expect(page.locator('body')).toContainText('MacBook');
});
