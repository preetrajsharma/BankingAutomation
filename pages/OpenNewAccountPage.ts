import { Page, Locator } from '@playwright/test';

export class OpenNewAccountPage {

    readonly page: Page;
    readonly openAccountLink: Locator;
    readonly accountType: Locator;
    readonly fromAccount: Locator;
    readonly openAccountButton: Locator;
    readonly newAccountNumber: Locator;

    constructor(page: Page) {

        this.page = page;

        this.openAccountLink = page.getByRole('link', {
            name: 'Open New Account'
        });

        this.accountType = page.locator('#type');

        this.fromAccount = page.locator('#fromAccountId');

        this.openAccountButton = page.getByRole('button', {
            name: 'Open New Account'
        });

        this.newAccountNumber = page.locator('#newAccountId');
    }

    async createAccount(accountNumber: string) {

        await this.openAccountLink.click();

        await this.accountType.selectOption({
            label: 'SAVINGS'
        });

        await this.fromAccount.selectOption(accountNumber);

        await this.openAccountButton.click();
    }

    async getNewAccountNumber() {
        await this.newAccountNumber.waitFor({ state: 'visible' });
        return (await this.newAccountNumber.innerText()).trim();
    }
}