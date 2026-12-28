export function monthlyCost(devices) {
  if (!Number.isSafeInteger(devices) || devices < 1 || devices > 1000) {
    throw new RangeError('Choose 1 to 1000 devices');
  }
  return 149 + Math.max(0, devices - 3) * 50;
}
