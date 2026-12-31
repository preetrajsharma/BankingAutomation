import { registerCustomer } from '../utils/registration';
import { LoginPage } from '../pages/LoginPage';
import test, { expect } from "@playwright/test";
const password = process.env.TEST_PASSWORD;

if (!password) {
    throw new Error('TEST_PASSWORD is missing in .env');
}
test('TC-001 Login with valid credentials', async ({ page }) => {

    // Step 1 - Register a new customer
    const customer = await registerCustomer(page);

    // Step 2 - Logout after registration
    await page.getByRole('link', {
        name: 'Log Out'
    }).click();

    // Step 3 - Login using newly created credentials
    const loginPage = new LoginPage(page);

    await loginPage.login(customer.username, customer.password);

    // Step 4 - Verify successful login
    await expect(page.getByRole('heading', {
        name: 'Accounts Overview'
    })).toBeVisible();

    console.log('TC-001 Test Passed');
});

// Data-Driven Negative Login Testing

const invalidError =
    'The username and password could not be verified.';

const requiredError =
    'Please enter a username and password.';

const loginData = [
    {
        id: 'TC-002',
        user: 'valid',
        pass: 'invalid',
        expectedError: invalidError
    },
    {
        id: 'TC-003',
        user: 'invalid',
        pass: 'valid',
        expectedError: invalidError
    },
    {
        id: 'TC-004',
        user: 'invalid',
        pass: 'invalid',
        expectedError: invalidError
    },
    {
        id: 'TC-005',
        user: 'valid',
        pass: 'blank',
        expectedError: requiredError
    },
    {
        id: 'TC-006',
        user: 'blank',
        pass: 'valid',
        expectedError: requiredError
    },
    {
        id: 'TC-007',
        user: 'invalid',
        pass: 'blank',
        expectedError: requiredError
    },
    {
        id: 'TC-008',
        user: 'blank',
        pass: 'invalid',
        expectedError: requiredError
    },
    {
        id: 'TC-009',
        user: 'blank',
        pass: 'blank',
        expectedError: requiredError
    }
] as const;

loginData.forEach((data) => {

    test(`${data.id} - Negative Login Test`, async ({ page }) => {

        const loginPage = new LoginPage(page);

        let username = '';
        let testPassword = '';

        // Prepare username
        if (data.user === 'valid') {

            const customer = await registerCustomer(page);

            username = customer.username;

            await page.getByRole('link', {
                name: 'Log Out'
            }).click();

        } else {

            await loginPage.navigate();

            if (data.user === 'invalid') {
                username = 'unknown' + Date.now();
            }
        }

        // Prepare password
        if (data.pass === 'valid') {
            testPassword = password;
        } else if (data.pass === 'invalid') {
            testPassword = password === 'WrongInput123'
                ? 'OtherWrongInput456'
                : 'WrongInput123';
        }

        // Perform login
        await loginPage.login(username, testPassword);

        // Verify expected error
        await expect(
            page.getByText(data.expectedError)
        ).toBeVisible();

        // Verify dashboard is not accessible
        await expect(page.getByRole('heading', {
            name: 'Accounts Overview'
        })).not.toBeVisible();

        console.log(`${data.id} - TEST PASSED`);

    });

});


// applying gitmerge concept,verify that the password field masks the entered characyters
test('Verify password field is masked', async ({ page }) => {
    await page.goto('index.htm');

    const passwordField = page.locator('[name="password"]');

    await expect(passwordField).toHaveAttribute('type', 'password');
});

