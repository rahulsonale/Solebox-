import { UPI_APPS } from '../data/paymentOptions';
import { detectCardBrand, digitsOnly } from './validators';

export const DELIVERY_DAYS = 4;

export const generateOrderId = () =>
    `SB-${Date.now().toString(36).toUpperCase()}${Math.floor(Math.random() * 36)
        .toString(36)
        .toUpperCase()}`;

const pad = (n) => String(n).padStart(2, '0');

// "2026-12-23": a local date-only string, which formatDate() knows how to read
const toLocalISODate = (d) =>
    `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;

export function describePayment(p) {
    switch (p.method) {
        case 'upi': {
            const app = UPI_APPS.find((a) => a.id === p.upi.app);
            return `UPI · ${app ? app.label : p.upi.id.trim()}`;
        }
        case 'card': {
            const brand = detectCardBrand(p.card.number) || 'Card';
            return `${brand} ···· ${digitsOnly(p.card.number).slice(-4)}`;
        }
        case 'netbanking':
            return `Net banking · ${p.netbanking.bank}`;
        default:
            return 'Cash on delivery';
    }
}

export function buildOrder({ lines, totals, coupon, address, payment }) {
    const now = new Date();
    const arrival = new Date(now);
    arrival.setDate(arrival.getDate() + DELIVERY_DAYS);

    return {
        id: generateOrderId(),
        placedAt: now.toISOString(),
        estimatedDelivery: toLocalISODate(arrival),
        items: lines.map(({ lineId, size, color, quantity, price, mrp, product }) => ({
            lineId,
            size,
            color,
            quantity,
            price,
            mrp,
            product: {
                id: product.id,
                brand: product.brand,
                name: product.name,
                sku: product.sku,
                image: product.image,
                tone: product.tone,
            },
        })),
        totals,
        couponCode: coupon?.code ?? null,
        address,
        paymentMethod: payment.method,
        paymentLabel: describePayment(payment),
        paid: payment.method !== 'cod',
    };
}