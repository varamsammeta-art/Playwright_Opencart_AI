import { Locator, Page } from '@playwright/test';

export class AdminCustomerPage {
    private readonly page: Page;

    // Locators
    private readonly heading: Locator;
    private readonly filterPanelButton: Locator;
    private readonly emailFilter: Locator;
    private readonly filterButton: Locator;
    private readonly customerRows: Locator;

    constructor(page: Page) {
        this.page = page;

        // Initialize locators with CSS selectors
        this.heading = page.getByRole('heading', { name: 'Customers' });
        this.filterPanelButton = page.locator('button#button-filter');
        this.emailFilter = page.locator('input[name="filter_email"]');
        this.filterButton = page.getByRole('button', { name: 'Filter' });
        this.customerRows = page.locator('table.table tbody tr');
    }

    /** Navigates to the admin customer list using the current user token. */
    async open(token: string): Promise<void> {
        await this.page.goto(`http://localhost/opencart/upload/admin/index.php?route=customer/customer&user_token=${token}`);
    }

    /** Checks whether the admin customer list is displayed. */
    async isCustomerListVisible(): Promise<boolean> {
        return await this.heading.isVisible();
    }

    /** Filters the customer list by email address. */
    async searchByEmail(email: string): Promise<void> {
        await this.filterPanelButton.click();
        await this.emailFilter.fill(email);
        await this.filterButton.click();
    }

    /** Checks whether a filtered customer row exists. */
    async hasCustomer(email: string): Promise<boolean> {
        return await this.customerRows.filter({ hasText: email }).count() > 0;
    }

    /** Opens the matching customer edit page. */
    async openCustomer(email: string): Promise<void> {
        await this.customerRows
            .filter({ hasText: email })
            .first()
            .locator('a[href*="customer/edit"]')
            .click();
    }

    /** Reads customer details from the admin edit form. */
    async getCustomerDetails(): Promise<{ firstName: string; lastName: string; email: string; status: string }> {
        return {
            firstName: await this.page.locator('#input-firstname').inputValue(),
            lastName: await this.page.locator('#input-lastname').inputValue(),
            email: await this.page.locator('#input-email').inputValue(),
            status: await this.page.locator('#input-status').inputValue(),
        };
    }
}
