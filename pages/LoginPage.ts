import { Page } from "@playwright/test";


class LoginPage {
    page: Page;
    constructor(page: Page) {
        this.page = page;
    }
    elements = {
        username: ()=> this.page.locator('[data-test="username"]'),
        password: ()=> this.page.locator('[data-test="password"]'),
        loginButton: ()=> this.page.getByText('Login'),
        errorMessage: ()=> this.page.locator('[data-test="error"]')
    };

    async saisirUsername(username: string) {
        await this.elements.username().fill(username);
    }
    async saisirPassword(password: string) {
        await this.elements.password().fill(password);
    }
    async clickLoginButton() {
        await this.elements.loginButton().click();
    }
    async getErrorMessage() {
        return this.elements.errorMessage();
    }

}
export default LoginPage;