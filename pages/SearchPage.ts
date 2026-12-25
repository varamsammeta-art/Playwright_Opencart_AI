import { Locator, Page } from '@playwright/test';

export class SearchPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly productCards: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.heading = page.getByRole('heading', { name: 'Search -', exact: false });
        this.productCards = page.locator('.product-layout');
    }

    /** Checks whether the search results page is displayed. */
    async isSearchResultsVisible(): Promise<boolean> {
        return await this.heading.isVisible();
    }

    /** Checks whether the named product appears in the results. */
    async hasProduct(productName: string): Promise<boolean> {
        return await this.productCards.filter({ hasText: productName }).count() > 0;
    }

    /** Opens a product details page by its exact visible name. */
    async openProduct(productName: string): Promise<void> {
        await this.productCards
            .filter({ hasText: productName })
            .first()
            .getByRole('heading')
            .getByRole('link', { name: productName, exact: true })
            .click();
    }
}
