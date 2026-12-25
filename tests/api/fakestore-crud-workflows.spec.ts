import { test, expect } from '@playwright/test';
import dotenv from 'dotenv';
import { Routes } from '../../api/endpoints/routes';

dotenv.config();

const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;

test.describe('FakeStore CRUD workflows @master @api', () => {
    test('product create, update, and delete workflow @master @end-to-end @api', async ({ request }) => {
        const createdPayload = {
            title: 'Workflow product',
            price: 20,
            description: 'Created in CRUD workflow',
            category: 'electronics',
        };
        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, { data: createdPayload });
        expect(createResponse.status()).toBe(201);
        const created = await createResponse.json();
        expect(typeof created.id).toBe('number');

        const updatedPayload = {
            ...createdPayload,
            title: 'Updated workflow product',
            price: 25,
        };
        const updateResponse = await request.put(
            `${BASE_URL}${Routes.UPDATE_PRODUCT.replace('{id}', String(created.id))}`,
            { data: updatedPayload },
        );
        expect(updateResponse.status()).toBe(200);
        const updated = await updateResponse.json();
        expect(updated.id).toBe(created.id);
        expect(updated.title).toBe(updatedPayload.title);
        expect(updated.price).toBe(updatedPayload.price);

        const deleteResponse = await request.delete(
            `${BASE_URL}${Routes.DELETE_PRODUCT.replace('{id}', String(created.id))}`,
        );
        expect(deleteResponse.status()).toBe(200);
    });

    test('user create, update, and delete workflow @master @end-to-end @api', async ({ request }) => {
        const createdPayload = {
            email: 'workflow.user@example.com',
            username: 'workflow_user',
            password: 'Workflow@123',
        };
        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: createdPayload });
        expect(createResponse.status()).toBe(201);
        const created = await createResponse.json();
        expect(typeof created.id).toBe('number');

        const updatedPayload = {
            email: 'updated.workflow@example.com',
            username: 'updated_workflow_user',
        };
        const updateResponse = await request.put(
            `${BASE_URL}${Routes.UPDATE_USER.replace('{id}', String(created.id))}`,
            { data: updatedPayload },
        );
        expect(updateResponse.status()).toBe(200);
        const updated = await updateResponse.json();
        expect(updated.email).toBe(updatedPayload.email);
        expect(updated.username).toBe(updatedPayload.username);

        const deleteResponse = await request.delete(
            `${BASE_URL}${Routes.DELETE_USER.replace('{id}', String(created.id))}`,
        );
        expect(deleteResponse.status()).toBe(200);
    });

    test('cart create, update, and delete workflow @master @end-to-end @api', async ({ request }) => {
        const createdPayload = {
            userId: Number(process.env.USER_ID || 1),
            date: '2020-10-10',
            products: [{ productId: 1, quantity: 2 }],
        };
        const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, { data: createdPayload });
        expect(createResponse.status()).toBe(201);
        const created = await createResponse.json();
        expect(typeof created.id).toBe('number');
        expect(created.userId).toBe(createdPayload.userId);
        expect(created.products).toEqual(createdPayload.products);

        const updatedPayload = {
            ...createdPayload,
            products: [{ productId: 1, quantity: 7 }],
        };
        const updateResponse = await request.put(
            `${BASE_URL}${Routes.UPDATE_CART.replace('{id}', String(created.id))}`,
            { data: updatedPayload },
        );
        expect(updateResponse.status()).toBe(200);
        const updated = await updateResponse.json();
        expect(updated.id).toBe(created.id);
        expect(updated.products[0].quantity).toBe(7);

        const deleteResponse = await request.delete(
            `${BASE_URL}${Routes.DELETE_CART.replace('{id}', String(created.id))}`,
        );
        expect(deleteResponse.status()).toBe(200);
    });
});
