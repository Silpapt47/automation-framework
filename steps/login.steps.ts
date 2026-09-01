import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';
import { CustomWorld } from '../support/world';
import { LoginPage } from '../pages/LoginPage';
import { validLogin } from '../data/loginData';

Given('I am on the login page', async function (this: CustomWorld) {
    this.loginPage = new LoginPage(this.page);
    await this.loginPage.navigate('/');
});

When('I enter valid username and password', async function (this: CustomWorld) {
    await this.loginPage.login(
    validLogin.username,
    validLogin.password
);
});

When('I click the login button', async function (this: CustomWorld) {
    // Login is already performed in the previous step.
});

Then('I should be logged in successfully', async function (this: CustomWorld) {
    await expect(this.page).toHaveURL(/inventory/);
});