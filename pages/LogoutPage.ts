import { Locator, Page } from '@playwright/test';

export class LogoutPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly continueLink: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.heading = page.getByRole('heading', { name: 'Account Logout' });
        this.continueLink = page.getByRole('link', { name: 'Continue' });
    }

    /** Checks whether the logout confirmation page is displayed. */
    async isLogoutPageVisible(): Promise<boolean> {
        return await this.heading.isVisible();
    }

    /** Continues to the application home page. */
    async clickContinue(): Promise<void> {
        await this.continueLink.click();
    }
}
