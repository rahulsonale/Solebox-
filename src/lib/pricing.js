export const FREE_DELIVERY_ABOVE = 999;
export const DELIVERY_FEE = 49;
export const COD_LIMIT = 5000;

export function getCouponStatus(coupon, subtotal, now = new Date()) {

    const endOfExpiry = new Date(`${coupon.expiry}T23:59:59`);
    if (now > endOfExpiry) {
        return { available: false, reason: 'This coupon has expired', kind: 'expired' };
    }
    if (subtotal < coupon.minOrder) {
        const gap = coupon.minOrder - subtotal;
        return {
            available: false,
            reason: `Add ₹${gap.toLocaleString('en-IN')} more to unlock`,
            kind: 'min_order',
        };
    }
    return { available: true, reason: null };
}


export function getCouponDiscount(coupon, subtotal, now = new Date()) {
    if (!coupon) return 0;
    if (!getCouponStatus(coupon, subtotal, now).available) return 0;

    const raw =
        coupon.type === 'flat'
            ? coupon.value
            : Math.floor((subtotal * coupon.value) / 100);

    const capped = coupon.maxDiscount ? Math.min(raw, coupon.maxDiscount) : raw;
    return Math.min(capped, subtotal);
}

export function validateCouponCode(input, allCoupons, subtotal, now = new Date()) {
    const code = input.trim().toUpperCase();
    if (!code) return { ok: false, error: 'Enter a coupon code' };

    const coupon = allCoupons.find((c) => c.code === code);
    if (!coupon) return { ok: false, error: `"${code}" is not a valid coupon code` };

    const status = getCouponStatus(coupon, subtotal, now);
    if (!status.available) return { ok: false, error: status.reason };

    return { ok: true, coupon };
}

export function calculateTotals(items, coupon = null) {
    const totalMrp = items.reduce((s, i) => s + i.mrp * i.quantity, 0);
    const subtotal = items.reduce((s, i) => s + i.price * i.quantity, 0);
    const mrpDiscount = totalMrp - subtotal;
    const couponDiscount = getCouponDiscount(coupon, subtotal);

    const isEmpty = items.length === 0;
    const freeDelivery = subtotal > FREE_DELIVERY_ABOVE;
    const deliveryFee = isEmpty || freeDelivery ? 0 : DELIVERY_FEE;
    const addForFreeDelivery = isEmpty || freeDelivery
        ? 0
        : FREE_DELIVERY_ABOVE + 1 - subtotal;

    const payable = subtotal - couponDiscount + deliveryFee;

    return {
        itemCount: items.reduce((s, i) => s + i.quantity, 0),
        totalMrp,
        subtotal,
        mrpDiscount,
        couponDiscount,
        deliveryFee,
        addForFreeDelivery,
        payable,
        totalSavings: mrpDiscount + couponDiscount,
        codAllowed: payable < COD_LIMIT,
    };
}