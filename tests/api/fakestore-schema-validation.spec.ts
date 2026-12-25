import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';
import { SchemaValidator } from '../../utils/schemaValidator';
import productSchema from '../../api/schemas/product_api_schema.json';
import userSchema from '../../api/schemas/user_api_schema.json';
import cartSchema from '../../api/schemas/cart_api_schema.json';

dotenv.config();

const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

test.describe('FakeStore response schemas @master @api', () => {
    test('product response matches schema @master @sanity @api', async ({ request }) => {
        const id = Number(process.env.PRODUCT_ID || 1);
        const response = await request.get(`${BASE_URL}${Routes.GET_PRODUCT_BY_ID.replace('{id}', String(id))}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(() => SchemaValidator.validate(productSchema, body),
            'Product response must match product_api_schema.json').not.toThrow();
    });

    test('user response matches schema @master @sanity @api', async ({ request }) => {
        const id = Number(process.env.USER_ID || 1);
        const response = await request.get(`${BASE_URL}${Routes.GET_USER_BY_ID.replace('{id}', String(id))}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(() => SchemaValidator.validate(userSchema, body),
            'User response must match user_api_schema.json').not.toThrow();
    });

    test('cart response matches schema @master @sanity @api', async ({ request }) => {
        const id = Number(process.env.CART_ID || 1);
        const response = await request.get(`${BASE_URL}${Routes.GET_CART_BY_ID.replace('{id}', String(id))}`);
        expect(response.status()).toBe(200);
        const body = await response.json();
        expect(() => SchemaValidator.validate(cartSchema, body),
            'Cart response must match cart_api_schema.json').not.toThrow();
    });
});
