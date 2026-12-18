
const SIZES = [6, 7, 8, 9, 10, 11];

const p = (id, brand, name, category, price, mrp, colors, tone) => ({
    id,
    sku: `SB-${String(id).padStart(3, '0')}`,
    brand,
    name,
    category,
    price,
    mrp,
    colors,
    sizes: SIZES,
    image: `/images/${id}.jpg`,
    tone,
});

export const CATEGORIES = ['Running', 'Casual', 'Basketball', 'Skate'];

export const products = [
    p(1, 'Volt', 'Sprint Pulse', 'Running', 2499, 4999, ['Lime', 'Black'], '#C6FF3D'),
    p(2, 'Volt', 'Aero Glide', 'Running', 3299, 5499, ['White', 'Red'], '#E5391D'),
    p(3, 'Northpaw', 'Trail Drift', 'Running', 2899, 4299, ['Olive', 'Sand'], '#8A8F5B'),
    p(4, 'Northpaw', 'Daily Cloud', 'Casual', 1799, 2999, ['White', 'Grey'], '#D9D9D9'),
    p(5, 'Northpaw', 'Street Loop', 'Casual', 1499, 2499, ['Black', 'Navy'], '#2B3A55'),
    p(6, 'Kicklab', 'Court King', 'Basketball', 4499, 7999, ['Red', 'Black'], '#E5391D'),
    p(7, 'Kicklab', 'Hoop Rise', 'Basketball', 3799, 5999, ['White', 'Blue'], '#3B6FE0'),
    p(8, 'Kicklab', 'Skyline High', 'Basketball', 5299, 8499, ['Black', 'Gold'], '#C9A227'),
    p(9, 'Rustle', 'Deck Classic', 'Skate', 1299, 2199, ['Black', 'White'], '#111111'),
    p(10, 'Rustle', 'Grind Low', 'Skate', 999, 1999, ['Brown', 'Grey'], '#7A5230'),
    p(11, 'Rustle', 'Ollie Pro', 'Skate', 1899, 2999, ['Navy', 'Red'], '#2B3A55'),
    p(12, 'Volt', 'Marathon X', 'Running', 5999, 9999, ['Black', 'Lime'], '#111111'),
    p(13, 'Northpaw', 'Loafer Sneak', 'Casual', 2199, 3499, ['Tan', 'Black'], '#B98B5A'),
    p(14, 'Kicklab', 'Retro 85', 'Basketball', 3499, 5499, ['Cream', 'Green'], '#E8DFC4'),
];