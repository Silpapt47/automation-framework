import { Before, After, Status } from '@cucumber/cucumber';
import { chromium } from 'playwright';
import { LoginPage } from '../pages/LoginPage';
import dotenv from 'dotenv';
import { ApiClient } from '../utils/apiClient';
import { ensureAuthenticated } from '../auth/auth.setup';

dotenv.config();

Before({ timeout: 30000 }, async function () {
    await ensureAuthenticated();
    
    this.browser = await chromium.launch({
        headless: true,
    });

    this.context = await this.browser.newContext({
        baseURL: process.env.BASE_URL,
        storageState: 'auth/.auth/user.json',
    });

    await this.context.tracing.start({
        screenshots: true,
        snapshots: true,
        sources: true,
    });

    this.page = await this.context.newPage();

    this.loginPage = new LoginPage(this.page);

    this.apiClient = new ApiClient();
    await this.apiClient.initialize();
});

After({ timeout: 30000 }, async function (scenario) {

    if (scenario.result?.status === Status.FAILED && this.page) {
        const screenshot = await this.page.screenshot({
            type: 'png',
        });

        this.attach(screenshot, 'image/png');
    }

    if (scenario.result?.status === Status.FAILED) {
        await this.context.tracing.stop({
            path: `reports/trace-${Date.now()}.zip`,
        });
    } else {
        await this.context.tracing.stop();
    }

    await this.apiClient.dispose();

    if (this.page) {
        await this.page.close();
    }

    if (this.context) {
        await this.context.close();
    }

    if (this.browser) {
        await this.browser.close();
    }
});