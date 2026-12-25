/**
 * Test Case: OpenCart login data-driven validation
 *
 * Tags: @master @sanity @datadriven @web
 */

import path from 'node:path';
import { test, expect } from '../../fixtures/pageFixtures';
import { DataProvider } from '../../utils/DataReader';
import { RandomDataUtil } from '../../utils/dataGenerator';

interface LoginDataRow {
    testName: string;
    TestName?: string;
    email: string;
    password: string;
    expected: 'success' | 'failure';
}

const loginDataPath = path.resolve(process.cwd(), 'testdata/opencart_logindata.json');
const loginRows = DataProvider.readJson(loginDataPath) as LoginDataRow[];

for (const [rowIndex, row] of loginRows.entries()) {
    const testName = row.testName || row.TestName || 'OpenCart login';
    const email = row.email?.trim() ? row.email : '';
    const password = row.password?.trim() ? row.password : '';

    test(`${testName} row ${rowIndex + 1} @master @sanity @datadriven @web`, async ({ homePage, registerPage, loginPage, accountPage, logoutPage }) => {
        await test.step('1) Navigate to the login page', async () => {
            await homePage.clickLogin();
            expect(await loginPage.isLoginPageVisible()).toBeTruthy();
        });

        await test.step('2) Submit the external-row credentials', async () => {
            await loginPage.login(email, password);
        });

        await test.step('3) Validate the expected authentication result', async () => {
            if (row.expected === 'success') {
                if (!await accountPage.isMyAccountPageVisible()) {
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
                    expect(await logoutPage.isLogoutPageVisible()).toBeTruthy();
                    await logoutPage.clickContinue();

                    await homePage.clickLogin();
                    await loginPage.login(email, password);
                }

                expect(await accountPage.isMyAccountPageVisible()).toBeTruthy();
            } else {
                const warning = await loginPage.getWarningText();
                expect(warning).toContain('Warning:');
                expect(await accountPage.isMyAccountPageVisible()).toBeFalsy();
            }
        });
    });
}
