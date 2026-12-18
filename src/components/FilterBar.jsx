import { CATEGORIES } from '../data/products';
import { SORTS, PRICE_RANGES } from '../lib/catalog';

export default function FilterBar({ filters, onChange, resultCount }) {
    const set = (key) => (value) => onChange({ ...filters, [key]: value });

    return (
        <section className="filters" aria-label="Search, filter and sort">
            <div className="filters__row">
                <label className="field field--grow">
                    <span className="field__label">Search</span>
                    <input
                        type="search"
                        placeholder="Try “volt” or “skate”"
                        value={filters.query}
                        onChange={(e) => set('query')(e.target.value)}
                    />
                </label>

                <label className="field">
                    <span className="field__label">Price</span>
                    <select
                        value={filters.price}
                        onChange={(e) => set('price')(e.target.value)}
                    >
                        {PRICE_RANGES.map((r) => (
                            <option key={r.value} value={r.value}>{r.label}</option>
                        ))}
                    </select>
                </label>

                <label className="field">
                    <span className="field__label">Sort by</span>
                    <select
                        value={filters.sort}
                        onChange={(e) => set('sort')(e.target.value)}
                    >
                        {SORTS.map((s) => (
                            <option key={s.value} value={s.value}>{s.label}</option>
                        ))}
                    </select>
                </label>
            </div>

            <div className="chips" role="group" aria-label="Category">
                {['All', ...CATEGORIES].map((c) => (
                    <button
                        key={c}
                        type="button"
                        className="chip"
                        aria-pressed={filters.category === c}
                        onClick={() => set('category')(c)}
                    >
                        {c}
                    </button>
                ))}
            </div>


            <p className="filters__count" aria-live="polite">
                {resultCount} {resultCount === 1 ? 'pair' : 'pairs'}
            </p>
        </section>
    );
}