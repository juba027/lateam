import {expect, test} from '@playwright/test';
import LoginPage from '../pages/LoginPage';
import MenuPage from '../pages/MenuPage';
import AddProductPage from '../pages/AddProductPage';

test.beforeEach(async ({ page }) => {
  await page.goto('https://saucedemo.com/');
  const loginPage = new LoginPage(page);
  await loginPage.saisirUsername('standard_user');
  await loginPage.saisirPassword('secret_sauce');
  await loginPage.clickLoginButton();
});

test('Add Product to Cart @smoke', async ({ page }) => {
  const addProductPage = new AddProductPage(page);
  await addProductPage.addProductToCart('sauce-labs-backpack');
    await expect(addProductPage.elements.cartBadge()).toBeVisible();
    const cartItemCount = await addProductPage.getCartItemCount();
    await expect(cartItemCount).toBe(1);
});

