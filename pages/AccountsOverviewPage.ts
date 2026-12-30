import { Page, Locator } from '@playwright/test';

export class AccountsOverviewPage {

    readonly page: Page;
    readonly accountsOverview: Locator;
    readonly accountTable: Locator;
    readonly accountNumber: Locator;
    readonly balance: Locator;

    constructor(page: Page) {

        this.page = page;

        this.accountsOverview = page.getByRole('link', {
            name: 'Accounts Overview'
        });

        this.accountTable = page.locator('#accountTable');

        this.accountNumber = page.locator(
            '#accountTable tbody tr:first-child td:nth-child(1) a'
        );

        this.balance = page.locator(
            '#accountTable tbody tr:first-child td:nth-child(2)'
        );
    }

    async openAccountsOverview() {
        await this.accountsOverview.click();
    }

    async getAccountNumber() {
        return await this.accountNumber.innerText();
    }

    async getBalance() {
        return await this.balance.innerText();
    }
}