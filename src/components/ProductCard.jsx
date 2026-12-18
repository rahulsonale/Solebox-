import { useState } from 'react';
import { formatINR, discountPercent } from '../lib/format';

export default function ProductCard({ product, onAdd }) {
    const [imgFailed, setImgFailed] = useState(false);
    const off = discountPercent(product.price, product.mrp);
    const fullName = `${product.brand} ${product.name}`;

    return (
        <article className="card">
            <div className="card__media" style={{ background: product.tone }}>
                {imgFailed ? (
                    <span className="card__fallback" role="img" aria-label={fullName}>
                        {product.brand}
                    </span>
                ) : (
                    <img
                        src={product.image}
                        alt={fullName}
                        loading="lazy"
                        onError={() => setImgFailed(true)}
                    />
                )}
                <span className="card__sku">{product.sku}</span>
                <span className="card__off">{off}% OFF</span>
            </div>

            <div className="card__body">
                <p className="card__brand">{product.brand}</p>
                <h2 className="card__name">{product.name}</h2>
                <p className="card__prices">
                    <strong>
                        <span className="visually-hidden">Price </span>
                        {formatINR(product.price)}
                    </strong>
                    <s>
                        <span className="visually-hidden">MRP </span>
                        {formatINR(product.mrp)}
                    </s>
                </p>
                <button
                    type="button"
                    className="btn btn--lime card__btn"
                    onClick={() => onAdd(product)}
                    aria-label={`Add ${fullName} to bag`}
                >
                    Add to bag
                </button>
            </div>
        </article>
    );
}