import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';
import * as allure from 'allure-js-commons';

test('add product to cart', async ({ page }) => {
  const homePage = new HomePage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);

  // دسته‌بندی تست در گزارش Allure
  await allure.epic('Shopping Cart');
  await allure.feature('Add to Cart');
  await allure.story('User adds a product to cart');

  await allure.step('Navigate to homepage', async () => {
    await page.goto('/');
  });

  await allure.step('Search for MacBook', async () => {
    await homePage.searchProduct('MacBook');
    await page.locator('#mz-product-grid-image-43').click();
  });

  await allure.step('Add product to cart', async () => {
    await productPage.addToCart();
  });

  await allure.step('Open cart and verify product', async () => {
    await cartPage.openCart();
    await expect(page.locator('body')).toContainText('MacBook');
  });

  // اسکرین‌شات از سبد خرید و چسباندنش به گزارش
  await allure.attachment('Cart snapshot', await page.screenshot(), {
    contentType: 'image/png',
  });
});
