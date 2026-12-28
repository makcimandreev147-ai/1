import { monthlyCost } from './pricing.mjs';

export function familyQuote(devices) {
  const monthly = monthlyCost(devices);
  return { monthly, yearly: monthly * 12 };
}
