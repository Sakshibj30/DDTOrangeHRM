# OrangeHRM Data-Driven Testing (DDT) using Playwright

## Project Description

Implemented Data-Driven Testing (DDT) for the OrangeHRM application using Playwright and JavaScript. Automated login scenarios using multiple test data sets stored in an external JSON file. Validated successful login, invalid credentials, and empty field scenarios using Playwright assertions.

## Technologies Used

- JavaScript
- Node.js
- Playwright
- JSON
- Visual Studio Code

## Project Structure

```text
OrangeHRM-DDT/
│
├── tests/
│   └── login-ddt.spec.js
│
├── test_data/
│   └── logindata.json
│
├── package.json
└── README.md
```

## 1. Installation

Initialize the project:

```bash
npm init -y
```

Install Playwright:

```bash
npm install -D @playwright/test
```

Install browsers:

```bash
npx playwright install
```

## 2. Test Data – logindata.json

```json
[
  {
    "testCase": "Valid Login",
    "username": "Admin",
    "password": "admin123",
    "shouldLogin": true
  },
  {
    "testCase": "Invalid Password",
    "username": "Admin",
    "password": "wrong123",
    "shouldLogin": false
  },
  {
    "testCase": "Invalid Username",
    "username": "wronguser",
    "password": "admin123",
    "shouldLogin": false
  },
  {
    "testCase": "Empty Username and password",
    "username": "",
    "password": "",
    "shouldLogin": false
  }
]
```

## 3. Automation Code – login-ddt.spec.js

```javascript
import { test, expect } from '@playwright/test';
import loginData from '../test_data/logindata.json' with { type: 'json' };

for (const data of loginData) {

    test(`Login: ${data.testCase}`, async ({ page }) => {

        // Launch OrangeHRM login page
        await page.goto(
          'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
        );

        // Enter username and password
        await page.getByPlaceholder('Username').fill(data.username);
        await page.getByPlaceholder('Password').fill(data.password);

        // Click Login button
        await page.getByRole('button', { name: 'Login' }).click();

        if (data.shouldLogin) {

            // Verify successful login
            await expect(page).toHaveURL(/dashboard/);

            await expect(
                page.locator(
                  '.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module'
                )
            ).toHaveText('Dashboard');

        } else {

            if (data.testCase === 'Empty Username and password') {

                await expect(
                    page.getByText('Required', { exact: true })
                ).toHaveCount(2);

            } else {

                await expect(
                    page.locator('.oxd-alert-content.oxd-alert-content--error')
                ).toBeVisible();

            }
        }

    });
}
```

## 4. How to Run Tests

Run all tests:

```bash
npx playwright test
```

Run only OrangeHRM DDT:

```bash
npx playwright test tests/login-ddt.spec.js
```

Run in headed mode:

```bash
npx playwright test tests/login-ddt.spec.js --headed
```

Run in Chromium:

```bash
npx playwright test tests/login-ddt.spec.js --project=chromium
```

View HTML report:

```bash
npx playwright show-report
```

## 5. Test Scenarios

| Test Scenario | Expected Result |
|---|---|
| Valid Login | Dashboard displayed |
| Invalid Password | Error message displayed |
| Invalid Username | Error message displayed |
| Empty Credentials | Required field messages displayed |

## 6. Application Under Test

OrangeHRM Demo:

https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

## 7. Key Features

- Data-driven automation using JSON.
- Multiple login scenarios executed automatically.
- Reusable test logic using a for...of loop.
- Conditional validation using if-else.
- Assertions using Playwright expect().
- Automated verification of successful and unsuccessful login attempts.
