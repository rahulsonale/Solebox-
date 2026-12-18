import { discountPercent, formatINR } from './format';

export const SORTS = [
    { value: 'featured', label: 'Featured' },
    { value: 'price-asc', label: 'Price: low to high' },
    { value: 'price-desc', label: 'Price: high to low' },
    { value: 'discount', label: 'Biggest discount' },
];

export const PRICE_RANGES = [
    { value: 'all', label: 'Any price', min: 0, max: Infinity },
    { value: 'low', label: `Under ${formatINR(2000)}`, min: 0, max: 1999 },
    { value: 'mid', label: `${formatINR(2000)} – ${formatINR(3999)}`, min: 2000, max: 3999 },
    { value: 'high', label: `${formatINR(4000)} & above`, min: 4000, max: Infinity },
];

export const DEFAULT_FILTERS = {
    query: '',
    category: 'All',
    price: 'all',
    sort: 'featured',
};

const comparators = {
    'price-asc': (a, b) => a.price - b.price,
    'price-desc': (a, b) => b.price - a.price,
    discount: (a, b) =>
        discountPercent(b.price, b.mrp) - discountPercent(a.price, a.mrp),
};

export function filterAndSort(list, { query, category, price, sort }) {
    const q = query.trim().toLowerCase();
    const range = PRICE_RANGES.find((r) => r.value === price) ?? PRICE_RANGES[0];

    const result = list.filter(
        (p) =>
            (category === 'All' || p.category === category) &&
            p.price >= range.min &&
            p.price <= range.max &&
            (!q || `${p.brand} ${p.name} ${p.category}`.toLowerCase().includes(q))
    );


    return comparators[sort] ? result.sort(comparators[sort]) : result;
}