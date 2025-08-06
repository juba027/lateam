import { expect, test } from '@playwright/test';
import LoginPage from '../pages/LoginPage';
import MenuPage from '../pages/MenuPage';

test.beforeEach(async ({ page }) => {
  await page.goto('https://saucedemo.com/');
  const loginPage = new LoginPage(page);
  await loginPage.saisirUsername('standard_user');
  await loginPage.saisirPassword('secret_sauce');
  await loginPage.clickLoginButton();
});

test('Menu Test @Menu', async ({ page }) => {
  const menuPage = new MenuPage(page);
  await menuPage.cliqueSurMenu();
  await expect(menuPage.elements.menuButton()).toBeVisible();
});

test('All items visible @ALlItems', async ({ page }) => {
  const menuPage = new MenuPage(page);
  await menuPage.cliqueSurMenu();
  await expect(menuPage.elements.allItemsLink()).toBeVisible();
});

test('LogOut works @Logout', async ({ page }) => {
  const menuPage = new MenuPage(page);
    await menuPage.cliqueSurMenu();
  await menuPage.cliqueSurLogout();
  await expect(page.url()).toBe('https://www.saucedemo.com/');
});
