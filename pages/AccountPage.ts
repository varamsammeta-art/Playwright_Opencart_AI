import { Locator, Page } from '@playwright/test';

export class AccountPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly logoutLink: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.heading = page.locator('#content h2').filter({ hasText: 'My Account' });
        this.logoutLink = page.locator('#column-right a[href*="route=account/logout"]');
    }

    /** Checks whether the authenticated My Account page is displayed. */
    async isMyAccountPageVisible(): Promise<boolean> {
        return await this.heading.isVisible();
    }

    /** Navigates to the logout page. */
    async clickLogout(): Promise<void> {
        await this.logoutLink.click();
    }
}
