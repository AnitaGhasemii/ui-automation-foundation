import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('login with invalid credentials shows warning', async ({ page }) => {
  const loginPage = new LoginPage(page);

await page.goto('/');

  await loginPage.openLogin();


  await loginPage.login('test@example.com', '123456');

  //warning
  await expect(loginPage.errorMessage).toContainText(/Warning|No match/i);

});
