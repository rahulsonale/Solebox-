import { useState } from 'react';

export default function ProductImage({ product }) {
    const [failed, setFailed] = useState(false);
    const fullName = `${product.brand} ${product.name}`;

    if (failed) {
        return (
            <span className="card__fallback" role="img" aria-label={fullName}>
                {product.brand}
            </span>
        );
    }
    return (
        <img
            src={product.image}
            alt={fullName}
            loading="lazy"
            onError={() => setFailed(true)}
        />
    );
}