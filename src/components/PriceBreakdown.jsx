import { formatINR } from '../lib/format';

export default function PriceBreakdown({ totals, couponCode }) {
    const t = totals;
    const couponApplied = couponCode && t.couponDiscount > 0;

    return (
        <section className="receipt" aria-label="Price details">
            <h2 className="receipt__title">Price details</h2>

            <dl className="receipt__rows">
                <div>
                    <dt>Total MRP</dt>
                    <dd>{formatINR(t.totalMrp)}</dd>
                </div>
                <div className="receipt__neg">
                    <dt>Discount on MRP</dt>
                    <dd>− {formatINR(t.mrpDiscount)}</dd>
                </div>
                <div className="receipt__neg">
                    <dt>Coupon{couponApplied ? ` (${couponCode})` : ''}</dt>
                    <dd>{t.couponDiscount > 0 ? `− ${formatINR(t.couponDiscount)}` : formatINR(0)}</dd>
                </div>
                <div>
                    <dt>Delivery</dt>
                    <dd>{t.deliveryFee === 0 ? 'FREE' : formatINR(t.deliveryFee)}</dd>
                </div>
            </dl>

            <div className="receipt__total">
                <span>Amount payable</span>
                <strong>{formatINR(t.payable)}</strong>
            </div>

            {t.totalSavings > 0 && (
                <p className="receipt__save">
                    You're saving {formatINR(t.totalSavings)} on this order
                </p>
            )}
        </section>
    );
}