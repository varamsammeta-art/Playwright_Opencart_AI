import { Locator, Page } from '@playwright/test';

export class LoginPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly emailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;
    private readonly warningAlert: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.heading = page.getByRole('heading', { name: 'Returning Customer' });
        this.emailInput = page.getByLabel('E-Mail Address');
        this.passwordInput = page.getByLabel('Password');
        this.loginButton = page.getByRole('button', { name: 'Login' });
        this.warningAlert = page.locator('.alert-danger');
    }

    /** Checks whether the login page is displayed. */
    async isLoginPageVisible(): Promise<boolean> {
        return await this.heading.isVisible();
    }

    /** Logs in with the supplied customer credentials. */
    async login(email: string, password: string): Promise<void> {
        await this.emailInput.fill(email);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    /** Reads the authentication warning displayed after login. */
    async getWarningText(): Promise<string> {
        return await this.warningAlert.textContent() ?? '';
    }
}
