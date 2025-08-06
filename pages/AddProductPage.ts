import { Page, Locator } from "@playwright/test";

export class AddProduct {
    readonly page: Page;

    constructor(page: Page) {
        this.page = page;
    }

    elements = {
        addToCartButton: (productId: string): Locator => 
            this.page.locator(`[data-test="add-to-cart-${productId}"]`),

        cartIcon: (): Locator => 
            this.page.locator('[data-test="shopping-cart-link"]'),

        cartBadge: (): Locator => 
            this.page.locator('.shopping_cart_badge'),

        productList: (): Locator => 
            this.page.locator('.inventory_list'),
    };

    async addProductToCart(productName: string) {
        await this.elements.addToCartButton(productName).click();
    }

    async getCartItemCount(): Promise<number> {
        const badge = this.elements.cartBadge();
        if (await badge.isVisible()) {
            const count = await badge.textContent();
            return parseInt(count || "0", 10);
        }
        return 0;
    }
}
export default AddProduct;
