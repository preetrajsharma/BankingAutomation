/// <reference types="node" />
import { Page, expect } from '@playwright/test';

export async function registerCustomer(page: Page) {

    const username = 'preetqa' + Date.now();
   const password = process.env.TEST_PASSWORD;

if (!password) {
    throw new Error('TEST_PASSWORD is missing in .env');
}

    await page.goto(
        'https://parabank.parasoft.com/parabank/register.htm'
    );

    await page.locator('[id="customer.firstName"]').fill('Preet');
    await page.locator('[id="customer.lastName"]').fill('Sharma');

    await page.locator('[id="customer.address.street"]')
        .fill('Malviya Nagar');

    await page.locator('[id="customer.address.city"]').fill('Jaipur');

    await page.locator('[id="customer.address.state"]').fill('Rajasthan');

    await page.locator('[id="customer.address.zipCode"]').fill('302001');

    await page.locator('[id="customer.phoneNumber"]').fill('2025550145');

    await page.locator('[id="customer.ssn"]').fill('000123456');

    await page.locator('[id="customer.username"]').fill(username);

    await page.locator('[id="customer.password"]').fill(password);

    await page.locator('[id="repeatedPassword"]').fill(password);

    await page.locator('[value="Register"]').click();

    await expect(page.getByText(
        'Your account was created successfully.'
    )).toBeVisible();

    return { username, password };
}