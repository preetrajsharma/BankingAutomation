import { test, expect }
from '../fixtures/customerFixture';

// TC-01
test('@smoke Verify Accounts Overview',
async ({ loggedInPage }) => {

    await loggedInPage.getByRole('link', {
        name: 'Accounts Overview'
    }).click();

    await expect(
        loggedInPage.getByRole('heading', {
            name: 'Accounts Overview'
        })
    ).toBeVisible();

    console.log('Accounts Overview Passed');
});

// TC-02
test('@regression Verify Transfer Funds Page',
async ({ loggedInPage }) => {

    await loggedInPage.getByRole('link', {
        name: 'Transfer Funds'
    }).click();

    await expect(
        loggedInPage.getByRole('heading', {
            name: 'Transfer Funds'
        })
    ).toBeVisible();

    console.log('Transfer Funds Page Passed');
});