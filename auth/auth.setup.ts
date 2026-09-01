import fs from 'fs';
import { expect } from '@playwright/test';
import { chromium } from 'playwright';
import dotenv from 'dotenv';
import { validLogin } from '../data/loginData';

dotenv.config();

const authFile = 'auth/.auth/user.json';

export async function ensureAuthenticated(): Promise<void> {
    if (!fs.existsSync(authFile)) {
        console.log('Authentication state not found. Creating a new one...');
        await createAuthState();
        return;
    }

    const browser = await chromium.launch();

    try {
        const context = await browser.newContext({
            baseURL: process.env.BASE_URL,
            storageState: authFile,
        });

        const page = await context.newPage();

        await page.goto('/inventory.html');

        await expect(
            page.getByText('Products')
        ).toBeVisible({ timeout: 5000 });

        console.log('Existing authentication state is valid.');

        await context.close();
        return;

    } catch {
        console.log('Authentication state is invalid. Refreshing...');
        await createAuthState();

    } finally {
        await browser.close();
    }
}

async function createAuthState(): Promise<void> {
    const browser = await chromium.launch();

    const context = await browser.newContext({
        baseURL: process.env.BASE_URL,
    });

    const page = await context.newPage();

    await page.goto('/');

    await page.getByPlaceholder('Username').fill(validLogin.username);
    await page.getByPlaceholder('Password').fill(validLogin.password);
    await page.getByRole('button', { name: 'Login' }).click();

    await page.waitForURL('**/inventory.html');

    await context.storageState({
        path: authFile,
    });

    await context.close();
    await browser.close();

    console.log('Fresh authentication state created.');
}