import { test, expect } from '@playwright/test';
import { registerCustomer } from '../utils/registration';
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';

test('TC-01 Verify Accounts Overview after Registration',
async ({ page }) => {

   const accountsPage = new AccountsOverviewPage(page);

await registerCustomer(page);

    await accountsPage.openAccountsOverview();

    await expect(accountsPage.accountTable).toBeVisible();

    await expect(accountsPage.accountNumber).toBeVisible();

    const accountNumber = await accountsPage.getAccountNumber();

    const balance = await accountsPage.getBalance();

    console.log('Account Number:', accountNumber);
    console.log('Balance:', balance);

    await expect(accountsPage.balance).toHaveText(/\d/);

});