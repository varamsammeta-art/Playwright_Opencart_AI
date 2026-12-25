# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\fakestore-users.spec.ts >> FakeStore users @master @api >> create user @master @api
- Location: tests\api\fakestore-users.spec.ts:63:5

# Error details

```
Error: expect(received).toBe(expected) // Object.is equality

Expected: "playwright.user@example.com"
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
  9   | interface User {
  10  |     id: number;
  11  |     email: string;
  12  |     username: string;
  13  |     name: {
  14  |         firstname: string;
  15  |         lastname: string;
  16  |     };
  17  | }
  18  | 
  19  | test.describe('FakeStore users @master @api', () => {
  20  |     test('get all users @master @sanity @api', async ({ request }) => {
  21  |         const response = await request.get(`${BASE_URL}${Routes.GET_ALL_USERS}`);
  22  |         expect(response.status()).toBe(200);
  23  |         const users = await response.json() as User[];
  24  |         expect(Array.isArray(users)).toBeTruthy();
  25  |         expect(users.length).toBeGreaterThan(0);
  26  |     });
  27  | 
  28  |     test('get user by ID @master @sanity @api', async ({ request }) => {
  29  |         const id = Number(process.env.USER_ID || 1);
  30  |         const response = await request.get(`${BASE_URL}${Routes.GET_USER_BY_ID.replace('{id}', String(id))}`);
  31  |         expect(response.status()).toBe(200);
  32  |         const user = await response.json() as User;
  33  |         expect(user.id).toBe(id);
  34  |         expect(typeof user.email).toBe('string');
  35  |         expect(typeof user.username).toBe('string');
  36  |     });
  37  | 
  38  |     test('get users with limit @master @api', async ({ request }) => {
  39  |         const limit = Number(process.env.LIMIT || 3);
  40  |         const response = await request.get(`${BASE_URL}${Routes.GET_USERS_WITH_LIMIT.replace('{limit}', String(limit))}`);
  41  |         expect(response.status()).toBe(200);
  42  |         const users = await response.json() as User[];
  43  |         expect(Array.isArray(users)).toBeTruthy();
  44  |         expect(users.length).toBe(limit);
  45  |     });
  46  | 
  47  |     test('sort users ascending @master @api', async ({ request }) => {
  48  |         const response = await request.get(`${BASE_URL}${Routes.GET_USERS_SORTED.replace('{order}', 'asc')}`);
  49  |         expect(response.status()).toBe(200);
  50  |         const users = await response.json() as User[];
  51  |         const ids = users.map(user => user.id);
  52  |         expect(ids).toEqual([...ids].sort((a, b) => a - b));
  53  |     });
  54  | 
  55  |     test('sort users descending @master @api', async ({ request }) => {
  56  |         const response = await request.get(`${BASE_URL}${Routes.GET_USERS_SORTED.replace('{order}', 'desc')}`);
  57  |         expect(response.status()).toBe(200);
  58  |         const users = await response.json() as User[];
  59  |         const ids = users.map(user => user.id);
  60  |         expect(ids).toEqual([...ids].sort((a, b) => b - a));
  61  |     });
  62  | 
  63  |     test('create user @master @api', async ({ request }) => {
  64  |         const payload = {
  65  |             email: 'playwright.user@example.com',
  66  |             username: 'playwright_user',
  67  |             password: 'Test@123',
  68  |             name: { firstname: 'Playwright', lastname: 'User' },
  69  |             address: {
  70  |                 city: 'Test City',
  71  |                 street: 'Test Street',
  72  |                 number: 10,
  73  |                 zipcode: '12345',
  74  |                 geolocation: { lat: '0', long: '0' },
  75  |             },
  76  |             phone: '1234567890',
  77  |         };
  78  |         const response = await request.post(`${BASE_URL}${Routes.CREATE_USER}`, { data: payload });
  79  |         expect(response.status()).toBe(201);
  80  |         const user = await response.json();
  81  |         expect(typeof user.id).toBe('number');
> 82  |         expect(user.email).toBe(payload.email);
      |                            ^ Error: expect(received).toBe(expected) // Object.is equality
  83  |         expect(user.username).toBe(payload.username);
  84  |     });
  85  | 
  86  |     test('update user @master @api', async ({ request }) => {
  87  |         const id = Number(process.env.USER_ID || 1);
  88  |         const payload = {
  89  |             email: 'updated.playwright@example.com',
  90  |             username: 'updated_playwright',
  91  |             password: 'Updated@123',
  92  |         };
  93  |         const response = await request.put(`${BASE_URL}${Routes.UPDATE_USER.replace('{id}', String(id))}`, { data: payload });
  94  |         expect(response.status()).toBe(200);
  95  |         const user = await response.json();
  96  |         expect(user.id).toBe(id);
  97  |         expect(user.email).toBe(payload.email);
  98  |         expect(user.username).toBe(payload.username);
  99  |     });
  100 | 
  101 |     test('delete user @master @api', async ({ request }) => {
  102 |         const id = Number(process.env.USER_ID || 1);
  103 |         const response = await request.delete(`${BASE_URL}${Routes.DELETE_USER.replace('{id}', String(id))}`);
  104 |         expect(response.status()).toBe(200);
  105 |         const body = await response.json();
  106 |         expect(body).toBeTruthy();
  107 |     });
  108 | });
  109 | 
```