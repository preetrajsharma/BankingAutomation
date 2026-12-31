import { test, expect } from '@playwright/test';
import { RegistrationPage } from '../pages/RegistrationPage';

test('TC-01 Verify Successful Customer Registration', async ({ page }) => {

    const registrationPage = new RegistrationPage(page);

    const username = 'preet' + Date.now();
    const password = process.env.TEST_PASSWORD;

if (!password) {
    throw new Error('TEST_PASSWORD is missing in .env');
}

    await registrationPage.navigate();

    await registrationPage.registerCustomer(username, password);

    await expect(page.getByText(
        'Your account was created successfully.',
        { exact: false }
    )).toBeVisible();



    // API Mocking.customer id is dynamic due to changing structure
await page.route('**/customers/*/accounts', async route => {

    const response = await route.fetch();

    const data = await response.json();

    data[0].balance = 50000;

    await route.fulfill({
        response,
        json: data
    });

});

// Open Accounts Overview
await page.getByRole('link', {
    name: 'Accounts Overview'
}).click();

// Verify mocked balance
await expect(
    page.locator('#accountTable tbody tr')
        .first().locator('td').nth(1)
).toHaveText(/\$50,?000\.00/);

// Pause to observe the result
//await page.pause();

});