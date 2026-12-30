import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test('TC-01 Verify Login with Blank Credentials', async ({ page }) => {

    const loginPage = new LoginPage(page);

    await loginPage.navigate();

    await loginPage.login('', '');

    await expect(page.getByText(
        'Please enter a username and password.'
    )).toBeVisible();

});