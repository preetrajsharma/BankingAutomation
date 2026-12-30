import { Page, Locator } from '@playwright/test';

export class RegistrationPage {

    readonly page: Page;
    readonly firstName: Locator;
    readonly lastName: Locator;
    readonly address: Locator;
    readonly city: Locator;
    readonly state: Locator;
    readonly zipCode: Locator;
    readonly phone: Locator;
    readonly ssn: Locator;
    readonly username: Locator;
    readonly password: Locator;
    readonly confirmPassword: Locator;
    readonly registerButton: Locator;

    constructor(page: Page) {

        this.page = page;

        this.firstName = page.locator('[id="customer.firstName"]');
        this.lastName = page.locator('[id="customer.lastName"]');
        this.address = page.locator('[id="customer.address.street"]');
        this.city = page.locator('[id="customer.address.city"]');
        this.state = page.locator('[id="customer.address.state"]');
        this.zipCode = page.locator('[id="customer.address.zipCode"]');
        this.phone = page.locator('[id="customer.phoneNumber"]');
        this.ssn = page.locator('[id="customer.ssn"]');
        this.username = page.locator('[id="customer.username"]');
        this.password = page.locator('[id="customer.password"]');
        this.confirmPassword = page.locator('#repeatedPassword');
        this.registerButton = page.getByRole('button', { name: 'Register' });

    }
  async navigate() {
    await this.page.goto('register.htm');
}

async registerCustomer(user: string, pass: string) {

    await this.firstName.fill('Preet');
    await this.lastName.fill('Sharma');
    await this.address.fill('ABC Street');
    await this.city.fill('Jaipur');
    await this.state.fill('Rajasthan');
    await this.zipCode.fill('302001');
    await this.phone.fill('9876543210');
    await this.ssn.fill('123456789');
    await this.username.fill(user);
    await this.password.fill(pass);
    await this.confirmPassword.fill(pass);

    await this.registerButton.click();
}
}