# Retail Banking Automation Framework

An automated web testing framework developed using Playwright
and TypeScript to validate retail banking workflows on the
ParaBank demo application.

The framework focuses on reusable test components,
maintainability, test coverage and automated execution.

## Technology Stack

- Playwright Test
- TypeScript
- Node.js
- npm
- Git and GitHub
- Visual Studio Code

## Test Coverage

- Customer Registration
- Login and Authentication
- Account Overview
- Open New Account
- Fund Transfer
- Logout
- Form Validation
- Error Message Validation

## Testing Types

- Functional Testing
- Positive Testing
- Negative Testing
- Smoke Testing
- Regression Testing
- End-to-End Testing
- Data-Driven Testing
- Cross-Browser Testing
- UI (User Interface) Testing

## Framework Features

- Page Object Model (POM)
- Reusable Utility Functions
- Custom Fixtures
- Test Hooks
- Parameterized Test Execution
- Test Tagging
- Auto-Waiting and Assertions
- Parallel Test Execution
- Network Interception
- API Response Mocking
- Environment Variable Management
- Screenshot Capture
- Video Recording
- Trace Viewer
- HTML Test Reporting

## Project Structure

| Directory / File | Description |
|------------------|-------------|
| fixtures/ | Custom test fixtures |
| pages/ | Page Object classes and locators |
| testData/ | Test data files |
| tests/ | Automated test scripts |
| utils/ | Reusable helper functions |
| playwright.config.ts | Playwright configuration |
| package.json | Project dependencies |
| package-lock.json | Dependency version management |
| .gitignore | Files excluded from Git |
| README.md | Project documentation |

## Prerequisites

- Node.js
- npm
- Git

## Installation

### Clone the Repository

```bash
git clone https://github.com/preetrajsharma/BankingAutomation.git
```

### Navigate to the Project Directory

```bash
cd BankingAutomation
```

### Install Dependencies

```bash
npm ci
```

### Install Playwright Browsers

```bash
npx playwright install
```

## Environment Configuration

Create a local .env file in the project root directory.

```env
TEST_PASSWORD=your_test_password
```

Use valid test credentials for authentication scenarios.

Actual credentials should never be committed to the repository.

## Test Execution

### Run All Tests

```bash
npx playwright test
```

### Run Tests in Headed Mode

```bash
npx playwright test --headed
```

### Run a Specific Test File

```bash
npx playwright test tests/login.spec.ts
```

### Run Smoke Tests

```bash
npx playwright test --grep "@smoke"
```

### Run Tests in Debug Mode

```bash
npx playwright test --debug
```

### Run Tests with Three Parallel Workers

```bash
npx playwright test --workers=3
```

## Test Reporting

Generate and view execution results using Playwright HTML
reports.

```bash
npx playwright show-report
```

Test execution artifacts include:

- HTML Reports
- Screenshots
- Video Recordings
- Execution Traces

Artifact availability depends on the Playwright configuration.

## Framework Design Principles

- Code Reusability
- Maintainability
- Separation of Test Data and Test Logic
- Centralized Locator Management
- Modular Test Design
- Consistent Test Assertions

## Author

**Preet Raj Sharma**

QA Automation Tester

Playwright with TypeScript | Selenium WebDriver with Java

ISTQB® Certified Tester – Foundation Level (CTFL)

MBA – Finance
