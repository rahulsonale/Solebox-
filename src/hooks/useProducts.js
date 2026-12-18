import { useEffect, useState } from 'react';
import { products } from '../data/products';

export function useProducts() {
    const [state, setState] = useState({ status: 'loading', data: [] });

    useEffect(() => {
        const timer = setTimeout(
            () => setState({ status: 'ready', data: products }),
            700
        );
        return () => clearTimeout(timer);
    }, []);

    return state;
}