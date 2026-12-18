import { useEffect, useMemo, useState } from 'react';
import { useProducts } from '../hooks/useProducts';
import { filterAndSort, DEFAULT_FILTERS } from '../lib/catalog';
import FilterBar from '../components/FilterBar';
import ProductCard from '../components/ProductCard';
import SkeletonCard from '../components/SkeletonCard';
import VariantSheet from '../components/VariantSheet';

export default function Listing() {
    const { status, data } = useProducts();
    const [filters, setFilters] = useState(DEFAULT_FILTERS);
    const [selected, setSelected] = useState(null); // product whose sheet is open
    const [toast, setToast] = useState('');

    const visible = useMemo(() => filterAndSort(data, filters), [data, filters]);

    useEffect(() => {
        if (!toast) return;
        const timer = setTimeout(() => setToast(''), 2500);
        return () => clearTimeout(timer);
    }, [toast]);

    const handleAdded = (product, size, color) =>
        setToast(`Added ${product.name} · ${color} · UK ${size}`);

    return (
        <div className="container">
            <header className="page-head">
                <h1>Fresh pairs.<br />Boxed.</h1>
                <p>Fourteen pairs, four brands, zero boring.</p>
            </header>

            <FilterBar
                filters={filters}
                onChange={setFilters}
                resultCount={status === 'ready' ? visible.length : 0}
            />

            {status === 'loading' && (
                <>
                    <p className="visually-hidden" role="status">Loading sneakers…</p>
                    <div className="grid" aria-busy="true">
                        {Array.from({ length: 8 }, (_, i) => <SkeletonCard key={i} />)}
                    </div>
                </>
            )}

            {status === 'ready' && visible.length > 0 && (
                <div className="grid">
                    {visible.map((p) => (
                        <ProductCard key={p.id} product={p} onAdd={setSelected} />
                    ))}
                </div>
            )}

            {status === 'ready' && visible.length === 0 && (
                <div className="empty">
                    <p className="empty__big">Empty box.</p>
                    <p>No pairs match those filters. Try loosening them.</p>
                    <button
                        type="button"
                        className="btn btn--lime"
                        onClick={() => setFilters(DEFAULT_FILTERS)}
                    >
                        Clear filters
                    </button>
                </div>
            )}

            {selected && (
                <VariantSheet
                    key={selected.id}
                    product={selected}
                    onClose={() => setSelected(null)}
                    onAdded={handleAdded}
                />
            )}

            <div className={`toast ${toast ? 'toast--show' : ''}`} role="status">
                {toast}
            </div>
        </div>
    );
}