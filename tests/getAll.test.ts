/** @jest-environment node */
import { test, expect } from '@jest/globals';

test('getAll API returns products', async () => {
  const response = await fetch('http://localhost:3000/api/getAll');
  const products = await response.json();
  expect(response.status).toBe(200);
  expect(products.length).toBe(10);
  expect(JSON.stringify(products)).toMatch('Dell');
  expect(JSON.stringify(products)).toMatch('Lenovo');
  expect(JSON.stringify(products)).toMatch('Acer');
});