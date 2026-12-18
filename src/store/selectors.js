import { createSelector } from '@reduxjs/toolkit';
import { products } from '../data/products';
import { coupons } from '../data/coupons';
import { calculateTotals } from '../lib/pricing';

const productById = Object.fromEntries(products.map((p) => [p.id, p]));


export const selectBagLines = createSelector(
    (state) => state.bag.items,
    (items) =>
        items.flatMap((item) => {
            const product = productById[item.productId];

            if (!product) return [];
            return [{ ...item, product, price: product.price, mrp: product.mrp }];
        })
);

export const selectAppliedCoupon = createSelector(
    (state) => state.bag.couponCode,
    (code) => coupons.find((c) => c.code === code) ?? null
);


export const selectTotals = createSelector(
    [selectBagLines, selectAppliedCoupon],
    (lines, coupon) => calculateTotals(lines, coupon)
);

export const selectBagCount = createSelector(
    selectTotals,
    (totals) => totals.itemCount
);