import { test, expect } from '@playwright/test';

// to import test from a different folder 
import { LoginPage } from '../Pages/login';



test('test', async ({ page }) => {

    const Login = new LoginPage(page);

    await Login.gotoLoginPage();
    await Login.login('tomsmith', 'SuperSecretPassword!');

//   await page.goto('https://the-internet.herokuapp.com/login');
//   await page.getByRole('textbox', { name: 'Username' }).click();
//   await page.getByRole('textbox', { name: 'Username' }).fill('tomsmith');
//   await page.getByRole('textbox', { name: 'Password' }).click();
//   await page.getByRole('textbox', { name: 'Password' }).fill('SuperSecretPassword!');
//   await page.getByRole('button', { name: ' Login' }).click();
});
