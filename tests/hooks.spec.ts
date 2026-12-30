import { test, expect } from '@playwright/test';

// Before All
test.beforeAll(async () => {
    console.log('Before All Executed');
});

// Before Each
test.beforeEach(async ({ page }) => {

    await page.goto(
        'https://parabank.parasoft.com/parabank/index.htm'
    );

    console.log('Before Each Executed');
});

// Test Case 01
test('TC-01 Verify Username Field', async ({ page }) => {

    await expect(page.locator('[name="username"]'))
        .toBeVisible();

    console.log('TC-01 Executed');
});

// Test Case 02
test('TC-02 Verify Password Field', async ({ page }) => {

    await expect(page.locator('[name="password"]'))
        .toBeVisible();

    console.log('TC-02 Executed');
});

// After Each
test.afterEach(async () => {
    console.log('After Each Executed');
});

// After All
test.afterAll(async () => {
    console.log('After All Executed');
});