import { Locator, Page } from '@playwright/test';

export class ProductPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly quantityInput: Locator;
    private readonly addToCartButton: Locator;
    private readonly successAlert: Locator;
    private readonly shoppingCartLink: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.heading = page.locator('#content h1');
        this.quantityInput = page.locator('input#input-quantity');
        this.addToCartButton = page.getByRole('button', { name: 'Add to Cart' });
        this.successAlert = page.locator('.alert-success');
        this.shoppingCartLink = this.successAlert.getByRole('link', { name: 'shopping cart' });
    }

    /** Checks whether the product details page is displayed. */
    async isProductDetailsVisible(productName: string): Promise<boolean> {
        return await this.heading.filter({ hasText: productName }).isVisible();
    }

    /** Sets the quantity to add. */
    async setQuantity(quantity: number): Promise<void> {
        await this.quantityInput.fill(String(quantity));
    }

    /** Adds the product to the shopping cart. */
    async addToCart(): Promise<void> {
        await this.addToCartButton.click();
    }

    /** Checks whether the product-added confirmation is visible. */
    async isSuccessVisible(): Promise<boolean> {
        try {
            await this.successAlert.waitFor({ state: 'visible', timeout: 5000 });
            return await this.successAlert.isVisible();
        } catch {
            return false;
        }
    }

    /** Opens the shopping cart from the success confirmation. */
    async openCart(): Promise<void> {
        await this.shoppingCartLink.click();
    }
}
