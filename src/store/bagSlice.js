import { createSlice } from '@reduxjs/toolkit';

export const MAX_QTY = 10;


export const makeLineId = (productId, size, color) =>
    `${productId}-${size}-${color}`;

const initialState = {
    items: [],
    couponCode: null,
};

const bagSlice = createSlice({
    name: 'bag',
    initialState,
    reducers: {
        addItem(state, { payload: { productId, size, color } }) {
            const lineId = makeLineId(productId, size, color);
            const existing = state.items.find((i) => i.lineId === lineId);
            if (existing) {
                existing.quantity = Math.min(existing.quantity + 1, MAX_QTY);
            } else {
                state.items.push({ lineId, productId, size, color, quantity: 1 });
            }
        },

        removeItem(state, { payload: lineId }) {
            state.items = state.items.filter((i) => i.lineId !== lineId);
        },

        setQuantity(state, { payload: { lineId, quantity } }) {
            const item = state.items.find((i) => i.lineId === lineId);
            if (!item) return;
            item.quantity = Math.max(1, Math.min(quantity, MAX_QTY));
        },


        changeVariant(state, { payload: { lineId, size, color } }) {
            const item = state.items.find((i) => i.lineId === lineId);
            if (!item) return;

            const newId = makeLineId(item.productId, size, color);
            if (newId === lineId) return;

            const target = state.items.find((i) => i.lineId === newId);
            if (target) {

                target.quantity = Math.min(target.quantity + item.quantity, MAX_QTY);
                state.items = state.items.filter((i) => i.lineId !== lineId);
            } else {
                item.lineId = newId;
                item.size = size;
                item.color = color;
            }
        },

        applyCoupon(state, { payload: code }) {
            state.couponCode = code;
        },
        removeCoupon(state) {
            state.couponCode = null;
        },
        clearBag() {
            return initialState;
        },
        restoreItem(state, { payload: { item, index } }) {
            const existing = state.items.find((i) => i.lineId === item.lineId);
            if (existing) {

                existing.quantity = Math.min(existing.quantity + item.quantity, MAX_QTY);
                return;
            }
            state.items.splice(Math.min(index, state.items.length), 0, item);
        },
    },
});

export const {
    addItem,
    removeItem,
    restoreItem,
    setQuantity,
    changeVariant,
    applyCoupon,
    removeCoupon,
    clearBag,
} = bagSlice.actions;

export default bagSlice.reducer;