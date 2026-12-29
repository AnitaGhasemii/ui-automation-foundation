import { test, expect } from '@playwright/test';

// ۱) تست معمولی با تگ @smoke — فقط همین را با grep اجرا می‌کنیم
test('homepage loads @smoke', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveTitle(/Your Store/);
});

// ۲) skip — این تست اصلاً اجرا نمی‌شود
test.skip('feature not ready yet', async ({ page }) => {
  await page.goto('/');
  // این داخل هرگز اجرا نمی‌شود
});

// ۳) slow — تایم‌اوت این تست ۳ برابر می‌شود (۳۰ ثانیه ← ۹۰ ثانیه)
test('slow checkout flow', async ({ page }) => {
  test.slow();
  await page.goto('/');
  await expect(page).toHaveTitle(/Your Store/);
});

// ۴) skip شرطی — فقط اگر مرورگر Firefox بود، ردش کن
test('conditional skip in firefox', async ({ page, browserName }) => {
  test.skip(browserName === 'firefox', 'Skipped in Firefox due to known issue');
  await page.goto('/');
  await expect(page).toHaveTitle(/Your Store/);
});
