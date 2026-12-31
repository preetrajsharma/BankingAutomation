import { test, expect } from '@playwright/test';

// Test 1 - Monitor Network Requests
test('Monitor Network Requests', async ({ page }) => {

    const requests: string[] = [];

    page.on('request', request => {
        requests.push(request.method() + ' ' + request.url());
    });

    const response = await page.goto('index.htm');

    // Verify successful response
    expect(response?.ok()).toBe(true);

    // Verify GET request
    expect(requests.some(request =>
        /^GET .*\/index\.htm$/.test(request)
    )).toBe(true);

    await expect(page).toHaveTitle(/ParaBank/);

});

// Test 2 - Block Images
test('Block Images', async ({ page }) => {

    const blocked = new Set<string>();
    const failed = new Set<string>();

    page.on('requestfailed', request => {
        if (request.resourceType() === 'image') {
            failed.add(request.url());
        }
    });

    await page.route('**/*', route => {

        const request = route.request();

        if (request.resourceType() === 'image') {
            blocked.add(request.url());
            return route.abort();
        }

        return route.continue();
    });

    await page.goto('index.htm');

    await expect(page).toHaveTitle(/ParaBank/);

    // Verify that an intercepted image actually failed
    await expect.poll(() =>
        [...blocked].some(url => failed.has(url))
    ).toBe(true);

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