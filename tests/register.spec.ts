import { test, expect } from '@playwright/test';
import { RegisterPage } from '../pages/RegisterPage';
import { createUserData } from '../factories/data.factory';

test('register a new account successfully', async ({ page }) => {
  const registerPage = new RegisterPage(page);

  const user = createUserData();

  await page.goto('/');
  await registerPage.openRegister();

  await registerPage.fillForm(
    user.firstName,
    user.lastName,
    user.email,
    user.password,
  );

  await registerPage.agreeAndContinue();

  await expect(page.locator('body')).toContainText(/Account Has Been Created|Success/i);
});
