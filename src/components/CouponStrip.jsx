import { Link } from 'react-router-dom';
import { formatINR } from '../lib/format';
import { getCouponStatus } from '../lib/pricing';

export default function CouponStrip({ coupon, totals, onRemove }) {
    if (!coupon) {
        return (
            <Link to="/coupons" className="strip strip--link">
                <span>
                    <strong className="strip__code">Apply coupon</strong>
                    <span className="strip__text">Find the best deal for your bag</span>
                </span>
                <span aria-hidden="true">→</span>
            </Link>
        );
    }

    const status = getCouponStatus(coupon, totals.subtotal);

    return (
        <div className={`strip ${status.available ? 'strip--on' : 'strip--warn'}`}>
            <div>
                <p className="strip__code">{coupon.code}</p>
                {status.available ? (
                    <p className="strip__text">
                        You save {formatINR(totals.couponDiscount)} with this coupon
                    </p>
                ) : (
                    <p className="strip__text" role="alert">
                        Not applied: {status.reason}
                    </p>
                )}
                <Link to="/coupons" className="strip__change">Change coupon</Link>
            </div>
            <button
                type="button"
                className="link-btn"
                onClick={onRemove}
                aria-label={`Remove coupon ${coupon.code}`}
            >
                Remove
            </button>
        </div>
    );
}