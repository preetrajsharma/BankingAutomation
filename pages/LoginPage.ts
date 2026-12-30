import { Page, Locator } from '@playwright/test';

export class LoginPage {

    readonly page: Page;
    readonly username: Locator;
    readonly password: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.username = page.locator('[name="username"]');

        this.password = page.locator('[name="password"]');

        this.loginButton = page.getByRole('button', {
            name: 'Log In'
        });
    }

 async navigate() {
    await this.page.goto('index.htm');
}

    async login(user: string, pass: string) {

        await this.username.fill(user);

        await this.password.fill(pass);

        await this.loginButton.click();
    }
}