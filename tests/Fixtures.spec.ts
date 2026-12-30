import { test, expect } from '@playwright/test';

test('TC-01 Verify Built-in Fixtures',
async ({ page, browser, context, browserName }) => {

    await page.goto(
        'https://parabank.parasoft.com/parabank/index.htm'
    );

    console.log('Browser Name:', browserName);

    console.log('Browser Version:', browser.version());

    console.log('Page Title:', await page.title());

    console.log('Current URL:', page.url());

    console.log('Total Pages:', context.pages().length);

    await expect(page.locator('[name="username"]'))
        .toBeVisible();

});