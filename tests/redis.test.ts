/** @jest-environment node */
import { test, expect } from '@jest/globals';

test('home page shows text from Redis', async () => {
  const response = await fetch('http://localhost:3000/');
  const html = await response.text();
  expect(response.status).toBe(200);
  expect(html).toMatch('Simple product managment app');
});