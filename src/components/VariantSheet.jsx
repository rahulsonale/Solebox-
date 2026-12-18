import { useEffect, useRef, useState } from 'react';
import { useDispatch } from 'react-redux';
import { addItem } from '../store/bagSlice';
import { formatINR } from '../lib/format';

export default function VariantSheet({ product, onClose, onAdded }) {
    const dialogRef = useRef(null);
    const dispatch = useDispatch();
    const [size, setSize] = useState(null);
    const [color, setColor] = useState(product.colors[0]);
    const [error, setError] = useState('');

    useEffect(() => {
        const dialog = dialogRef.current;
        if (!dialog.open) dialog.showModal();
    }, []);

    const closeSheet = () => dialogRef.current.close(); // fires the dialog's onClose

    const handleAdd = () => {
        if (size === null) {
            setError('Pick a size to continue');
            return;
        }
        dispatch(addItem({ productId: product.id, size, color }));
        onAdded(product, size, color);
        closeSheet();
    };

    return (
        <dialog
            ref={dialogRef}
            className="sheet"
            aria-labelledby="sheet-title"
            onClose={onClose}
            onClick={(e) => {
                if (e.target === e.currentTarget) closeSheet(); // click on the backdrop
            }}
        >
            <div className="sheet__inner">
                <div className="sheet__head">
                    <div>
                        <p className="card__brand">{product.brand}</p>
                        <h2 id="sheet-title" className="sheet__title">{product.name}</h2>
                        <p className="sheet__price">{formatINR(product.price)}</p>
                    </div>
                    <button type="button" className="sheet__x" onClick={closeSheet} aria-label="Close">
                        ✕
                    </button>
                </div>

                <fieldset className="opt">
                    <legend>Colour</legend>
                    <div className="opt__row">
                        {product.colors.map((c) => (
                            <label key={c} className="pill">
                                <input
                                    type="radio"
                                    name="color"
                                    value={c}
                                    checked={color === c}
                                    onChange={() => setColor(c)}
                                />
                                <span>{c}</span>
                            </label>
                        ))}
                    </div>
                </fieldset>

                <fieldset className="opt">
                    <legend>Size (UK / India)</legend>
                    <div className="opt__row">
                        {product.sizes.map((s) => (
                            <label key={s} className="pill pill--size">
                                <input
                                    type="radio"
                                    name="size"
                                    value={s}
                                    checked={size === s}
                                    onChange={() => {
                                        setSize(s);
                                        setError('');
                                    }}
                                />
                                <span>{s}</span>
                            </label>
                        ))}
                    </div>
                    {error && <p className="opt__error" role="alert">{error}</p>}
                </fieldset>

                <button type="button" className="btn btn--lime sheet__cta" onClick={handleAdd}>
                    Add to bag · {formatINR(product.price)}
                </button>
            </div>
        </dialog>
    );
}