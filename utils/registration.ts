/// <reference types="node" />

import { Page, expect } from '@playwright/test';
import { RegistrationPage } from '../pages/RegistrationPage';

export async function registerCustomer(page: Page) {

    // Generate dynamic username
    const username = 'preetqa' + Date.now();
    console.log('Generated Username:', username);

    // Read password from environment
    const password = process.env.TEST_PASSWORD;

    if (!password) {
        throw new Error('TEST_PASSWORD is missing in .env');
    }

    // Create Registration Page object
    const registrationPage = new RegistrationPage(page);

    // Navigate to registration page
    await registrationPage.navigate();

    // Register customer using POM
    await registrationPage.registerCustomer(
        username,
        password
    );

    // Verify successful registration
    await expect(
        page.getByText('Your account was created successfully.')
    ).toBeVisible();

    // Return generated credentials
    return { username, password };
}