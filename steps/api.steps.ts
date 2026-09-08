import { When, Then } from '@cucumber/cucumber';
import { CustomWorld } from '../support/world';
import { expect } from '@playwright/test';

When('I send a GET request for user 1', async function (this: CustomWorld) {
    this.apiResponse = await this.apiClient.get('/users/1');
});

When('I send a POST request to create a user', async function (this: CustomWorld) {
    this.apiResponse = await this.apiClient.post('/users', {
        name: 'Test User',
        username: 'testuser',
        email: 'testuser@example.com',
    });
});

Then(
    'the API response status should be {int}',
    async function (this: CustomWorld, expectedStatus: number) {
        expect(this.apiResponse.status()).toBe(expectedStatus);
    }
);

Then('the response should contain user id 1', async function (this: CustomWorld) {
    const responseBody = await this.apiResponse.json();

    expect(responseBody.id).toBe(1);
});

Then('the response should contain the created user\'s name', async function (this: CustomWorld) {
    const responseBody = await this.apiResponse.json();

    expect(responseBody.name).toBe('Test User');
});

When('I send a GET request for an invalid user', async function (this: CustomWorld) {
  this.apiResponse = await this.apiClient.get('/users/99999');
});