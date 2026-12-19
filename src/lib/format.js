
export const formatINR = (amount) =>
    `₹${Number(amount).toLocaleString('en-IN')}`;

export const discountPercent = (price, mrp) =>
    Math.round(((mrp - price) / mrp) * 100);

export const formatDate = (iso) =>
    new Date(iso.length === 10 ? `${iso}T00:00:00` : iso).toLocaleDateString('en-IN', {
        day: 'numeric',
        month: 'short',
        year: 'numeric',
    });

export const formatTime = (iso) =>
    new Date(iso).toLocaleTimeString('en-IN', {
        hour: 'numeric',
        minute: '2-digit',
        hour12: true,
    });