import test, { expect } from "@playwright/test";
const password = process.env.TEST_PASSWORD;

if (!password) {
    throw new Error('TEST_PASSWORD is missing in .env');
}
//registration with valid details tc01
test('TC-001 Customer registration with valid details',async({page})=>{
    await page.goto('https://parabank.parasoft.com/parabank/register.htm');
    //creation of dynamic uername
    const username = 'preetqa'+Date.now();
    //we are creating new dynamicusername for test case 15 because we dont remember old username and we have to check if duplicate username is showing error
    console.log("Username: "+username);

    //firstname
    await page.locator('[id="customer.firstName"]').fill('preet');
//lastName
    await page.locator('[id="customer.lastName"]').fill('rajsharma');
//address
    await page.locator('[id="customer.address.street"]').fill('malviynagar');
//city
    await page.locator('[id="customer.address.city"]').fill('Jaipur');
//state
    await page.locator('[id="customer.address.state"]').fill('Rajasthan');
//zip code
    await page.locator('[id="customer.address.zipCode"]').fill('302001');    
//Customer number     
    await page.locator('[id="customer.phoneNumber"]').fill('2025550145');     
//SSN
    await page.locator('[id="customer.ssn"]').fill('000123456');
//username         
    await page.locator('[id="customer.username"]').fill(username);   
//password      
  await page.locator('[id="customer.password"]').fill(password);
//confirm password         
    await page.locator('[id="repeatedPassword"]').fill(password);
//register
    await page.locator('[value="Register"]').click();
//assertion    
    await expect(page.getByText('Your account was created successfully. You are now logged in.')).toBeVisible();


})

//registration without phone number tc02
test('TC-002 Customer registration without phonenumber',async({page})=>{
    await page.goto('https://parabank.parasoft.com/parabank/register.htm');
    //creation of dynamic uername
    const username = 'preetqa'+Date.now();

    //firstname
    await page.locator('[id="customer.firstName"]').fill('preet');
//lastName
    await page.locator('[id="customer.lastName"]').fill('rajsharma');
//address
    await page.locator('[id="customer.address.street"]').fill('malviynagar');
//city
    await page.locator('[id="customer.address.city"]').fill('Jaipur');
//state
    await page.locator('[id="customer.address.state"]').fill('Rajasthan');
//zip code
    await page.locator('[id="customer.address.zipCode"]').fill('302001');    
//Customer number 
//SSN
    await page.locator('[id="customer.ssn"]').fill('000123456');
//username         
    await page.locator('[id="customer.username"]').fill(username);   
//password      
    await page.locator('[id="customer.password"]').fill(password);
//confirm password         
    await page.locator('[id="repeatedPassword"]').fill(password);
//register
    await page.locator('[value="Register"]').click();
//assertion    
    await expect(page.getByText('Your account was created successfully. You are now logged in.')).toBeVisible();

})

//tc03 registration with all blank fields
test('TC-003 Registration with blank fields',async({page})=>{
    await page.goto('https://parabank.parasoft.com/parabank/register.htm');

    await page.locator('[value="Register"]').click();
    //make array of expected messages
    const errors=[
        'First name is required.',
        'Last name is required.',
        'Address is required.',
        'City is required.',
        'State is required.',
        'Zip Code is required.',
        'Social Security Number is required.',
        'Username is required.',
        'Password is required.',
        'Password confirmation is required.',
    ];
    //LOOP
    for(const message of errors){
        await expect(page.getByText(message,{exact:true})).toBeVisible();
    }
    await expect(page.getByText('Your account was created successfully.You are now logged in.')).not.toBeVisible();
})

