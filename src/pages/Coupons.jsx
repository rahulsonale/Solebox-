import { useMemo } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { selectTotals, selectAppliedCoupon } from '../store/selectors';
import { applyCoupon, removeCoupon } from '../store/bagSlice';
import { coupons } from '../data/coupons';
import { rankCoupons } from '../lib/coupons';
import { formatINR } from '../lib/format';
import CouponTicket from '../components/CouponTicket';
import CouponCodeForm from '../components/CouponCodeForm';

export default function Coupons() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const totals = useSelector(selectTotals);
  const applied = useSelector(selectAppliedCoupon);

  const { available, unavailable, bestCode } = useMemo(
    () => rankCoupons(coupons, totals.subtotal),
    [totals.subtotal]
  );

  // One coupon at a time: applyCoupon overwrites the old code.
  // Then go back to the bag, where the totals are already updated.
  const apply = (code) => {
    dispatch(applyCoupon(code));
    navigate('/bag');
  };

  return (
    <div className="container">
      <Link to="/bag" className="back-link">← Back to bag</Link>

      <header className="page-head">
        <h1>Coupons</h1>
        <p>
          {totals.itemCount > 0
            ? `Bag value ${formatINR(totals.subtotal)} (after MRP discount, before delivery)`
            : 'Your bag is empty, so every coupon is locked for now.'}
        </p>
      </header>

      {totals.itemCount === 0 && (
        <p className="coupon-note">
          Coupons unlock as you add pairs. <Link to="/">Go shopping</Link>
        </p>
      )}

      <CouponCodeForm subtotal={totals.subtotal} onApply={apply} />

      <section aria-labelledby="avail-title">
        <h2 id="avail-title" className="section-title">
          Available <span className="count">{available.length}</span>
        </h2>
        {available.length > 0 ? (
          <ul className="tickets">
            {available.map(({ coupon, saving }) => (
              <CouponTicket
                key={coupon.code}
                coupon={coupon}
                saving={saving}
                isBest={coupon.code === bestCode}
                isApplied={applied?.code === coupon.code}
                onApply={apply}
                onRemove={() => dispatch(removeCoupon())}
              />
            ))}
          </ul>
        ) : (
          <p className="empty empty--small">
            Nothing unlocked yet. Check the locked coupons below to see what to add.
          </p>
        )}
      </section>

      <section aria-labelledby="unavail-title">
        <h2 id="unavail-title" className="section-title">
          Unavailable <span className="count">{unavailable.length}</span>
        </h2>
        {unavailable.length > 0 ? (
          <ul className="tickets">
            {unavailable.map(({ coupon, reason }) => (
              <CouponTicket
                key={coupon.code}
                coupon={coupon}
                locked
                reason={reason}
                isApplied={applied?.code === coupon.code}
                onRemove={() => dispatch(removeCoupon())}
              />
            ))}
          </ul>
        ) : (
          <p className="empty empty--small">Every coupon is unlocked. Nice bag.</p>
        )}
      </section>
    </div>
  );
}
