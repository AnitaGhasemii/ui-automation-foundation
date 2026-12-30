import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';

test('remove item from cart', async ({ page }) => {
  const homePage = new HomePage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);

  await homePage.navigate();
  await homePage.searchProduct('MacBook');
  await productPage.openFirstProduct();
  await productPage.addToCart();

  await cartPage.openCart();
  await cartPage.removeItem();

  await expect(cartPage.emptyMessage).toBeVisible();
});
