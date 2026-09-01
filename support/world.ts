import { World, IWorldOptions } from '@cucumber/cucumber';
import { Browser, BrowserContext, Page } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ApiClient } from '../utils/apiClient';
import { APIResponse } from '@playwright/test';

export class CustomWorld extends World {
    browser!: Browser;
    context!: BrowserContext;
    page!: Page;
    loginPage!: LoginPage;
    apiClient!: ApiClient;
    apiResponse!: APIResponse;

    constructor(options: IWorldOptions) {
        super(options);
    }
}