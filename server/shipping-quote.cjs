'use strict';
// Lab-only pure calculator. Caller must provide server-authoritative SKU prices,
// available stock and shipping policy. No payments, orders or writes occur here.
const fail = code => { const e = new Error(code); e.code = code; throw e; };
const money = n => Number.isSafeInteger(n) && n >= 0 && n <= 100000000;
const id = x => typeof x === 'string' && /^[A-Za-z0-9_-]{1,80}$/.test(x);
function quoteShipping({ lines, catalog, policy, zone }) {
  if (!Array.isArray(lines) || lines.length < 1 || lines.length > 30 ||
      !catalog || typeof catalog !== 'object' || Array.isArray(catalog) ||
      !policy || typeof policy !== 'object' || Array.isArray(policy) ||
      typeof zone !== 'string' || !Object.hasOwn(policy, zone)) fail('BAD_QUOTE_INPUT');
  const rate = policy[zone];
  if (!rate || !money(rate.feeCents) || !money(rate.freeFromCents) ||
      !Number.isSafeInteger(rate.revision) || rate.revision < 1) fail('BAD_SHIPPING_POLICY');
  const seen = new Set(); let subtotalCents = 0;
  const pricedLines = lines.map(line => {
    if (!line || !id(line.skuId) || !Number.isInteger(line.qty) ||
        line.qty < 1 || line.qty > 99 || seen.has(line.skuId)) fail('BAD_LINES');
    seen.add(line.skuId);
    const sku = Object.hasOwn(catalog, line.skuId) ? catalog[line.skuId] : null;
    if (!sku || !money(sku.priceCents) || sku.priceCents < 1 ||
        !Number.isSafeInteger(sku.stock) || sku.stock < 0) fail('SKU_UNAVAILABLE');
    if (sku.stock < line.qty) fail('OUT_OF_STOCK');
    const amount = sku.priceCents * line.qty;
    if (!money(amount) || !money(subtotalCents + amount)) fail('AMOUNT_OVERFLOW');
    subtotalCents += amount;
    return Object.freeze({ skuId:line.skuId, qty:line.qty, unitPriceCents:sku.priceCents, lineTotalCents:amount });
  });
  const shippingCents = subtotalCents >= rate.freeFromCents ? 0 : rate.feeCents;
  if (!money(subtotalCents + shippingCents)) fail('AMOUNT_OVERFLOW');
  return Object.freeze({ pricedLines:Object.freeze(pricedLines), subtotalCents,
    shippingCents, payableCents:subtotalCents + shippingCents,
    zone, policyRevision:rate.revision, realPaymentEnabled:false });
}
module.exports = { quoteShipping };
