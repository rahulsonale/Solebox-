import { createSlice } from '@reduxjs/toolkit';

const orderSlice = createSlice({
    name: 'order',
    initialState: { lastOrder: null },
    reducers: {
        orderPlaced(state, { payload }) {
            state.lastOrder = payload;
        },
        clearOrder() {
            return { lastOrder: null };
        },
    },
});

export const { orderPlaced, clearOrder } = orderSlice.actions;
export default orderSlice.reducer;