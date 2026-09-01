import { Given, When, Then } from '@cucumber/cucumber';
import { expect } from '@playwright/test';

Given('I am logged in', async function () {
    // Authentication is already loaded through storageState
});

When('I navigate to the inventory page', async function () {
    await this.page.goto('/inventory.html');
});

Then('I should see the inventory page', async function () {
    await expect(
        this.page.getByText('Products')
    ).toBeVisible();
});