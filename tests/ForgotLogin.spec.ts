import { test, expect } from '@playwright/test';

test('TC-01 Verify Forgot Login Navigation',
async ({ page }) => {

    await page.goto(
        'https://parabank.parasoft.com/parabank/index.htm'
    );

    await page.getByRole('link', {
        name: 'Forgot login info?'
    }).click();

    // Verify URL
    await expect(page).toHaveURL(/lookup\.htm/);

    // Verify Heading
    await expect(page.getByRole('heading', {
        name: 'Customer Lookup'
    })).toBeVisible();

    // Verify Button
    await expect(page.getByRole('button', {
        name: 'Find My Login Info'
    })).toBeVisible();

    console.log('Customer Lookup Navigation Passed');

});

//all fields blank verification
test('TC-02 Verify All Mandatory Fields Blank',
async ({ page }) => {

    await page.goto(
        'https://parabank.parasoft.com/parabank/lookup.htm'
    );

    // Submit empty form
    await page.getByRole('button', {
        name: 'Find My Login Info'
    }).click();

    // Soft Assertions

   


//code refactoring using array and loop
//here we are writing  7 times ,but what if 50 fields so to reduce this we are using code refactoring
// Array of Expected Error Messages

const errorMessages = [
    'First name is required.',
    'Last name is required.',
    'Address is required.',
    'City is required.',
    'State is required.',
    'Zip Code is required.',
    'Social Security Number is required.'
];

// Validate Error Messages Using Loop

for (const message of errorMessages) {

    await expect.soft(
        page.getByText(message)
    ).toBeVisible();

    console.log('Checked:', message);
}
});

test('TC-03 Verify Customer Lookup Without SSN',
async ({ page }) => {

    await page.goto(
        'https://parabank.parasoft.com/parabank/lookup.htm'
    );

    // Locate Customer Lookup Form
    const form = page.locator('#lookupForm');

    // Test Data
    const customerData = [
        { field: 'First Name:', value: 'Test' },
        { field: 'Last Name:', value: 'Customer' },
        { field: 'Address:', value: 'Demo Street' },
        { field: 'City:', value: 'Jaipur' },
        { field: 'State:', value: 'Rajasthan' },
        { field: 'Zip Code:', value: '302001' }
    ];

    // Fill and verify input fields
    for (const data of customerData) {

        const inputField = form.locator('tr')
            .filter({ hasText: data.field })
            .locator('input');

        await inputField.fill(data.value);

        await expect(inputField).toHaveValue(data.value);

        console.log('Validated:', data.field);
    }

    // Submit without SSN
    await form.getByRole('button', {
        name: 'Find My Login Info'
    }).click();

    // Verify SSN error message
    await expect(form.getByText(
        'Social Security Number is required.'
    )).toBeVisible();

    // Verify only one mandatory error
    await expect(form.getByText(/is required\./i))
        .toHaveCount(1);

    console.log('SSN Mandatory Validation Passed');

});