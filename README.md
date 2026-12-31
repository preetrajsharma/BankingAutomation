
# Retail Banking Automation Framework

## Project Overview

A personal QA automation project developed using Playwright with TypeScript to validate retail banking workflows on the ParaBank demo application.

The framework focuses on reusability, maintainability, test coverage, cross-browser compatibility and automated test execution.

## Technology Stack

- Playwright Test
- TypeScript
- Node.js and npm
- Visual Studio Code
- Git and GitHub
- Jenkins
- Jira

## Framework Features

- Page Object Model (POM)
- Data-Driven Testing
- Built-in and Custom Fixtures
- Test Hooks
- Reusable Utility Functions
- Dynamic Test Data Generation
- Environment Variable Management
- Cross-Browser Testing
- Parallel Test Execution
- Smoke and Regression Test Tags
- Network Interception
- HTML Test Reporting
- Screenshots, Videos and Trace Viewer

## Banking Modules Covered

- Customer Registration
- Login and Authentication
- Forgot Login Information
- Accounts Overview
- Opening New Bank Accounts
- Fund Transfer
- Account Balance Validation
- Transaction History and Details Validation
- Logout and Session Management

## Framework Structure

```text
BankingAutomation/
├── pages/
├── tests/
├── testData/
├── utils/
├── playwright-report/
├── test-results/
├── playwright.config.ts
├── Jenkinsfile
├── package.json
├── .gitignore
└── README.md
```

## Supported Browser Projects

- Chromium
- Firefox
- WebKit
- Microsoft Edge

## Installation

Install project dependencies:

```bash
npm ci
```

Install Playwright browsers:

```bash
npx playwright install
```

Create a local `.env` file and configure the required test environment variables, including `TEST_PASSWORD`.

Do not commit credentials or environment secrets to GitHub.

## Test Execution

Run the complete test suite:

```bash
npx playwright test
```

Run tests on Chromium:

```bash
npx playwright test --project=chromium
```

Run tests in headed mode:

```bash
npx playwright test --headed
```

Generate and view the HTML report:

```bash
npx playwright show-report
```

## End-to-End Banking Validation

The framework validates customer registration, account creation, fund transfers, account balances, transaction records and transaction details using automated assertions.

## CI/CD Integration

A Jenkinsfile is included to support automated test execution through Jenkins.

Git and GitHub are used for source code management and version control.

## Defect Management

Identified defects are documented in Jira with reproduction steps, expected results, actual results and supporting evidence.

### Known Defect: RBQA-2

Browser back navigation after successful logout may display previously accessed account information or an internal error.

The issue was investigated using automated testing, cross-browser execution and manual verification.

Status: Open - Pending resolution and retesting.

The underlying root cause requires further investigation.

## Project Objective

To demonstrate practical QA automation capabilities, banking workflow validation, framework design, debugging, defect management and automated test execution.

## Author

### Preet Raj Sharma

**ISTQB® Certified Tester (CTFL)**

MBA – Finance

QA & Test Automation

*Playwright · TypeScript · Selenium · Java*



## Disclaimer

This project was developed for learning, practical demonstration and professional portfolio purposes using a public banking demo application. It is not connected to a live banking system.
