// en-IN puts commas in Indian places: 1299 -> 1,299 and 1249900 -> 12,49,900
export const formatINR = (amount) =>
    `₹${Number(amount).toLocaleString('en-IN')}`;

export const discountPercent = (price, mrp) =>
    Math.round(((mrp - price) / mrp) * 100);

export const formatDate = (iso) =>
    new Date(iso).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });