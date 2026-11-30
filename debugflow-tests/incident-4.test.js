import test from 'node:test';
import assert from 'node:assert/strict';
import { processOrder } from '../src/order.js';

test('processOrder handles arrays containing null or undefined items', () => {
  const items = [{ price: 10 }, undefined, { price: 20 }];
  const total = processOrder(items);
  assert.equal(total, 30);
});
