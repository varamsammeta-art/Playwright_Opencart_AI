import { Locator, Page } from '@playwright/test';

export class HomePage {
    private readonly page: Page;

    // Locators
    private readonly myAccountLink: Locator;
    private readonly registerLink: Locator;
    private readonly loginLink: Locator;
    private readonly logoutLink: Locator;
    private readonly searchInput: Locator;
    private readonly searchButton: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.myAccountLink = page.locator('#top-links a[href*="route=account/account"]');
        this.registerLink = page.locator('#top-links a[href*="route=account/register"]');
        this.loginLink = page.locator('#top-links a[href*="route=account/login"]');
        this.logoutLink = page.locator('#top-links a[href*="route=account/logout"]');
        this.searchInput = page.locator('input[name="search"]');
        this.searchButton = page.locator('#search button');
    }

    /** Opens the application home page. */
    async open(): Promise<void> {
        await this.page.goto(process.env.WEB_APP_URL || 'http://localhost/opencart/upload/');
    }

    /** Navigates to the registration page. */
    async clickRegister(): Promise<void> {
        await this.myAccountLink.click();
        await this.registerLink.click();
    }

    /** Navigates to the login page. */
    async clickLogin(): Promise<void> {
        await this.myAccountLink.click();
        await this.loginLink.click();
    }

    /** Logs out from the top-account menu when that option is available. */
    async clickLogout(): Promise<void> {
        await this.myAccountLink.click();
        await this.logoutLink.click();
    }

    /** Searches for a product from the main search field. */
    async search(productName: string): Promise<void> {
        await this.searchInput.fill(productName);
        await this.searchButton.click();
    }

    /** Checks whether authenticated account options are visible. */
    async isLogoutVisible(): Promise<boolean> {
        await this.myAccountLink.click();
        return await this.logoutLink.isVisible();
    }
}
