import test, { expect } from "@playwright/test";
const password = process.env.TEST_PASSWORD;

if (!password) {
    throw new Error('TEST_PASSWORD is missing in .env');
}


test('TC-001 Login with valid credentials', async ({ page }) => {

    await page.goto('https://parabank.parasoft.com/parabank/index.htm');
    await page.locator('[name="username"]').fill('preetqa18122601');
    await page.locator('[name="password"]').fill(password);
    await page.locator('[value="Log In"]').click();

    //assertion
    await expect(page.getByRole('heading',{name:'Accounts Overview'})).toBeVisible();
    //console logging
    console.log('TC-001-Test passed');
})

//tc02 data driven testing because of bug to verify all
const loginData= [
    {
        id:'TC-002',
        username:'preetqa18122601',
        password:'Test@12',
        expectedError:'The username and password could not be verified.'
    },
    {
        id:'TC-003',
        username:'preetqa1812260',
        password:password,
        expectedError:'The username and password could not be verified.'
    },
    {
        id:'TC-004',
        username:'preetqa1812601',
        password:'Test@12',
        expectedError:'The username and password could not be verified.'
    },
    {
        id:'TC-005',
        username:'preetqa18122601',
        password:'',
        expectedError:'Please enter a username and password.'
    },
    {
        id:'TC-006',
        username:'',
        password:password,
        expectedError:'Please enter a username and password.'
    },
    {
        id:'TC-007',
        username:'preetqa122601',
        password:'',
        expectedError:'Please enter a username and password.'
    },
    {
        id:'TC-008',
        username:'',
        password:'Test@12',
        expectedError:'Please enter a username and password.'
    },
    {
        id:'TC-009',
        username:'',
        password:'',
        expectedError:'Please enter a username and password.'
    },
    

];
//now implementing dynamic assertion because through it every test case's expected result can be verified seperately
loginData.forEach((data) => {

    test(`${data.id} - Negative Login Test`, async ({ page }) => {

        await page.goto('https://parabank.parasoft.com/parabank/index.htm');

        await page.locator('[name="username"]').fill(data.username);

        await page.locator('[name="password"]').fill(data.password);

        await page.locator('[value="Log In"]').click();

        // Assertion to view what is showing after submitting detils
        await expect(page.getByText(data.expectedError)).toBeVisible();
        //assertion to show the heading of a page to check whether the accsdashboard is open or not 
        await expect(page.getByRole('heading', {
    name: 'Accounts Overview'
})).not.toBeVisible();

        // Console logging
        console.log(`${data.id} - TEST PASSED`);

    });

});
// applying gitmerge concept,verify that the password field masks the entered characyters
test('Verify password field is masked', async ({ page }) => {
    await page.goto('https://parabank.parasoft.com/parabank/index.htm');

    const passwordField = page.locator('[name="password"]');

    await expect(passwordField).toHaveAttribute('type', 'password');
});

