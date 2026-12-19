import assert from 'node:assert/strict';
import { products } from '../src/data/products.js';
import { coupons } from '../src/data/coupons.js';
import {
    calculateTotals,
    FREE_DELIVERY_ABOVE,
    DELIVERY_FEE,
    COD_LIMIT,
} from '../src/lib/pricing.js';

const rand = (n) => Math.floor(Math.random() * n);
const RUNS = 5000;

for (let run = 0; run < RUNS; run++) {
    const items = Array.from({ length: rand(5) }, () => {
        const p = products[rand(products.length)];
        return { price: p.price, mrp: p.mrp, quantity: 1 + rand(10) };
    });
    const coupon = Math.random() < 0.7 ? coupons[rand(coupons.length)] : null;
    const t = calculateTotals(items, coupon);
    const ctx = JSON.stringify({ items, coupon: coupon?.code });

    // The receipt rows must add up exactly
    assert.equal(
        t.payable,
        t.totalMrp - t.mrpDiscount - t.couponDiscount + t.deliveryFee,
        `rows don't add up: ${ctx}`
    );
    // Whole rupees only, never negative
    for (const key of ['totalMrp', 'subtotal', 'couponDiscount', 'deliveryFee', 'payable']) {
        assert.ok(Number.isInteger(t[key]) && t[key] >= 0, `${key} invalid: ${ctx}`);
    }
    // Coupon rules
    assert.ok(t.couponDiscount <= t.subtotal, `coupon exceeds subtotal: ${ctx}`);
    if (t.couponDiscount > 0) {
        assert.ok(t.subtotal >= coupon.minOrder, `min order ignored: ${ctx}`);
        if (coupon.maxDiscount) {
            assert.ok(t.couponDiscount <= coupon.maxDiscount, `cap ignored: ${ctx}`);
        }
    }
    // Delivery rules: free only when strictly above ₹999 (or nothing to deliver)
    const expectedFee = items.length === 0 || t.subtotal > FREE_DELIVERY_ABOVE ? 0 : DELIVERY_FEE;
    assert.equal(t.deliveryFee, expectedFee, `delivery wrong: ${ctx}`);
    // COD rule uses the final amount
    assert.equal(t.codAllowed, t.payable < COD_LIMIT, `COD wrong: ${ctx}`);
}

console.log(`✓ ${RUNS} random bags passed every check`);