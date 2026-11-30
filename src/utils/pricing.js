import { DELIVERY_ZONES, FREE_DELIVERY_THRESHOLD, PROMO_CODES } from '../data/content';

/** Validates a promo code against the current subtotal. */
export function applyPromo(code, subtotal) {
  const key = code?.trim().toUpperCase();
  if (!key) return { ok: false, error: 'Enter a promo code' };
  const promo = PROMO_CODES[key];
  if (!promo) return { ok: false, error: 'That code is not valid' };
  if (promo.minSubtotal && subtotal < promo.minSubtotal) {
    return { ok: false, error: `Spend ₦${promo.minSubtotal.toLocaleString()} or more to use ${key}` };
  }
  return { ok: true, code: key, ...promo };
}

/** Single source of truth for order totals (cart page, drawer, checkout). */
export function computeTotals({ subtotal, zoneId = null, promo = null }) {
  let discount = 0;
  if (promo) {
    discount = promo.type === 'percent' ? Math.round((subtotal * promo.value) / 100) : promo.value;
    discount = Math.min(discount, subtotal);
  }
  const zone = DELIVERY_ZONES.find((z) => z.id === zoneId) ?? null;
  let delivery = zone ? zone.fee : null;
  if (zone?.id === 'lagos' && subtotal >= FREE_DELIVERY_THRESHOLD) delivery = 0;
  if (subtotal === 0) delivery = 0;
  const total = subtotal - discount + (delivery ?? 0);
  return { subtotal, discount, delivery, total, zone };
}
