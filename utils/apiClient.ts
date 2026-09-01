import { request, APIRequestContext, APIResponse } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export class ApiClient {
    private requestContext!: APIRequestContext;

    async initialize() {
        this.requestContext = await request.newContext({
            baseURL: process.env.API_BASE_URL,
            extraHTTPHeaders: {
                'Content-Type': 'application/json',
            },
        });
    }

    async get(endpoint: string): Promise<APIResponse> {
        return await this.requestContext.get(endpoint);
    }

    async post(endpoint: string, data: object): Promise<APIResponse> {
        return await this.requestContext.post(endpoint, {
            data,
        });
    }

    async put(endpoint: string, data: object): Promise<APIResponse> {
        return await this.requestContext.put(endpoint, {
            data,
        });
    }

    async delete(endpoint: string): Promise<APIResponse> {
        return await this.requestContext.delete(endpoint);
    }

    async dispose() {
        await this.requestContext.dispose();
    }
}