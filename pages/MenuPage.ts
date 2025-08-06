import { Page } from "@playwright/test";

class MenuPage {
    page:Page;
    constructor(page: Page) {
        this.page = page;

    }
    elements = {
        menuButton: ()=> this.page.getByRole('button', { name: 'Open Menu' }),
        allItemsLink: ()=> this.page.getByText('All Items'),
        about: ()=> this.page.getByText('About'),
        logout: ()=> this.page.getByText('Logout'),
        resetAppState: ()=> this.page.getByText('Reset App State'),


    }
    async cliqueSurMenu(){
        await this.elements.menuButton().click();
    }
    async cliqueSurAllItems() {
        await this.elements.allItemsLink().click();
    }
    async cliqueSurAbout() {
        await this.elements.about().click();
    }
    
    async cliqueSurResetAppState() {
        await this.elements.resetAppState().click();
    }
    async cliqueSurLogout() {
        await this.elements.logout().click();
    }
}
export default MenuPage;
