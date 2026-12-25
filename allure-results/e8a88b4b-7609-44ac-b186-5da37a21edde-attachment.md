# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\fakestore-crud-workflows.spec.ts >> FakeStore CRUD workflows @master @api >> user create, update, and delete workflow @master @end-to-end @api
- Location: tests\api\fakestore-crud-workflows.spec.ts:43:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: 11
Received: undefined
```

# Test source

```ts
  1   | import { test, expect } from '@playwright/test';
  2   | import dotenv from 'dotenv';
  3   | import { Routes } from '../../api/endpoints/routes';
  4   | 
  5   | dotenv.config();
  6   | 
  7   | const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
  8   | 
  9   | test.describe('FakeStore CRUD workflows @master @api', () => {
  10  |     test('product create, update, and delete workflow @master @end-to-end @api', async ({ request }) => {
  11  |         const createdPayload = {
  12  |             title: 'Workflow product',
  13  |             price: 20,
  14  |             description: 'Created in CRUD workflow',
  15  |             category: 'electronics',
  16  |         };
  17  |         const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_PRODUCT}`, { data: createdPayload });
  18  |         expect(createResponse.status()).toBe(201);
  19  |         const created = await createResponse.json();
  20  |         expect(typeof created.id).toBe('number');
  21  | 
  22  |         const updatedPayload = {
  23  |             ...createdPayload,
  24  |             title: 'Updated workflow product',
  25  |             price: 25,
  26  |         };
  27  |         const updateResponse = await request.put(
  28  |             `${BASE_URL}${Routes.UPDATE_PRODUCT.replace('{id}', String(created.id))}`,
  29  |             { data: updatedPayload },
  30  |         );
  31  |         expect(updateResponse.status()).toBe(200);
  32  |         const updated = await updateResponse.json();
  33  |         expect(updated.id).toBe(created.id);
  34  |         expect(updated.title).toBe(updatedPayload.title);
  35  |         expect(updated.price).toBe(updatedPayload.price);
  36  | 
  37  |         const deleteResponse = await request.delete(
  38  |             `${BASE_URL}${Routes.DELETE_PRODUCT.replace('{id}', String(created.id))}`,
  39  |         );
  40  |         expect(deleteResponse.status()).toBe(200);
  41  |     });
  42  | 
  43  |     test('user create, update, and delete workflow @master @end-to-end @api', async ({ request }) => {
  44  |         const createdPayload = {
  45  |             email: 'workflow.user@example.com',
  46  |             username: 'workflow_user',
  47  |             password: 'Workflow@123',
  48  |         };
  49  |         const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: createdPayload });
  50  |         expect(createResponse.status()).toBe(201);
  51  |         const created = await createResponse.json();
  52  |         expect(typeof created.id).toBe('number');
  53  | 
  54  |         const updatedPayload = {
  55  |             email: 'updated.workflow@example.com',
  56  |             username: 'updated_workflow_user',
  57  |         };
  58  |         const updateResponse = await request.put(
  59  |             `${BASE_URL}${Routes.UPDATE_USER.replace('{id}', String(created.id))}`,
  60  |             { data: updatedPayload },
  61  |         );
  62  |         expect(updateResponse.status()).toBe(200);
  63  |         const updated = await updateResponse.json();
> 64  |         expect(updated.id).toBe(created.id);
      |                            ^ Error: expect(received).toBe(expected) // Object.is equality
  65  |         expect(updated.email).toBe(updatedPayload.email);
  66  |         expect(updated.username).toBe(updatedPayload.username);
  67  | 
  68  |         const deleteResponse = await request.delete(
  69  |             `${BASE_URL}${Routes.DELETE_USER.replace('{id}', String(created.id))}`,
  70  |         );
  71  |         expect(deleteResponse.status()).toBe(200);
  72  |     });
  73  | 
  74  |     test('cart create, update, and delete workflow @master @end-to-end @api', async ({ request }) => {
  75  |         const createdPayload = {
  76  |             userId: Number(process.env.USER_ID || 1),
  77  |             date: '2020-10-10',
  78  |             products: [{ productId: 1, quantity: 2 }],
  79  |         };
  80  |         const createResponse = await request.post(`${BASE_URL}${Routes.CREATE_CART}`, { data: createdPayload });
  81  |         expect(createResponse.status()).toBe(201);
  82  |         const created = await createResponse.json();
  83  |         expect(typeof created.id).toBe('number');
  84  |         expect(created.userId).toBe(createdPayload.userId);
  85  |         expect(created.products).toEqual(createdPayload.products);
  86  | 
  87  |         const updatedPayload = {
  88  |             ...createdPayload,
  89  |             products: [{ productId: 1, quantity: 7 }],
  90  |         };
  91  |         const updateResponse = await request.put(
  92  |             `${BASE_URL}${Routes.UPDATE_CART.replace('{id}', String(created.id))}`,
  93  |             { data: updatedPayload },
  94  |         );
  95  |         expect(updateResponse.status()).toBe(200);
  96  |         const updated = await updateResponse.json();
  97  |         expect(updated.id).toBe(created.id);
  98  |         expect(updated.products[0].quantity).toBe(7);
  99  | 
  100 |         const deleteResponse = await request.delete(
  101 |             `${BASE_URL}${Routes.DELETE_CART.replace('{id}', String(created.id))}`,
  102 |         );
  103 |         expect(deleteResponse.status()).toBe(200);
  104 |     });
  105 | });
  106 | 
```