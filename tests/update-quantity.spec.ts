import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { ProductPage } from '../pages/ProductPage';
import { CartPage } from '../pages/CartPage';

test('update cart quantity', async ({ page }) => {
  const homePage = new HomePage(page);
  const productPage = new ProductPage(page);
  const cartPage = new CartPage(page);

  // ۱. جستجو و انتخاب محصول
  await homePage.navigate();
  await homePage.searchProduct('MacBook');
  await productPage.openFirstProduct();


  // ۲. اضافه کردن به سبد
  await productPage.addToCart();

  // ۳. رفتن به سبد خرید
  await cartPage.openCart();


  // ۴. تغییر تعداد از ۱ به ۲
  await cartPage.updateQuantity(2);

  // ۵. بررسی نتیجه
  await expect(cartPage.quantityInput).toHaveValue('2');
  await expect(cartPage.subTotal).toBeVisible();
});
