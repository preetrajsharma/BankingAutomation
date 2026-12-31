import { test, expect } from '@playwright/test';
import { registerCustomer } from '../utils/registration';

const accountData = [
    { id: 'TC-02', type: 'CHECKING' },
    { id: 'TC-03', type: 'SAVINGS' }
];

accountData.forEach((data) => {

    test(`${data.id} - Open ${data.type} Account`,
    async ({ page }) => {
test.setTimeout(90000);
        // Login code
        
  // Dynamic Customer Registration
await registerCustomer(page);

// Navigate to Accounts Overview
await page.getByRole('link', {
    name: 'Accounts Overview'
}).click();

    //assertion
    await expect(page.getByRole('heading',{name:'Accounts Overview'})).toBeVisible();
    
    //web table handling
    const firstRow = page.locator('#accountTable tbody tr').first();
    //extracting account number
    const accountNumber = await firstRow.locator('td').nth(0).innerText();
    //extracting balance 
    const balanceText = await firstRow.locator('td').nth(1).innerText();
    //extracting available amount
    const availableAmount = await firstRow.locator('td').nth(2).innerText();

    //console logging
    console.log('Account Number:',accountNumber);
    console.log('Balance:',balanceText);
    console.log('Available Amount:',availableAmount);

    //string to number version,Next Concept: String to Number Conversion
//1. What is it?String format mein stored numeric data ko number mein convert karna.
//2. Why do we need it?
// innerText() ne hume $515.50 string format mein diya hai.
//Hume financial calculation karni hai.
//$515.50 − $100 = $415.50
//Iske liye currency symbol remove karke numeric value chahiye.
// String to Number Conversion

const balance = Number(balanceText.replace(/[$,]/g, ''));

const availableBalance = Number(
    availableAmount.replace(/[$,]/g, '')
);

console.log('Numeric Balance:', balance);
console.log('Available Balance:', availableBalance);

console.log(typeof balanceText);
console.log(typeof balance);

    
   



        // Dropdown handling
        await page.getByRole('link', {
    name: 'Open New Account'
}).click();

await expect(page.getByRole('heading', {
    name: 'Open New Account'
})).toBeVisible();

const accountType = page.locator('#type');

await accountType.selectOption({
    label: data.type
});

        // Assertions
        // Verify selected account type
await expect(accountType.locator('option:checked'))
    .toHaveText(data.type);

// Verify total dropdown options
await expect(accountType.locator('option'))
    .toHaveCount(2);

// Verify available account types
await expect(accountType.locator('option'))
    .toHaveText(['CHECKING', 'SAVINGS']);

console.log(`${data.id} - Dropdown validation passed`);

// Dynamic Funding Account Selection,dropdown handling

const fundingAccount = page.locator('#fromAccountId');

await fundingAccount.selectOption({
    label: accountNumber.trim()
});

// Assertion
await expect(fundingAccount.locator('option:checked'))
    .toHaveText(accountNumber.trim());

console.log('Funding account selected:', accountNumber);

// Minimum Deposit Extraction

const depositText = await page
    .getByText('A minimum of')
    .innerText();

console.log('Deposit Text:', depositText);

// Extract amount using Regex

const match = depositText.match(/\$([\d,]+\.\d{2})/);

if (!match) {
    throw new Error('Minimum deposit amount not found');
}

const minimumDeposit = Number(match[1].replace(/,/g, ''));

console.log('Minimum Deposit:', minimumDeposit);

// Calculate Expected Remaining Balance

const expectedBalance = balance - minimumDeposit;

console.log('Expected Balance:', expectedBalance);

// Open New Account

await page.getByRole('button', {
    name: 'Open New Account'
}).click();

// Verify account creation

await expect(page.getByRole('heading', {
    name: 'Account Opened!'
})).toBeVisible();

console.log('New Account Created Successfully');

// Extract New Account Number

const newAccount = page.locator('#newAccountId');

await expect(newAccount).toHaveText(/^\d+$/);

const newAccountNumber = (await newAccount.innerText()).trim();

console.log('Existing Account Number:', accountNumber);
console.log('New Account Number:', newAccountNumber);

// Verify both account numbers are different

expect(newAccountNumber).not.toBe(accountNumber.trim());

console.log('Account Number Validation Passed');

//dynamic web assertion  and financial validation
// Navigate back to Accounts Overview

await page.getByRole('link', {
    name: 'Accounts Overview'
}).click();

await expect(page.getByRole('heading', {
    name: 'Accounts Overview'
})).toBeVisible();

//dynamically identify both account rows
// Locate existing account row

const existingAccountRow = page.locator('#accountTable tbody tr')
    .filter({
        has: page.getByRole('link', {
            name: accountNumber.trim(),
            exact: true
        })
    });

// Locate new account row

const newAccountRow = page.locator('#accountTable tbody tr')
    .filter({
        has: page.getByRole('link', {
            name: newAccountNumber,
            exact: true
        })
    });

// Verify both accounts exist

await expect(existingAccountRow).toHaveCount(1);
await expect(newAccountRow).toHaveCount(1);

console.log('Both Account Rows Found Successfully');

//actual balance extraction
// Extract Existing Account Balance

const updatedBalanceText = await existingAccountRow
    .locator('td').nth(1).innerText();

// Extract New Account Balance

const newBalanceText = await newAccountRow
    .locator('td').nth(1).innerText();

// String to Number Conversion

const actualBalance = Number(
    updatedBalanceText.replace(/[$,]/g, '')
);

const newAccountBalance = Number(
    newBalanceText.replace(/[$,]/g, '')
);

console.log('Actual Remaining Balance:', actualBalance);
console.log('New Account Balance:', newAccountBalance);

//// Debit Validation

expect(actualBalance).toBeCloseTo(expectedBalance, 2);

console.log('Debit Validation Passed');

// Credit Validation

expect(newAccountBalance).toBeCloseTo(minimumDeposit, 2);

console.log('Credit Validation Passed');

// Total Balance Validation,business logic

const totalBalance = actualBalance + newAccountBalance;

expect(totalBalance).toBeCloseTo(balance, 2);

console.log('Total Balance:', totalBalance);
console.log('Total Balance Validation Passed');

//// Navigate to Transfer Funds

await page.getByRole('link', {
    name: 'Transfer Funds'
}).click();

// Verify Transfer Funds Page

await expect(page.getByRole('heading', {
    name: 'Transfer Funds'
})).toBeVisible();

// Declare Transfer Amount

const transferAmount = 50;

// Expected Balance Calculation

const expectedSourceBalance =
    actualBalance - transferAmount;

const expectedDestinationBalance =
    newAccountBalance + transferAmount;

console.log('Transfer Amount:', transferAmount);

console.log('Expected Source Balance:',
    expectedSourceBalance);

console.log('Expected Destination Balance:',
    expectedDestinationBalance);

//transfer amount
// Locate Amount Field

const amountField = page.locator('#amount');

// Enter Transfer Amount

await amountField.fill(transferAmount.toString());

// Verify Entered Amount

await expect(amountField).toHaveValue(
    transferAmount.toString()
);

console.log('Transfer Amount Entered:', transferAmount);

//locate both dropdowns
// Locate both dropdowns

const fromAccount = page.locator('#fromAccountId');
const toAccount = page.locator('#toAccountId');

// Select Source Account

await fromAccount.selectOption({
    label: accountNumber.trim()
});

// Select Destination Account

await toAccount.selectOption({
    label: newAccountNumber.trim()
});

// Verify selected accounts

await expect(fromAccount.locator('option:checked'))
    .toHaveText(accountNumber.trim());

await expect(toAccount.locator('option:checked'))
    .toHaveText(newAccountNumber.trim());

console.log('Source Account:', accountNumber);
console.log('Destination Account:', newAccountNumber);

//verify both accs are different
const selectedFromAccount = await fromAccount.inputValue();

const selectedToAccount = await toAccount.inputValue();

expect(selectedFromAccount).not.toBe(selectedToAccount);

console.log('Different Accounts Selected Successfully');

//// Click Transfer Button

await page.getByRole('button', {
    name: 'Transfer',
    exact: true
}).click();

// Verify Transaction Success

await expect(page.getByRole('heading', {
    name: 'Transfer Complete!'
})).toBeVisible();

console.log('Fund Transfer Successful');

//// Transaction confirmation validation

const confirmationMessage = page.locator('#showResult');

await expect(confirmationMessage).toContainText(
    `$${transferAmount.toFixed(2)} has been transferred from account #${accountNumber.trim()} to account #${newAccountNumber.trim()}`
);

console.log('Transaction Confirmation Validated');

//post transaction balance validation
// Navigate back to Accounts Overview

await page.getByRole('link', {
    name: 'Accounts Overview'
}).click();

await expect(page.getByRole('heading', {
    name: 'Accounts Overview'
})).toBeVisible();

// Extract updated source balance

const sourceBalanceText = await existingAccountRow
    .locator('td').nth(1).innerText();

// Extract updated destination balance

const destinationBalanceText = await newAccountRow
    .locator('td').nth(1).innerText();

// String to Number Conversion

const finalSourceBalance = Number(
    sourceBalanceText.replace(/[$,]/g, '')
);

const finalDestinationBalance = Number(
    destinationBalanceText.replace(/[$,]/g, '')
);

console.log('Final Source Balance:', finalSourceBalance);

console.log('Final Destination Balance:',
    finalDestinationBalance);

    //financial assertions
    // Debit Validation

expect(finalSourceBalance)
    .toBeCloseTo(expectedSourceBalance, 2);

console.log('Transfer Debit Validation Passed');

// Credit Validation

expect(finalDestinationBalance)
    .toBeCloseTo(expectedDestinationBalance, 2);

console.log('Transfer Credit Validation Passed');

// Total Balance Validation

const finalTotalBalance =
    finalSourceBalance + finalDestinationBalance;

expect(finalTotalBalance).toBeCloseTo(totalBalance, 2);

console.log('Final Total Balance:', finalTotalBalance);

console.log('Fund Transfer Financial Validation Passed');

//
// Navigate to Source Account Activity

await existingAccountRow.getByRole('link', {
    name: accountNumber.trim(),
    exact: true
}).click();

// Verify Account Activity Page

await expect(page.getByRole('heading', {
    name: 'Account Activity'
})).toBeVisible();

// Locate the $50 transaction dynamically

const transferRow = page.getByRole('row')
    .filter({
        hasText: 'Funds Transfer Sent'
    })
    .filter({
        has: page.getByRole('cell', {
            name: `$${transferAmount.toFixed(2)}`,
            exact: true
        })
    });
console.log(await transferRow.allTextContents());
// Verify exactly one matching transaction

await expect(transferRow).toHaveCount(1);

// Verify Debit Amount

await expect(transferRow.locator('td').nth(2))
    .toHaveText(`$${transferAmount.toFixed(2)}`);

// Verify Credit Column is empty

await expect(transferRow.locator('td').nth(3))
    .toHaveText('');

console.log('Source Transaction History Validated');

//
//destibation transaction history validation
// Capture Source Transaction Date

const sourceTransactionDate = (
    await transferRow.locator('td').nth(0).innerText()
).trim();

// Navigate to Accounts Overview

await page.getByRole('link', {
    name: 'Accounts Overview'
}).click();

// Open Destination Account

await newAccountRow.getByRole('link', {
    name: newAccountNumber,
    exact: true
}).click();

// Verify Account Activity Page

await expect(page.getByRole('heading', {
    name: 'Account Activity'
})).toBeVisible();

// Identify Credit Transaction

const creditRow = page.getByRole('row')
    .filter({
        hasText: 'Funds Transfer Received'
    })
    .filter({
        has: page.getByRole('cell', {
            name: `$${transferAmount.toFixed(2)}`,
            exact: true
        })
    });

// Verify matching transaction count

await expect(creditRow).toHaveCount(1);

// Verify Debit Column is empty

await expect(creditRow.locator('td').nth(2))
    .toHaveText('');

// Verify Credit Amount

await expect(creditRow.locator('td').nth(3))
    .toHaveText(`$${transferAmount.toFixed(2)}`);

// Verify Transaction Date Consistency

await expect(creditRow.locator('td').nth(0))
    .toHaveText(sourceTransactionDate);

console.log('Destination Transaction History Validated');

console.log('Transaction Date Consistency Passed');

//
//dynamic transaction id validation
// Locate Transaction Link

const transactionLink = creditRow.getByRole('link', {
    name: 'Funds Transfer Received'
});

// Extract Transaction URL

const transactionHref =
    await transactionLink.getAttribute('href');

if (!transactionHref) {
    throw new Error('Transaction link not found');
}

// Extract Transaction ID

const transactionURL = new URL(transactionHref, page.url());

const transactionId = transactionURL.searchParams.get('id');

if (!transactionId) {
    throw new Error('Transaction ID not found');
}

expect(transactionId).toMatch(/^\d+$/);

console.log('Transaction ID:', transactionId);

// Open Transaction Details

await transactionLink.click();

// Verify URL

await expect(page).toHaveURL(transactionURL.href);

// Verify Transaction Details Page

await expect(page.getByRole('heading', {
    name: 'Transaction Details'
})).toBeVisible();

// Verify displayed Transaction ID

await expect(page.getByText(transactionId, {
    exact: true
})).toBeVisible();

console.log('Transaction ID Validation Passed'); 
//

//final transaction validation
// Verify Transaction Date

await expect(page.getByText(sourceTransactionDate, {
    exact: true
})).toBeVisible();

// Verify Transaction Description

await expect(page.getByText('Funds Transfer Received', {
    exact: true
})).toBeVisible();

// Verify Transaction Type

await expect(page.getByText('Credit', {
    exact: true
})).toBeVisible();

// Verify Transaction Amount

await expect(page.getByText(
    `$${transferAmount.toFixed(2)}`,
    { exact: true }
)).toBeVisible();

console.log('Transaction Details Validation Passed');

console.log('End-to-End Fund Transfer Test Passed');

    });
});