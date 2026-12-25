import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';

dotenv.config();

const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

interface Product {
    id: number;
    title: string;
    price: number;
    category: string;
    image: string;
}

function validateProduct(product: Product): void {
    expect(typeof product.id, 'Product id').toBe('number');
    expect(typeof product.title, 'Product title').toBe('string');
    expect(product.title.trim(), 'Product title must not be empty').not.toBe('');
    expect(typeof product.price, 'Product price').toBe('number');
    expect(typeof product.category, 'Product category').toBe('string');
    expect(product.category.trim(), 'Product category must not be empty').not.toBe('');
    expect(typeof product.image, 'Product image').toBe('string');
    expect(product.image.trim(), 'Product image must not be empty').not.toBe('');
}

test.describe('FakeStore products @master @api', () => {
    test('get all products @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_PRODUCTS}`);
        expect(response.status()).toBe(200);
        const products = await response.json() as Product[];
        expect(Array.isArray(products), 'Products must be an array').toBeTruthy();
        expect(products.length, 'Products must not be empty').toBeGreaterThan(0);
        products.forEach(validateProduct);
    });

    test('get product by ID @master @sanity @api', async ({ request }) => {
        const id = Number(process.env.PRODUCT_ID || 1);
        const response = await request.get(`${BASE_URL}${Routes.GET_PRODUCT_BY_ID.replace('{id}', String(id))}`);
        expect(response.status()).toBe(200);
        const product = await response.json() as Product;
        expect(product.id).toBe(id);
        validateProduct(product);
    });

    test('get products with limit @master @sanity @api', async ({ request }) => {
        const limit = Number(process.env.LIMIT || 3);
        const response = await request.get(`${BASE_URL}${Routes.GET_PRODUCTS_WITH_LIMIT.replace('{limit}', String(limit))}`);
        expect(response.status()).toBe(200);
        const products = await response.json() as Product[];
        expect(Array.isArray(products)).toBeTruthy();
        expect(products.length).toBe(limit);
    });

    test('sort products ascending @master @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_PRODUCTS_SORTED.replace('{order}', 'asc')}`);
        expect(response.status()).toBe(200);
        const products = await response.json() as Product[];
        const ids = products.map(product => product.id);
        expect(ids).toEqual([...ids].sort((a, b) => a - b));
    });

    test('sort products descending @master @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_PRODUCTS_SORTED.replace('{order}', 'desc')}`);
        expect(response.status()).toBe(200);
        const products = await response.json() as Product[];
        const ids = products.map(product => product.id);
        expect(ids).toEqual([...ids].sort((a, b) => b - a));
    });

    test('get all product categories @master @sanity @api', async ({ request }) => {
        const response = await request.get(`${BASE_URL}${Routes.GET_ALL_CATEGORIES}`);
        expect(response.status()).toBe(200);
        const categories = await response.json() as string[];
        expect(Array.isArray(categories)).toBeTruthy();
        expect(categories.length).toBeGreaterThan(0);
    });

    test('get products by category @master @sanity @api', async ({ request }) => {
        const category = 'electronics';
        const route = Routes.GET_PRODUCTS_BY_CATEGORY.replace('{category}', category);
        const response = await request.get(`${BASE_URL}${route}`);
        expect(response.status()).toBe(200);
        const products = await response.json() as Product[];
        expect(Array.isArray(products)).toBeTruthy();
        expect(products.length).toBeGreaterThan(0);
        products.forEach(product => expect(product.category).toBe(category));
    });

    test('create product @master @api', async ({ request }) => {
        const payload = {
            title: 'Playwright deterministic product',
            price: 25.5,
            description: 'Created for Playwright API testing',
            category: 'electronics',
            image: 'https://example.com/playwright-product.png',
        };
        const response = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, { data: payload });
        expect(response.status()).toBe(201);
        const product = await response.json();
        expect(typeof product.id).toBe('number');
        expect(product.title).toBe(payload.title);
        expect(product.price).toBe(payload.price);
        expect(product.description).toBe(payload.description);
    });

    test('update product @master @api', async ({ request }) => {
        const id = Number(process.env.PRODUCT_ID || 1);
        const payload = {
            title: 'Updated Playwright product',
            price: 30,
            description: 'Updated by Playwright',
            category: 'electronics',
            image: 'https://example.com/updated-product.png',
        };
        const response = await request.put(`${BASE_URL}${Routes.UPDATE_PRODUCT.replace('{id}', String(id))}`, { data: payload });
        expect(response.status()).toBe(200);
        const product = await response.json();
        expect(product.id).toBe(id);
        expect(product.title).toBe(payload.title);
        expect(product.price).toBe(payload.price);
        expect(product.description).toBe(payload.description);
    });

    test('delete product @master @api', async ({ request }) => {
        const id = Number(process.env.PRODUCT_ID || 1);
        const response = await request.delete(`${BASE_URL}${Routes.DELETE_PRODUCT.replace('{id}', String(id))}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(body).toBeTruthy();
    });
});
