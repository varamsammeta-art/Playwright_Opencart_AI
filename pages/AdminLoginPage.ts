import { Locator, Page } from '@playwright/test';

export class AdminLoginPage {
    private readonly page: Page;

    // Locators
    private readonly usernameInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    private readonly securityModalClose: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.usernameInput = page.getByLabel('Username');
        this.passwordInput = page.getByLabel('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.securityModalClose = page.locator('#modal-security button.close');
    }

    /** Logs in to the OpenCart admin portal. */
    async login(username: string, password: string): Promise<void> {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    /** Closes the optional OpenCart security notification. */
    async closeSecurityNotificationIfPresent(): Promise<void> {
        if (await this.securityModalClose.isVisible()) {
            await this.securityModalClose.click();
        }
    }
}
