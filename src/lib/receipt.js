import { formatINR, formatDate, formatTime } from './format';

const WIDTH = 42;
const RULE = '-'.repeat(WIDTH);

// "Label ........ value", with the value pushed to the right edge
const row = (label, value) =>
    label + ' '.repeat(Math.max(1, WIDTH - label.length - value.length)) + value;

export function buildReceiptText(order) {
    const t = order.totals;
    const lines = [
        'SOLEBOX · Order receipt',
        RULE,
        `Order ID:   ${order.id}`,
        `Placed:     ${formatDate(order.placedAt)}, ${formatTime(order.placedAt)}`,
        `Payment:    ${order.paymentLabel}${order.paid ? '' : ' (to pay on delivery)'}`,
        `Delivery:   by ${formatDate(order.estimatedDelivery)}`,
        `Ship to:    ${order.address.name}, ${order.address.line}, ${order.address.city} ${order.address.pincode}`,
        RULE,
    ];

    for (const i of order.items) {
        lines.push(`${i.quantity} x ${i.product.brand} ${i.product.name}`);
        lines.push(row(`   UK ${i.size} · ${i.color}`, formatINR(i.price * i.quantity)));
    }

    lines.push(RULE);
    lines.push(row('Total MRP', formatINR(t.totalMrp)));
    lines.push(row('Discount on MRP', `-${formatINR(t.mrpDiscount)}`));
    lines.push(
        row(
            `Coupon${order.couponCode ? ` (${order.couponCode})` : ''}`,
            t.couponDiscount > 0 ? `-${formatINR(t.couponDiscount)}` : formatINR(0)
        )
    );
    lines.push(row('Delivery', t.deliveryFee === 0 ? 'FREE' : formatINR(t.deliveryFee)));
    lines.push(RULE);
    lines.push(row(order.paid ? 'AMOUNT PAID' : 'AMOUNT DUE ON DELIVERY', formatINR(t.payable)));
    lines.push('');
    lines.push('Demo store. No real payment was taken.');

    return lines.join('\n');
}

export function downloadReceipt(order) {
    const blob = new Blob([buildReceiptText(order)], {
        type: 'text/plain;charset=utf-8', // utf-8 so the ₹ symbol survives
    });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `solebox-receipt-${order.id}.txt`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url); // free the temporary blob URL
}