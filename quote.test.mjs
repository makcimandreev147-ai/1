import test from 'node:test';
import assert from 'node:assert/strict';
import { familyQuote } from './quote.mjs';
import { monthlyCost } from './pricing.mjs';

test('base price includes three devices', () => assert.equal(monthlyCost(3), 149));
test('two extra devices', () => {
  assert.deepEqual(familyQuote(5), { monthly: 249, yearly: 2988 });
});
test('reject invalid counts', () => {
  for (const n of [0, -1, 1.5, NaN, 1001]) assert.throws(() => monthlyCost(n), RangeError);
});
