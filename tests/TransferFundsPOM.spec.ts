import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../pages/RegistrationPage';
import { AccountsOverviewPage } from '../pages/AccountsOverviewPage';
import { OpenNewAccountPage } from '../pages/OpenNewAccountPage';
import { TransferFundsPage } from '../pages/TransferFundsPage';

test('TC-01 Verify Successful Fund Transfer',
async ({ page }) => {

    const registration = new RegistrationPage(page);
    const accounts = new AccountsOverviewPage(page);
    const newAccount = new OpenNewAccountPage(page);
    const transfer = new TransferFundsPage(page);

    // Step 1 - Customer Registration
    const username = 'preet' + Date.now();

    await registration.navigate();
    await registration.registerCustomer(username, 'Test@123');

    // Step 2 - Get First Account Number
    await accounts.openAccountsOverview();

    await expect(accounts.accountNumber).toBeVisible();

    const firstAccount =
        (await accounts.getAccountNumber()).trim();

    // Step 3 - Create Second Account
    await newAccount.createAccount(firstAccount);

    const secondAccount =
        await newAccount.getNewAccountNumber();

    expect(secondAccount).not.toBe(firstAccount);

    // Step 4 - Check Initial Balances
    await accounts.openAccountsOverview();

    const getBalance = async (account: string) => {

        const balanceCell = accounts.accountTable
            .locator('tbody tr')
            .filter({
                has: page.getByRole('link', {
                    name: account,
                    exact: true
                })
            })
            .locator('td').nth(1);

        await expect(balanceCell).toHaveText(/\d/);

        const text = await balanceCell.innerText();

        return Math.round(
            Number(text.replace(/[$,]/g, '').trim()) * 100
        );
    };

    const beforeDebit = await getBalance(firstAccount);
    const beforeCredit = await getBalance(secondAccount);

    console.log('First Account:', firstAccount);
    console.log('Second Account:', secondAccount);
    console.log('Before Debit:', beforeDebit / 100);
    console.log('Before Credit:', beforeCredit / 100);

    // Step 5 - Transfer $50
    await transfer.openTransferFunds();

    await transfer.transferMoney(
        '50',
        firstAccount,
        secondAccount
    );

    // Step 6 - Verify Success Message
    await expect(transfer.successMessage).toBeVisible();

    // Step 7 - Verify Updated Balances
    await accounts.openAccountsOverview();

    const afterDebit = await getBalance(firstAccount);
    const afterCredit = await getBalance(secondAccount);

    console.log('After Debit:', afterDebit / 100);
    console.log('After Credit:', afterCredit / 100);

    expect(afterDebit).toBe(beforeDebit - 5000);
    expect(afterCredit).toBe(beforeCredit + 5000);

});