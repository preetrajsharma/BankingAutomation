import { test as base, expect, type Page }
from '@playwright/test';

import { registerCustomer }
from '../utils/registration';

// Define Custom Fixture Type
type MyFixtures = {
    loggedInPage: Page;
};

// Create Custom Fixture
export const test = base.extend<MyFixtures>({

    loggedInPage: async ({ page }, use) => {

        // Setup
        await registerCustomer(page);

        await expect(
            page.getByRole('link', { name: 'Log Out' })
        ).toBeVisible();

        console.log('Customer Logged In Successfully');

        // Provide logged-in page to test
        await use(page);

        // Teardown
        console.log('Test Execution Completed');
    }
});

export { expect };