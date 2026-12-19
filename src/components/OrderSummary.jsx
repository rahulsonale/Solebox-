import { useState } from 'react';
import { formatINR } from '../lib/format';
import PriceBreakdown from './PriceBreakdown';

export default function OrderSummary({
    lines,
    totals,
    couponCode,
    method,
    canPay,
    status, // 'idle' | 'processing' | 'failed'
    failure,
}) {
    const [open, setOpen] = useState(false);
    const processing = status === 'processing';
    const amount = formatINR(totals.payable);

    const label = processing
        ? 'Processing…'
        : status === 'failed'
            ? `Retry · ${amount}`
            : method === 'cod'
                ? `Place order · ${amount}`
                : `Pay ${amount}`;

    return (
        <aside className={`summary ${open ? 'summary--open' : ''}`} aria-label="Order summary">
            <div className="summary__details" id="summary-details">
                <h2 className="summary__title">Your order</h2>
                <ul className="summary__items">
                    {lines.map((l) => (
                        <li key={l.lineId}>
                            <span>
                                {l.product.brand} {l.product.name}
                                <small>UK {l.size} · {l.color} · ×{l.quantity}</small>
                            </span>
                            <span>{formatINR(l.price * l.quantity)}</span>
                        </li>
                    ))}
                </ul>
                <PriceBreakdown totals={totals} couponCode={couponCode} />
            </div>

            <div className="summary__bar">
                {/* mobile only: shows the amount and expands the details */}
                <button
                    type="button"
                    className="summary__toggle"
                    aria-expanded={open}
                    aria-controls="summary-details"
                    onClick={() => setOpen((o) => !o)}
                >
                    <span>Amount payable</span>
                    <strong>{amount}</strong>
                    <span aria-hidden="true">{open ? '▾' : '▴'}</span>
                    <span className="visually-hidden">{open ? 'Hide' : 'Show'} price details</span>
                </button>

                {status === 'failed' && (
                    <p className="summary__fail" role="alert">{failure}</p>
                )}
                <p className="summary__note" role="status">
                    {processing ? "Processing your payment. Please don't close this page." : ''}
                </p>

                {/* form="checkout-form" lets this button submit the form that lives elsewhere */}
                <button
                    type="submit"
                    form="checkout-form"
                    className="btn btn--lime summary__pay"
                    disabled={!canPay || processing}
                    aria-busy={processing}
                    aria-describedby={!canPay && !processing ? 'pay-hint' : undefined}
                >
                    {processing && <span className="spinner" aria-hidden="true" />}
                    {label}
                </button>

                {!canPay && !processing && (
                    <p id="pay-hint" className="summary__hint">
                        Complete your payment details to continue
                    </p>
                )}
            </div>
        </aside>
    );
}