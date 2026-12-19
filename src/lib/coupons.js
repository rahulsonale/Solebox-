import { getCouponStatus, getCouponDiscount } from './pricing';
import { formatINR, formatDate } from './format';

// Splits coupons into Available / Unavailable for the current bag value.
export function rankCoupons(list, subtotal, now = new Date()) {
  const available = [];
  const unavailable = [];

  for (const coupon of list) {
    const status = getCouponStatus(coupon, subtotal, now);
    if (status.available) {
      available.push({
        coupon,
        saving: getCouponDiscount(coupon, subtotal, now),
      });
    } else {
      unavailable.push({
        coupon,
        reason: status.reason,
        expired: status.kind === 'expired',
        gap: coupon.minOrder - subtotal,
      });
    }
  }

  // Biggest saving first, so the "best offer" is always at the top
  available.sort((a, b) => b.saving - a.saving);
  // Closest to unlocking first; expired ones go last
  unavailable.sort((a, b) => Number(a.expired) - Number(b.expired) || a.gap - b.gap);

  return { available, unavailable, bestCode: available[0]?.coupon.code ?? null };
}

// The "View terms" text, built from the coupon's own data
export function describeTerms(c) {
  return [
    `Valid on orders of ${formatINR(c.minOrder)} or more. We check the amount after MRP discounts and before delivery.`,
    c.type === 'percent'
      ? `You get ${c.value}% off${c.maxDiscount ? `, up to ${formatINR(c.maxDiscount)}` : ''}.`
      : `You get a flat ${formatINR(c.value)} off.`,
    `Valid until ${formatDate(c.expiry)}.`,
    'One coupon per order. It cannot be combined with other coupons.',
  ];
}
