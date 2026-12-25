import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';

dotenv.config({ override: true });

const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

test.describe('FakeStore authentication @master @api', () => {
    test('successful login returns a non-empty token @master @sanity @api', async ({ request }) => {
        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: {
                username: process.env.USERNAME,
                password: process.env.PASSWORD,
            },
        });

        expect(response.status(), 'Valid login status').toBe(201);
        const body = await response.json();
        expect(typeof body.token, 'Token must be a string').toBe('string');
        expect(body.token.trim(), 'Token must not be empty').not.toBe('');
    });

    test('invalid login returns authentication error @master @sanity @api', async ({ request }) => {
        const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
            data: {
                username: 'invalid-user',
                password: 'invalid-password',
            },
        });

        expect(response.status(), 'Invalid login status').toBe(401);
        const body = await response.text();
        expect(body, 'Invalid-login error message').toBe('username or password is incorrect');
    });
});
