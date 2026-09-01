import 'dotenv/config';

export const validLogin = {
    username: process.env.SAUCE_USERNAME!,
    password: process.env.SAUCE_PASSWORD!,
};