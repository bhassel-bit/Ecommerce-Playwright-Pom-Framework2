const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { LoginPage } = require('../pages/LoginPage');
const { AccountPage } = require('../pages/AccountPage');
const { credentials } = require('../utils/credentials');
const { Sheet1: users } = require('../utils/testdata.json');
for (const data of users) {
    test(`TC02_Login - ${data.testName} @regression @datadriven${data.expectedResult === 'success' ? ' @sanity' : ''}`, async ({ page }) => {
        const home = new HomePage(page);
        const login = new LoginPage(page);
        const account = new AccountPage(page);
        const defaults = credentials();
        await home.goto();
        await home.openLogin();
        await login.login(data.username ?? defaults.username, data.password ?? defaults.password);
        if (data.expectedResult === 'success') {
            await expect(account.heading).toHaveText('My Account');
        } else {
            await expect(login.loginButton).toBeVisible();
            await expect(page).toHaveURL(/route=account\/login/);
        }
    });
}
