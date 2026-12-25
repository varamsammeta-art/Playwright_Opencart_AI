/**
 * Test Case: Newly registered customer validation across UI, Admin, and MySQL
 *
 * Tags: @master @regression @db @end-to-end
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';
import { executeQuery } from '../../utils/dbClient';

test('New customer is consistent in frontend, Admin, and MySQL @master @regression @db @end-to-end', async ({
    page,
    homePage,
    registerPage,
    accountPage,
    adminLoginPage,
    adminCustomerPage,
}) => {
    const customer = {
        firstName: RandomDataUtil.getFirstName(),
        lastName: RandomDataUtil.getLastName(),
        email: `dbflow.${Date.now()}@example.com`,
        telephone: '1234567890',
        password: 'Test@123',
    };

    await test.step('1) Register a unique customer through the frontend', async () => {
        await homePage.clickRegister();
        expect(await registerPage.isRegistrationPageVisible(), 'Registration page should be displayed').toBeTruthy();

        await registerPage.completeRegistration(customer);

        expect(await registerPage.isSuccessVisible(), 'Account-created confirmation should be displayed').toBeTruthy();
        expect(await registerPage.isAccountNavigationVisible(), 'New account navigation should be visible').toBeTruthy();
    });

    await test.step('2) Log in and find the customer in the Admin Portal', async () => {
        await page.goto(process.env.ADMIN_URL || 'http://localhost/opencart/upload/admin/index.php');
        await adminLoginPage.login(
            process.env.ADMIN_USERNAME || 'admin',
            process.env.ADMIN_PASSWORD || 'admin',
        );
        await adminLoginPage.closeSecurityNotificationIfPresent();

        const userToken = new URL(page.url()).searchParams.get('user_token');
        expect(userToken, 'Admin login should provide a user token').not.toBeNull();

        await adminCustomerPage.open(userToken as string);
        expect(await adminCustomerPage.isCustomerListVisible(), 'Admin customer list should be displayed').toBeTruthy();

        await adminCustomerPage.searchByEmail(customer.email);
        expect(await adminCustomerPage.hasCustomer(customer.email), 'Customer should exist in Admin list').toBeTruthy();

        await adminCustomerPage.openCustomer(customer.email);

        const adminCustomer = await adminCustomerPage.getCustomerDetails();
        expect(adminCustomer.firstName, 'Admin first name should match frontend registration').toBe(customer.firstName);
        expect(adminCustomer.lastName, 'Admin last name should match frontend registration').toBe(customer.lastName);
        expect(adminCustomer.email, 'Admin email should match frontend registration').toBe(customer.email);
        expect(adminCustomer.status, 'Customer status should be Enabled').toBe('1');
    });

    await test.step('3) Verify exactly one matching customer in MySQL', async () => {
        const [rows] = await executeQuery(
            `SELECT firstname, lastname, email, status, date_added
             FROM oc_customer
             WHERE email = ?
             LIMIT 2`,
            [customer.email],
        );
        const customers = rows as Array<{
            firstname: string;
            lastname: string;
            email: string;
            status: number;
            date_added: Date | null;
        }>;

        expect(customers.length, 'Exactly one database customer should match the registered email').toBe(1);
        expect(customers[0].firstname, 'Database first name should match').toBe(customer.firstName);
        expect(customers[0].lastname, 'Database last name should match').toBe(customer.lastName);
        expect(customers[0].email, 'Database email should match').toBe(customer.email);
        expect(customers[0].status, 'Database customer status should be Enabled').toBe(1);
        expect(customers[0].date_added, 'Database date_added should exist').not.toBeNull();
    });
});
