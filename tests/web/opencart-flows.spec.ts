/**
 * Test Case: OpenCart customer and shopping flows
 *
 * Tags: @master @sanity @regression @web
 *
 * Steps:
 * 1) Validate registration
 * 2) Validate login success and failure
 * 3) Validate logout
 * 4) Validate product search and cart
 * 5) Run an end-to-end shopping journey
 */

import { test, expect } from '../../fixtures/pageFixtures';
import { RandomDataUtil } from '../../utils/dataGenerator';

test('Customer registration completes successfully @master @sanity @regression @web', async ({ homePage, registerPage }) => {
    const email = `playwright.${Date.now()}@example.com`;
    const password = 'Test@123';

    await test.step('1) Navigate to the registration page', async () => {
        await homePage.clickRegister();
        expect(await registerPage.isRegistrationPageVisible()).toBeTruthy();
    });

    await test.step('2) Complete registration with unique data', async () => {
        await registerPage.completeRegistration({
            firstName: RandomDataUtil.getFirstName(),
            lastName: RandomDataUtil.getLastName(),
            email,
            telephone: '1234567890',
            password,
        });
    });

    await test.step('3) Verify registration success and account navigation', async () => {
        expect(await registerPage.isSuccessVisible()).toBeTruthy();
        expect(await registerPage.isAccountNavigationVisible()).toBeTruthy();
        console.log(`✅ Registered customer: ${email}`);
    });
});

test('Valid customer login reaches My Account @master @sanity @regression @web', async ({ homePage, registerPage, loginPage, accountPage, logoutPage }) => {
    const email = `login.${Date.now()}@example.com`;
    const password = 'Test@123';

    await test.step('1) Create a valid customer account', async () => {
        await homePage.clickRegister();
        await registerPage.completeRegistration({
            firstName: RandomDataUtil.getFirstName(),
            lastName: RandomDataUtil.getLastName(),
            email,
            telephone: '1234567890',
            password,
        });
        expect(await registerPage.isSuccessVisible()).toBeTruthy();
        await accountPage.clickLogout();
        await logoutPage.clickContinue();
    });

    await test.step('2) Navigate to the login page', async () => {
        await homePage.clickLogin();
        expect(await loginPage.isLoginPageVisible()).toBeTruthy();
    });

    await test.step('3) Submit valid credentials', async () => {
        await loginPage.login(email, password);
    });

    await test.step('4) Verify the My Account dashboard', async () => {
        expect(await accountPage.isMyAccountPageVisible()).toBeTruthy();
    });
});

test('Invalid customer login is rejected @master @sanity @regression @web', async ({ homePage, loginPage }) => {
    await test.step('1) Navigate to the login page', async () => {
        await homePage.clickLogin();
        expect(await loginPage.isLoginPageVisible()).toBeTruthy();
    });

    await test.step('2) Submit invalid credentials', async () => {
        await loginPage.login(`invalid.${Date.now()}@example.com`, 'Invalid@123');
    });

    await test.step('3) Verify the warning and unsuccessful authentication', async () => {
        const warning = await loginPage.getWarningText();
        expect(warning).toContain('Warning: No match for E-Mail Address and/or Password.');
        expect(await loginPage.isLoginPageVisible()).toBeTruthy();
    });
});

test('Customer logout completes successfully @master @sanity @regression @web', async ({ homePage, registerPage, loginPage, accountPage, logoutPage }) => {
    const email = `logout.${Date.now()}@example.com`;
    const password = 'Test@123';

    await test.step('1) Create and log in with a valid customer account', async () => {
        await homePage.clickRegister();
        await registerPage.completeRegistration({
            firstName: RandomDataUtil.getFirstName(),
            lastName: RandomDataUtil.getLastName(),
            email,
            telephone: '1234567890',
            password,
        });
        expect(await registerPage.isSuccessVisible()).toBeTruthy();
        await accountPage.clickLogout();
        await logoutPage.clickContinue();
        await homePage.clickLogin();
        await loginPage.login(email, password);
        expect(await accountPage.isMyAccountPageVisible()).toBeTruthy();
    });

    await test.step('2) Open the logout option', async () => {
        await accountPage.clickLogout();
        expect(await logoutPage.isLogoutPageVisible()).toBeTruthy();
    });

    await test.step('3) Continue and verify authenticated options are gone', async () => {
        await logoutPage.clickContinue();
        expect(await homePage.isLogoutVisible()).toBeFalsy();
    });
});

