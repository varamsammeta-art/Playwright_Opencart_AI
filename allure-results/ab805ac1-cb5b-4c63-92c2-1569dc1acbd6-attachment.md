# Instructions

- Following Playwright test failed.
- Explain why, be concise, respect Playwright best practices.
- Provide a snippet of code with the fix, if possible.

# Test info

- Name: api\fakestore-auth.spec.ts >> FakeStore authentication @master @api >> successful login returns a non-empty token @master @sanity @api
- Location: tests\api\fakestore-auth.spec.ts:10:5

# Error details

```
Error: Valid login status

expect(received).toBe(expected) // Object.is equality

Expected: 201
Received: 401
```

# Test source

```ts
  1  | import { test, expect } from '@playwright/test';
  2  | import dotenv from 'dotenv';
  3  | import { Routes } from '../../api/endpoints/routes';
  4  | 
  5  | dotenv.config();
  6  | 
  7  | const BASE_URL = process.env.API_BASE_URL || Routes.BASE_URL;
  8  | 
  9  | test.describe('FakeStore authentication @master @api', () => {
  10 |     test('successful login returns a non-empty token @master @sanity @api', async ({ request }) => {
  11 |         const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
  12 |             data: {
  13 |                 username: process.env.USERNAME,
  14 |                 password: process.env.PASSWORD,
  15 |             },
  16 |         });
  17 | 
> 18 |         expect(response.status(), 'Valid login status').toBe(201);
     |                                                         ^ Error: Valid login status
  19 |         const body = await response.json();
  20 |         expect(typeof body.token, 'Token must be a string').toBe('string');
  21 |         expect(body.token.trim(), 'Token must not be empty').not.toBe('');
  22 |     });
  23 | 
  24 |     test('invalid login returns authentication error @master @sanity @api', async ({ request }) => {
  25 |         const response = await request.post(`${BASE_URL}${Routes.AUTH_LOGIN}`, {
  26 |             data: {
  27 |                 username: 'invalid-user',
  28 |                 password: 'invalid-password',
  29 |             },
  30 |         });
  31 | 
  32 |         expect(response.status(), 'Invalid login status').toBe(401);
  33 |         const body = await response.text();
  34 |         expect(body, 'Invalid-login error message').toBe('username or password is incorrect');
  35 |     });
  36 | });
  37 | 
```