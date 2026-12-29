import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';

test('register a new account successfully', async ({ page }) => {
  const registerPage = new RegisterPage(page);

  // ایمیل یکتا بساز، چون ایمیل تکراری ثبت‌نام نمی‌شود
  const uniqueEmail = `test${Date.now()}@example.com`;

  // ۱) رفتن به صفحه ثبت‌نام
  await page.goto('/');
  await registerPage.openRegister();

  // ۲) پر کردن فرم ثبت‌نام
  await registerPage.fillForm('Test', 'User', uniqueEmail, '123456');

  // ۳) قبول قوانین و کلیک Continue
  await registerPage.agreeAndContinue();

  // ۴) بررسی پیام موفقیت
  // چون روی Locator صبر می‌کند، لازم نیست نگران سرعت سایت باشی
  await expect(page.locator('body')).toContainText(/Account Has Been Created|Success/i);
});