//data driven testing - mandatory fields
const testData = [
 {id: 'TC-004', field: 'firstName', error: 'First name is required.' },
 {id: 'TC-005', field: 'lastName', error: 'Last name is required.' },
 {id: 'TC-006', field: 'address', error: 'Address is required.' },
 {id: 'TC-007', field: 'city', error: 'City is required.' },
 {id: 'TC-008', field: 'state', error: 'State is required.' },
 {id: 'TC-009', field: 'zipCode', error: 'Zip Code is required.' },
 {id: 'TC-010', field: 'ssn', error: 'Social Security Number is required.' },
 {id: 'TC-011', field: 'username', error: 'Username is required.' },
 {id: 'TC-012', field: 'password', error: 'Password is required.' },
 {id: 'TC-013', field: 'confirmPassword', error: 'Password confirmation is required.' },
]   
for(const data of testData) {
    test(`${data.id}-${data.field}blank`, async ({page}) => {
        await page.goto('https://parabank.parasoft.com/parabank/register.htm');
        //tc-4
        if(data.field !=='firstName'){
            await page.locator('[id="customer.firstName"]').fill('Preet');
        }
        //tc-5
        if(data.field !=='lastName'){
             await page.locator('[id="customer.lastName"]').fill('Sharma');
        }
        //tc06
        if(data.field !=='address'){
             await page.locator('[id="customer.address.street"]').fill('malviya Nagar');
        }
        //tc-07
        if(data.field !=='city'){
             await page.locator('[id="customer.address.city"]').fill('Jaipur');
        }
        //tc-08
          if(data.field !=='state'){
             await page.locator('[id="customer.address.state"]').fill('Rajasthan');
        }
        //tc-09
         if(data.field !=='zipCode'){
             await page.locator('[id="customer.address.zipCode"]').fill('302001');
         }
         //tc-10
        if(data.field !=='ssn'){
            await page.locator('[id="customer.ssn"]').fill('000123456');
        }
        //tc-11
        const username = 'preetqa'+Date.now();

         if(data.field !=='username'){
            await page.locator('[id="customer.username"]').fill(username);
     
        }
        //tc-12
        if(data.field !=='password'){
            await page.locator('[id="customer.password"]').fill(password);
        }
        //tc-13
        if(data.field !=='confirmPassword'){
            await page.locator('[id="repeatedPassword"]').fill(password);
        }
        //by this in every test case after filling form, the register  utton will click automatically
        await page.locator('[value="Register"]').click();

        //Dynamic assertion(all the displayed messages will be verified)
        await expect(page.getByText(data.error,{exact:true})).toBeVisible();
        //console logging
        console.log(data.id +"- Test Passed");
            



    });
}

//TC-014 resistration with duplicate username
test('TC-014 Customer registration with duplicate username',async({page})=>{
    await page.goto('https://parabank.parasoft.com/parabank/register.htm');
    //here we are giving duplicate username we want the rejection and want error message to pass the test
    const username = 'preetqa1797691783545';

     //firstname
    await page.locator('[id="customer.firstName"]').fill('preet');
//lastName
    await page.locator('[id="customer.lastName"]').fill('rajsharma');
//address
    await page.locator('[id="customer.address.street"]').fill('malviynagar');
//city
    await page.locator('[id="customer.address.city"]').fill('Jaipur');
//state
    await page.locator('[id="customer.address.state"]').fill('Rajasthan');
//zip code
    await page.locator('[id="customer.address.zipCode"]').fill('302001');    
//Customer number     
    await page.locator('[id="customer.phoneNumber"]').fill('2025550145');     
//SSN
    await page.locator('[id="customer.ssn"]').fill('000123456');
//username         
    await page.locator('[id="customer.username"]').fill(username);   
//password      
    await page.locator('[id="customer.password"]').fill(password);
//confirm password         
    await page.locator('[id="repeatedPassword"]').fill(password);
//register
    await page.locator('[value="Register"]').click();

    //duplicate username assertion
    await expect(page.getByText('This username already exists.')).toBeVisible();
    // to print this
    console.log("TC14-Test Passed");
});

test('TC-015 Customer registration with password mismatch',async({page})=>{
    await page.goto('https://parabank.parasoft.com/parabank/register.htm');
    //creation of dynamic uername
    const username = 'preetqa'+Date.now();
    //using dynamic username to avoid duplicate username error
    console.log("Username: "+username);

    //firstname
    await page.locator('[id="customer.firstName"]').fill('preet');
//lastName
    await page.locator('[id="customer.lastName"]').fill('rajsharma');
//address
    await page.locator('[id="customer.address.street"]').fill('malviynagar');
//city
    await page.locator('[id="customer.address.city"]').fill('Jaipur');
//state
    await page.locator('[id="customer.address.state"]').fill('Rajasthan');
//zip code
    await page.locator('[id="customer.address.zipCode"]').fill('302001');    
//Customer number     
    await page.locator('[id="customer.phoneNumber"]').fill('2025550145');     
//SSN
    await page.locator('[id="customer.ssn"]').fill('000123456');
//username         
    await page.locator('[id="customer.username"]').fill(username);   
//password      
    await page.locator('[id="customer.password"]').fill(password);
//confirm password      we are changing it to check functionality    
    await page.locator('[id="repeatedPassword"]').fill('Test@12346');
//register
    await page.locator('[value="Register"]').click();
//assertion    password mismatch
    await expect(page.getByText('Passwords did not match.')).toBeVisible();
    //console logging
    console.log("TC-015-TEST PASSED");


})

