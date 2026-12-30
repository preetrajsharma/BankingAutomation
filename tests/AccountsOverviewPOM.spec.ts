import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../pages/RegistrationPage';
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';

test('TC-01 Verify Accounts Overview after Registration',
async ({ page }) => {

    const registrationPage = new RegistrationPage(page);

    const accountsPage = new AccountsOverviewPage(page);

    const username = 'preet' + Date.now();
    const password = 'Test@123';

    await registrationPage.navigate();

    await registrationPage.registerCustomer(username, password);

    await accountsPage.openAccountsOverview();

    await expect(accountsPage.accountTable).toBeVisible();

    await expect(accountsPage.accountNumber).toBeVisible();

    const accountNumber = await accountsPage.getAccountNumber();

    const balance = await accountsPage.getBalance();

    console.log('Account Number:', accountNumber);
    console.log('Balance:', balance);

    await expect(accountsPage.balance).toHaveText(/\d/);

});