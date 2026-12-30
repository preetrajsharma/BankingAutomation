import { test, expect } from '@playwright/test';

import customerData from '../testData/customerData.json';

// Loop through customer data
for (const customer of customerData) {

    test(`Verify SSN mandatory for ${customer.firstName}`,
    async ({ page }) => {

        await page.goto(
            'https://parabank.parasoft.com/parabank/lookup.htm'
        );

        // Fill customer details
        await page.locator('#firstName')
            .fill(customer.firstName);

        await page.locator('#lastName')
            .fill(customer.lastName);

        await page.locator('[name="address.street"]')
            .fill(customer.address);

        await page.locator('[name="address.city"]')
            .fill(customer.city);

        await page.locator('[name="address.state"]')
            .fill(customer.state);

        await page.locator('[name="address.zipCode"]')
            .fill(customer.zipCode);

        // Leave SSN blank
        await page.getByRole('button', {
            name: 'Find My Login Info'
        }).click();

        // Validate error message
        await expect(page.getByText(
            'Social Security Number is required.'
        )).toBeVisible();

        console.log(
            'Validation Passed for:', customer.firstName
        );

    });
}