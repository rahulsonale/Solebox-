import { calculateTotals } from './pricing.js';
import { coupons } from '../data/coupons.js';

const items = [{ price: 2499, mrp: 4999, quantity: 1 }];
console.log(calculateTotals(items, coupons[1]));