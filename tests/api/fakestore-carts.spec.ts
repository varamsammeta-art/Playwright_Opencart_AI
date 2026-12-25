import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';

dotenv.config();

const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

interface CartProduct {
    productId: number;
    quantity: number;
}

interface Cart {
    id: number;
    userId: number;
    date: string;
    products: CartProduct[];
}

test.describe('FakeStore carts @master @api', () => {
    test('get all carts @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CARTS}`);
        expect(response.status()).toBe(200);
        const carts = await response.json() as Cart[];
        expect(Array.isArray(carts)).toBeTruthy();
        expect(carts.length).toBeGreaterThan(0);
    });

    test('get cart by ID @master @sanity @api', async ({ request }) => {
        const id = Number(process.env.CART_ID || 1);
        const response = await request.get(`${BASE_URL}${Routes.GET_CART_BY_ID.replace('{id}', String(id))}`);
        expect(response.status()).toBe(200);
        const cart = await response.json() as Cart;
        expect(cart.id).toBe(id);
        expect(Array.isArray(cart.products)).toBeTruthy();
    });

    test('get carts by date range @master @api', async ({ request }) => {
        const startDate = process.env.START_DATE || '2019-12-10';
        const endDate = process.env.END_DATE || '2020-10-10';
        const route = Routes.GET_CARTS_BY_DATE_RANGE
            .replace('{startdate}', startDate)
            .replace('{enddate}', endDate);
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const carts = await response.json() as Cart[];
        expect(Array.isArray(carts)).toBeTruthy();
        for (const cart of carts) {
            const cartDate = new Date(cart.date);
            expect(cartDate.getTime()).toBeGreaterThanOrEqual(new Date(`${startDate}T00:00:00Z`).getTime());
            expect(cartDate.getTime()).toBeLessThanOrEqual(new Date(`${endDate}T23:59:59Z`).getTime());
        }
    });

    test('get user carts @master @sanity @api', async ({ request }) => {
        const userId = Number(process.env.USER_ID || 1);
        const response = await request.get(`${BASE_URL}${Routes.GET_USER_CART.replace('{userId}', String(userId))}`);
        expect(response.status()).toBe(200);
        const carts = await response.json() as Cart[];
        expect(Array.isArray(carts)).toBeTruthy();
        carts.forEach(cart => expect(cart.userId).toBe(userId));
    });

    test('get carts with limit @master @api', async ({ request }) => {
        const limit = Number(process.env.LIMIT || 3);
        const response = await request.get(`${BASE_URL}${Routes.GET_CARTS_WITH_LIMIT.replace('{limit}', String(limit))}`);
        expect(response.status()).toBe(200);
        const carts = await response.json() as Cart[];
        expect(Array.isArray(carts)).toBeTruthy();
        expect(carts.length).toBe(limit);
    });

    test('sort carts ascending @master @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_CARTS_SORTED.replace('{order}', 'asc')}`);
        expect(response.status()).toBe(200);
        const carts = await response.json() as Cart[];
        const ids = carts.map(cart => cart.id);
        expect(ids).toEqual([...ids].sort((a, b) => a - b));
    });

    test('sort carts descending @master @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_CARTS_SORTED.replace('{order}', 'desc')}`);
        expect(response.status()).toBe(200);
        const carts = await response.json() as Cart[];
        const ids = carts.map(cart => cart.id);
        expect(ids).toEqual([...ids].sort((a, b) => b - a));
    });

    test('create cart @master @api', async ({ request }) => {
        const payload = {
            userId: Number(process.env.USER_ID || 1),
            date: '2020-10-10',
            products: [
                { productId: 1, quantity: 2 },
                { productId: 2, quantity: 1 },
            ],
        };
        const response = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, { data: payload });
        expect(response.status()).toBe(201);
        const cart = await response.json();
        expect(typeof cart.id).toBe('number');
        expect(cart.userId).toBe(payload.userId);
        expect(cart.products).toEqual(payload.products);
    });

    test('update cart @master @api', async ({ request }) => {
        const id = Number(process.env.CART_ID || 1);
        const payload = {
            userId: Number(process.env.USER_ID || 1),
            date: '2020-10-10',
            products: [{ productId: 1, quantity: 5 }],
        };
        const response = await request.put(`${BASE_URL}${Routes.UPDATE_CART.replace('{id}', String(id))}`, { data: payload });
        expect(response.status()).toBe(200);
        const cart = await response.json();
        expect(cart.id).toBe(id);
        expect(cart.userId).toBe(payload.userId);
        expect(cart.products).toEqual(payload.products);
    });

    test('delete cart @master @api', async ({ request }) => {
        const id = Number(process.env.CART_ID || 1);
        const response = await request.delete(`${BASE_URL}${Routes.DELETE_CART.replace('{id}', String(id))}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body).toBeTruthy();
    });
});