test('Product search returns the expected product @master @sanity @regression @web', async ({ homePage, searchPage }) => {
    const productName = 'MacBook';

    await test.step('1) Search for a known product', async () => {
        await homePage.search(productName);
    });

    await test.step('2) Verify search results and product name', async () => {
        expect(await searchPage.isSearchResultsVisible()).toBeTruthy();
        expect(await searchPage.hasProduct(productName)).toBeTruthy();
    });
});

test('Selected product is added to the cart with the expected quantity @master @sanity @regression @web', async ({ homePage, searchPage, productPage, cartPage }) => {
    const productName = 'MacBook';
    const quantity = 2;

    await test.step('1) Search and open the product', async () => {
        await homePage.search(productName);
        await searchPage.openProduct(productName);
        expect(await productPage.isProductDetailsVisible(productName)).toBeTruthy();
    });

    await test.step('2) Set quantity and add to cart', async () => {
        await productPage.setQuantity(quantity);
        await productPage.addToCart();
        expect(await productPage.isSuccessVisible()).toBeTruthy();
    });

    await test.step('3) Open cart and verify product, quantity, and price', async () => {
        await productPage.openCart();
        expect(await cartPage.isCartVisible()).toBeTruthy();
        expect(await cartPage.hasProduct(productName)).toBeTruthy();
        expect(await cartPage.getQuantity()).toBe(String(quantity));
        expect(await cartPage.getUnitPrice()).toBe('$602.00');
        expect(await cartPage.getLineTotal()).toBe('$1,204.00');
        expect(await cartPage.getTotalsText()).toContain('Total: $1,204.00');
    });
});

test('Complete registration, re-login, search, and cart journey succeeds @master @sanity @regression @end-to-end @web', async ({ homePage, registerPage, accountPage, loginPage, logoutPage, searchPage, productPage, cartPage }) => {
    const email = `e2e.${Date.now()}@example.com`;
    const password = 'Test@123';
    const productName = 'MacBook';
    const quantity = 2;

    await test.step('1) Register a unique customer', async () => {
        await homePage.clickRegister();
        await registerPage.completeRegistration({
            firstName: RandomDataUtil.getFirstName(),
            lastName: RandomDataUtil.getLastName(),
            email,
            telephone: '1234567890',
            password,
        });
        expect(await registerPage.isSuccessVisible()).toBeTruthy();
    });

    await test.step('2) Log out and log back in', async () => {
        await accountPage.clickLogout();
        expect(await logoutPage.isLogoutPageVisible()).toBeTruthy();
        await logoutPage.clickContinue();
        await homePage.clickLogin();
        await loginPage.login(email, password);
        expect(await accountPage.isMyAccountPageVisible()).toBeTruthy();
    });

    await test.step('3) Search and add the product', async () => {
        await homePage.search(productName);
        expect(await searchPage.hasProduct(productName)).toBeTruthy();
        await searchPage.openProduct(productName);
        await productPage.setQuantity(quantity);
        await productPage.addToCart();
        expect(await productPage.isSuccessVisible()).toBeTruthy();
    });

    await test.step('4) Validate cart product, quantity, price, and total', async () => {
        await productPage.openCart();
        expect(await cartPage.isCartVisible()).toBeTruthy();
        expect(await cartPage.hasProduct(productName)).toBeTruthy();
        expect(await cartPage.getQuantity()).toBe(String(quantity));
        expect(await cartPage.getUnitPrice()).toBe('$602.00');
        expect(await cartPage.getLineTotal()).toBe('$1,204.00');
        expect(await cartPage.getTotalsText()).toContain('Total: $1,204.00');
    });
});
