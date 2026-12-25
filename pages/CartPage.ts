import { Locator, Page } from '@playwright/test';

export class CartPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly cartRow: Locator;
    private readonly unitPrice: Locator;
    private readonly lineTotal: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.heading = page.getByRole('heading', { name: 'Shopping Cart', exact: false });
        this.cartRow = page.locator('#content form table tbody tr');
        this.unitPrice = this.cartRow.locator('td').nth(4);
        this.lineTotal = this.cartRow.locator('td').nth(5);
    }

    /** Checks whether the shopping cart page is displayed. */
    async isCartVisible(): Promise<boolean> {
        return await this.heading.isVisible();
    }

    /** Checks whether the named product is present in the cart. */
    async hasProduct(productName: string): Promise<boolean> {
        return await this.cartRow.filter({ hasText: productName }).count() > 0;
    }

    /** Reads the product quantity displayed in the cart. */
    async getQuantity(): Promise<string> {
        return await this.cartRow.locator('input[type="text"]').inputValue();
    }

    /** Reads the unit price displayed in the cart. */
    async getUnitPrice(): Promise<string> {
        return (await this.unitPrice.textContent())?.trim() ?? '';
    }

    /** Reads the product line total displayed in the cart. */
    async getLineTotal(): Promise<string> {
        return (await this.lineTotal.textContent())?.trim() ?? '';
    }

    /** Reads the cart total table as visible text. */
    async getTotalsText(): Promise<string> {
        return (await this.page.locator('#content table').last().textContent())?.replace(/\s+/g, ' ').trim() ?? '';
    }
}
