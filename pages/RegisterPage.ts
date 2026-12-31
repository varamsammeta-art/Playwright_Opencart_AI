import { Locator, Page } from '@playwright/test';

export interface RegistrationData {
    firstName: string;
    lastName: string;
    email: string;
    telephone: string;
    password: string;
}

export class RegisterPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly firstName: Locator;
    private readonly lastName: Locator;
    private readonly email: Locator;
    private readonly telephone: Locator;
    private readonly password: Locator;
    private readonly passwordConfirm: Locator;
    private readonly privacyPolicy: Locator;
    private readonly continueButton: Locator;
    private readonly successHeading: Locator;
    private readonly accountLink: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.heading = page.getByRole('heading', { name: 'Register Account' });
        this.firstName = page.getByPlaceholder('First Name');
        this.lastName = page.getByPlaceholder('Last Name');
        this.email = page.getByPlaceholder('E-Mail');
        this.telephone = page.getByPlaceholder('Telephone');
        this.password = page.getByPlaceholder('Password', { exact: true });
        this.passwordConfirm = page.getByPlaceholder('Password Confirm');
        this.privacyPolicy = page.locator('input[name="agree"]');
        this.continueButton = page.getByRole('button', { name: 'Continue' });
        this.successHeading = page.getByRole('heading', { name: 'Your Account Has Been Created!' });
        this.accountLink = page.locator('#column-right a[href*="route=account/account"]');
    }

    /** Checks whether the registration form is displayed. */
    async isRegistrationPageVisible(): Promise<boolean> {
        try {
            await this.heading.waitFor({ state: 'visible', timeout: 10000 });
            return true;
        } catch {
            return false;
        }
    }

    /** Completes the customer registration form. */
    async completeRegistration(data: RegistrationData): Promise<void> {
        await this.firstName.fill(data.firstName);
        await this.lastName.fill(data.lastName);
        await this.email.fill(data.email);
        await this.telephone.fill(data.telephone);
        await this.password.fill(data.password);
        await this.passwordConfirm.fill(data.password);
        await this.privacyPolicy.check();
        await this.continueButton.click();
    }

    /** Checks whether the account-created confirmation is visible. */
    async isSuccessVisible(): Promise<boolean> {
        return await this.successHeading.isVisible();
    }

    /** Checks whether account navigation is available after registration. */
    async isAccountNavigationVisible(): Promise<boolean> {
        return await this.accountLink.isVisible();
    }
}
