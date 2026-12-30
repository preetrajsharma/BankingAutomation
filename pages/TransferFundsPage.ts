import { Page, Locator } from '@playwright/test';

export class TransferFundsPage {

    readonly page: Page;
    readonly transferFundsLink: Locator;
    readonly amount: Locator;
    readonly fromAccount: Locator;
    readonly toAccount: Locator;
    readonly transferButton: Locator;
    readonly successMessage: Locator;

    constructor(page: Page) {

        this.page = page;

        this.transferFundsLink = page.getByRole('link', {
            name: 'Transfer Funds'
        });

        this.amount = page.locator('#amount');

        this.fromAccount = page.locator('#fromAccountId');

        this.toAccount = page.locator('#toAccountId');

        this.transferButton = page.getByRole('button', {
            name: 'Transfer'
        });

        this.successMessage = page.getByText(
            'Transfer Complete!'
        );
    }

    async openTransferFunds() {
        await this.transferFundsLink.click();
    }

    async transferMoney(
        amount: string,
        fromAccount: string,
        toAccount: string
    ) {

        await this.amount.fill(amount);

        await this.fromAccount.selectOption(fromAccount);

        await this.toAccount.selectOption(toAccount);

        await this.transferButton.click();
    }
}