import { useDispatch } from 'react-redux';
import { setQuantity, changeVariant, MAX_QTY } from '../store/bagSlice';
import { formatINR } from '../lib/format';
import ProductImage from './ProductImage';

export default function BagItem({ line, onRemove }) {
    const dispatch = useDispatch();
    const { lineId, product, size, color, quantity, price, mrp } = line;
    const name = `${product.brand} ${product.name}`;

    const setQty = (q) => dispatch(setQuantity({ lineId, quantity: q }));

    return (
        <li className="line">
            <div className="line__img" style={{ background: product.tone }}>
                <ProductImage product={product} />
            </div>

            <div className="line__main">
                <p className="card__brand">
                    {product.brand} · {product.sku}
                </p>
                <h2 className="line__name">{product.name}</h2>

                <div className="line__variants">
                    <label className="mini">
                        <span>
                            Size<span className="visually-hidden"> for {name}</span>
                        </span>
                        <select
                            value={size}
                            onChange={(e) =>
                                dispatch(
                                    changeVariant({ lineId, size: Number(e.target.value), color })
                                )
                            }
                        >
                            {product.sizes.map((s) => (
                                <option key={s} value={s}>UK {s}</option>
                            ))}
                        </select>
                    </label>

                    <label className="mini">
                        <span>
                            Colour<span className="visually-hidden"> for {name}</span>
                        </span>
                        <select
                            value={color}
                            onChange={(e) =>
                                dispatch(changeVariant({ lineId, size, color: e.target.value }))
                            }
                        >
                            {product.colors.map((c) => (
                                <option key={c} value={c}>{c}</option>
                            ))}
                        </select>
                    </label>
                </div>

                <div className="line__bottom">
                    <div className="line__controls">
                        <div className="stepper" role="group" aria-label={`Quantity for ${name}`}>
                            <button
                                type="button"
                                onClick={() => setQty(quantity - 1)}
                                disabled={quantity <= 1}
                                aria-label="Decrease quantity"
                            >
                                −
                            </button>
                            <span aria-live="polite" aria-atomic="true">{quantity}</span>
                            <button
                                type="button"
                                onClick={() => setQty(quantity + 1)}
                                disabled={quantity >= MAX_QTY}
                                aria-label="Increase quantity"
                            >
                                +
                            </button>
                        </div>

                        <button
                            type="button"
                            className="link-btn"
                            onClick={() => onRemove(line)}
                            aria-label={`Remove ${name} from bag`}
                        >
                            Remove
                        </button>
                    </div>

                    <p className="line__price">
                        <strong>
                            <span className="visually-hidden">Line total </span>
                            {formatINR(price * quantity)}
                        </strong>
                        <s>
                            <span className="visually-hidden">MRP </span>
                            {formatINR(mrp * quantity)}
                        </s>
                        {quantity > 1 && <small>{formatINR(price)} each</small>}
                    </p>
                </div>
            </div>
        </li>
    );
}