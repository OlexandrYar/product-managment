/** @jest-environment node */
import { test, expect } from '@jest/globals';
test('getProduct without id returns 400', async () => {
  const response = await fetch('http://localhost:3000/api/getProduct');
  expect(response.status).toBe(400);
});
test('getProduct with wrong id does not return a product', async () => {
  const response = await fetch('http://localhost:3000/api/getProduct?id=wrongid12345678');
  expect(response.status).not.toBe(200);
});