import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';

dotenv.config();

const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

interface User {
    id: number;
    email: string;
    username: string;
    name: {
        firstname: string;
        lastname: string;
    };
}

test.describe('FakeStore users @master @api', () => {
    test('get all users @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_USERS}`);
        expect(response.status()).toBe(200);
        const users = await response.json() as User[];
        expect(Array.isArray(users)).toBeTruthy();
        expect(users.length).toBeGreaterThan(0);
    });

    test('get user by ID @master @sanity @api', async ({ request }) => {
        const id = Number(process.env.USER_ID || 1);
        const response = await request.get(`${BASE_URL}${Routes.GET_USER_BY_ID.replace('{id}', String(id))}`);
        expect(response.status()).toBe(200);
        const user = await response.json() as User;
        expect(user.id).toBe(id);
        expect(typeof user.email).toBe('string');
        expect(typeof user.username).toBe('string');
    });

    test('get users with limit @master @api', async ({ request }) => {
        const limit = Number(process.env.LIMIT || 3);
        const response = await request.get(`${BASE_URL}${Routes.GET_USERS_WITH_LIMIT.replace('{limit}', String(limit))}`);
        expect(response.status()).toBe(200);
        const users = await response.json() as User[];
        expect(Array.isArray(users)).toBeTruthy();
        expect(users.length).toBe(limit);
    });

    test('sort users ascending @master @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_USERS_SORTED.replace('{order}', 'asc')}`);
        expect(response.status()).toBe(200);
        const users = await response.json() as User[];
        const ids = users.map(user => user.id);
        expect(ids).toEqual([...ids].sort((a, b) => a - b));
    });

    test('sort users descending @master @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_USERS_SORTED.replace('{order}', 'desc')}`);
        expect(response.status()).toBe(200);
        const users = await response.json() as User[];
        const ids = users.map(user => user.id);
        expect(ids).toEqual([...ids].sort((a, b) => b - a));
    });

    test('create user @master @api', async ({ request }) => {
        const payload = {
            email: 'playwright.user@example.com',
            username: 'playwright_user',
            password: 'Test@123',
            name: { firstname: 'Playwright', lastname: 'User' },
            address: {
                city: 'Test City',
                street: 'Test Street',
                number: 10,
                zipcode: '12345',
                geolocation: { lat: '0', long: '0' },
            },
            phone: '1234567890',
        };
        const response = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: payload });
        expect(response.status()).toBe(201);
        const user = await response.json();
        expect(typeof user.id).toBe('number');
    });

    test('update user @master @api', async ({ request }) => {
        const id = Number(process.env.USER_ID || 1);
        const payload = {
            email: 'updated.playwright@example.com',
            username: 'updated_playwright',
            password: 'Updated@123',
        };
        const response = await request.put(`${BASE_URL}${Routes.UPDATE_USER.replace('{id}', String(id))}`, { data: payload });
        expect(response.status()).toBe(200);
        const user = await response.json();
        expect(user.email).toBe(payload.email);
        expect(user.username).toBe(payload.username);
    });

    test('delete user @master @api', async ({ request }) => {
        const id = Number(process.env.USER_ID || 1);
        const response = await request.delete(`${BASE_URL}${Routes.DELETE_USER.replace('{id}', String(id))}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body).toBeTruthy();
    });
});
