import { test, expect } from '@playwright/test';
import { registerCustomer } from '../utils/registration';

test('TC-01 Verify Successful Logout', async ({ page }) => {

    // Dynamic Customer Registration
    await registerCustomer(page);

    // Verify user is logged in
    await expect(page.getByRole('link', {
        name: 'Log Out'
    })).toBeVisible();

    // Click Logout
    await page.getByRole('link', {
        name: 'Log Out'
    }).click();

    // Verify Login Form
    await expect(page.locator('[name="username"]'))
        .toBeVisible();

    await expect(page.locator('[name="password"]'))
        .toBeVisible();

    // Verify Logout Link is no longer visible
    await expect(page.getByRole('link', {
        name: 'Log Out'
    })).toBeHidden();

    console.log('Logout Validation Passed');

});

//browser backbutton validation,suppose if customer log outs and then press back button ,confidential ac details should not be displayed
//related jira bug:RBQA-2
//pending investigation and retesting
test('TC-02 Verify Browser Back After Logout',
async ({ page }) => {

    await registerCustomer(page);

    // Navigate to Accounts Overview
    await page.getByRole('link', {
        name: 'Accounts Overview'
    }).click();

    // Verify account table before logout
    await expect(page.locator('#accountTable'))
        .toBeVisible();

    // Logout
    await page.getByRole('link', {
        name: 'Log Out'
    }).click();

    // Verify Login Form
    await expect(page.locator('[name="username"]'))
        .toBeVisible();

    // Press Browser Back Button
    await page.goBack();

    // Verify account details are hidden
    await expect(page.locator('#accountTable'))
        .toBeHidden();

    // Verify login form is visible
    await expect(page.locator('[name="username"]'))
        .toBeVisible();

    console.log('Browser Back Validation Passed');

});

test('TC-03 Verify Login Page After Logout and Refresh',
async ({ page }) => {

    await registerCustomer(page);

    // Logout
    await page.getByRole('link', {
        name: 'Log Out'
    }).click();

    // Verify login page
    await expect(page.locator('[name="username"]'))
        .toBeVisible();

    // Refresh current page
    await page.reload();

    // Verify login form remains visible
    await expect(page.locator('[name="username"]'))
        .toBeVisible();

    await expect(page.locator('[name="password"]'))
        .toBeVisible();

    console.log('Logout Refresh Validation Passed');

});