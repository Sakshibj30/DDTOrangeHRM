import { test, expect } from '@playwright/test';
import loginData from '../test_data/logindata.json' with { type: 'json' };

for (const data of loginData) {

    test(`Login: ${data.testCase}`, async ({ page }) => {

        // Launch OrangeHRM login page
        await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

        // Enter username and password
        await page.getByPlaceholder('Username').fill(data.username);
        await page.getByPlaceholder('Password').fill(data.password);

        // Click Login button
        await page.getByRole('button', { name: 'Login' }).click();

        if (data.shouldLogin) {

            // Verify successful login
            await expect(page).toHaveURL(/dashboard/);

            await expect(
                page.locator('.oxd-text.oxd-text--h6.oxd-topbar-header-breadcrumb-module')
            ).toHaveText('Dashboard');

        } 
else {

    if (data.testCase === 'Empty Username and password') {

        
        await expect(page.getByText('Required', { exact: true })).toHaveCount(2);

    } else {

        
        await expect(
            page.locator('.oxd-alert-content.oxd-alert-content--error')
        ).toBeVisible();

    }
}


    });
}