import { calculateTotal } from './checkout.js';

export function processOrder(items) {
  return calculateTotal(items);
}
