import { familyQuote } from './quote.mjs';

function printQuote(devices) {
  const { monthly, yearly } = familyQuote(devices);
  console.log(`${devices} устройств: ${monthly} ₽/мес, ${yearly} ₽/год`);
}

printQuote(Number(process.argv[2] ?? 5));
