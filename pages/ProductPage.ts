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
        this.shoppingCartLink = page.locator('#top-links a[href*="route=checkout/cart"]');
    }

    /** Checks whether the product details page is displayed. */
    async isProductDetailsVisible(productName: string): Promise<boolean> {
        try {
            await this.heading.filter({ hasText: productName }).waitFor({ state: 'visible', timeout: 10000 });
            return true;
        } catch {
            return false;
        }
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
            await this.page.waitForFunction(
                () => {
                    const cart = document.querySelector('#cart');
                    return (cart?.textContent ?? '').includes('item(s)') &&
                        !(cart?.textContent ?? '').includes('0 item(s)');
                },
                undefined,
                { timeout: 10000 },
            );
            return true;
        } catch {
            return false;
        }
    }

    /** Opens the shopping cart from the success confirmation. */
    async openCart(): Promise<void> {
        await this.shoppingCartLink.click();
    }
}
