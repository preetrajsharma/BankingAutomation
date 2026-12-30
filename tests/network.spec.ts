//network interception
import { test, expect } from '@playwright/test';
//NETWORK INTERCEPTION
test('Monitor Network Requests', async ({ page }) => {

    page.on('request', request => {
        console.log(request.method(), request.url());
    });

    await page.goto('https://parabank.parasoft.com/parabank/index.htm');

    await expect(page).toHaveTitle(/ParaBank/);

});

test('Block Images', async ({ page }) => {

    await page.route('**/*', route => {

        if (route.request().resourceType() === 'image') {
            return route.abort();
        }

        return route.continue();
    });

    await page.goto('https://parabank.parasoft.com/parabank/index.htm');

    await expect(page).toHaveTitle(/ParaBank/);

});

//API MOCKING
test('Mock Account Balance', async ({ page }) => {

    await page.route('https://bank.test/api/account', route => {
        return route.fulfill({
            status: 200,
            json: {
                accountNumber: 12345,
                balance: 50000
            }
        });
    });

    await page.route('https://bank.test/', route =>
        route.fulfill({
            contentType: 'text/html',
            body: `
                <h2 id="balance"></h2>
                <script>
                    fetch('/api/account')
                    .then(res => res.json())
                    .then(data => {
                        document.getElementById('balance')
                        .textContent = 'Balance: ' + data.balance;
                    });
                </script>
            `
        })
    );

    await page.goto('https://bank.test/');

    await expect(page.locator('#balance'))
        .toHaveText('Balance: 50000');

});