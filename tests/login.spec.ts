import { expect, test } from "@playwright/test";
import LoginPage from "../pages/LoginPage";

test('Login Test @Login', async ({page}) => {
    await page.goto("https://saucedemo.com/");
    const loginPage = new LoginPage(page);
    await loginPage.saisirUsername("standard_user");
    await loginPage.saisirPassword("secret_sauce");
    await loginPage.clickLoginButton();
    await expect(page.url()).toBe('https://www.saucedemo.com/inventory.html'); 

});
test.fail('Login avec credentiels inccorects ', async ({page})=>{
    await page.goto("https://saucedemo.com/");
    const loginPage = new LoginPage(page);
    await loginPage.saisirUsername("standard_user");
    await loginPage.saisirPassword("wrong_password");
    await loginPage.clickLoginButton();
    await expect(page.url()).toBe('https://www.saucedemo.com/inventory.html'); 

    
})

