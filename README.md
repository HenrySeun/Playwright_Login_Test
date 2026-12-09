# Playwright Login Test Automation

A web application login testing project built with **Playwright and JavaScript** to automate authentication workflows and validate login functionality through positive and negative test scenarios.

## Project Overview

This project demonstrates end-to-end (E2E) test automation of a web application's authentication functionality. It focuses on validating successful login, handling invalid credentials, and verifying application responses to different login scenarios.

The tests are organized into reusable test and page-related files to support maintainability and structured test execution.

## Testing Scope

The project covers the following scenarios:

- **Valid Login:** Verify that users can successfully authenticate with valid credentials.
- **Invalid Login:** Verify application behaviour when incorrect credentials are provided.
- **Input Validation:** Validate login form behaviour when required fields are missing or invalid.
- **Authentication Validation:** Verify expected application behaviour after login attempts.
- **Negative Testing:** Identify unexpected behaviour across unsuccessful login scenarios.

## Tools & Technologies

| Technology | Purpose |
|---|---|
| Playwright | Browser automation and E2E testing |
| JavaScript | Test scripting |
| Node.js | JavaScript runtime |
| Git & GitHub | Version control |
| GitHub Actions | Workflow configuration |

## Project Structure

```text
Playwright_Login_Test/
│
├── .github/
│   └── workflows/       # GitHub Actions workflows
│
├── Pages/               # Page-related files
│
├── tests/               # Automated test scripts
│
├── playwright.config.js # Playwright configuration
├── package.json         # Project dependencies
├── package-lock.json    # Dependency lock file
└── README.md            # Project documentation
```

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/HenrySeun/Playwright_Login_Test.git
```

### 2. Navigate to the Project Directory

```bash
cd Playwright_Login_Test
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Install Playwright Browsers

```bash
npx playwright install
```

### 5. Run the Tests

```bash
npx playwright test
```

### 6. View the HTML Test Report

```bash
npx playwright show-report
```

## Key Learning Outcomes

- Designing automated end-to-end test scenarios.
- Implementing positive and negative testing.
- Working with Playwright locators and browser interactions.
- Organizing test scripts and page-related files.
- Configuring and executing browser automation tests.
- Managing automation projects using Git and GitHub.

## Author

**Henry Obada**

Software QA Engineer | Playwright Automation | API Testing

GitHub: [HenrySeun](https://github.com/HenrySeun)

---

*This project demonstrates practical experience in web application testing and browser automation using Playwright.*
