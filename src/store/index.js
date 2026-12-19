import { configureStore } from '@reduxjs/toolkit';
import bagReducer from './bagSlice';
import orderReducer from './orderSlice';

const STORAGE_KEY = 'solebox:v1';

function loadState() {
    try {
        const raw = localStorage.getItem(STORAGE_KEY);
        return raw ? JSON.parse(raw) : undefined;
    } catch {
        return undefined;
    }
}

export const store = configureStore({
    reducer: { bag: bagReducer, order: orderReducer },
    preloadedState: loadState(),
});


store.subscribe(() => {
    try {
        const { bag, order } = store.getState();
        localStorage.setItem(STORAGE_KEY, JSON.stringify({ bag, order }));
    } catch (error) {
        // Storage full or blocked: the app still works, it just won't persist
        console.warn('Could not save bag to localStorage', error);
    }
});