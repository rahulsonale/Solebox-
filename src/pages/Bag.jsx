import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectBagLines,
  selectTotals,
  selectAppliedCoupon,
} from '../store/selectors';
import { removeItem, restoreItem, removeCoupon } from '../store/bagSlice';
import { formatINR } from '../lib/format';
import BagItem from '../components/BagItem';
import DeliveryNudge from '../components/DeliveryNudge';
import CouponStrip from '../components/CouponStrip';
import PriceBreakdown from '../components/PriceBreakdown';

export default function Bag() {
  const dispatch = useDispatch();
  const lines = useSelector(selectBagLines);
  const totals = useSelector(selectTotals);
  const coupon = useSelector(selectAppliedCoupon);
  const [undo, setUndo] = useState(null); // { item, index, name }

  // The undo bar disappears by itself after 6 seconds
  useEffect(() => {
    if (!undo) return;
    const timer = setTimeout(() => setUndo(null), 6000);
    return () => clearTimeout(timer);
  }, [undo]);

  const handleRemove = (line) => {
    const index = lines.findIndex((l) => l.lineId === line.lineId);
    // Keep only what the store holds, so it can be restored as-is
    const item = {
      lineId: line.lineId,
      productId: line.productId,
      size: line.size,
      color: line.color,
      quantity: line.quantity,
    };
    dispatch(removeItem(line.lineId));
    setUndo({ item, index, name: line.product.name });
  };

  const handleUndo = () => {
    dispatch(restoreItem({ item: undo.item, index: undo.index }));
    setUndo(null);
  };

  return (
    <div className="container">
      <header className="page-head">
        <h1>Your bag</h1>
        {lines.length > 0 && (
          <p>
            Packing list · {totals.itemCount} {totals.itemCount === 1 ? 'pair' : 'pairs'}
          </p>
        )}
      </header>

      {lines.length === 0 ? (
        <div className="empty">
          <p className="empty__big">Empty box.</p>
          <p>Nothing packed yet. Let's fix that.</p>
          <Link to="/" className="btn btn--lime">Back to shopping</Link>
        </div>
      ) : (
        <div className="bag-layout">
          <ul className="lines" aria-label="Items in your bag">
            {lines.map((line) => (
              <BagItem key={line.lineId} line={line} onRemove={handleRemove} />
            ))}
          </ul>

          <aside className="bag-side">
            <DeliveryNudge totals={totals} />
            <CouponStrip
              coupon={coupon}
              totals={totals}
              onRemove={() => dispatch(removeCoupon())}
            />
            <PriceBreakdown totals={totals} couponCode={coupon?.code} />
            <Link to="/checkout" className="btn btn--lime bag__cta">
              Checkout · {formatINR(totals.payable)}
            </Link>
            <Link to="/" className="bag__continue">Continue shopping</Link>
          </aside>
        </div>
      )}

      {undo && (
        <div className="undo" role="status">
          <span>Removed {undo.name}.</span>
          <button type="button" className="undo__btn" onClick={handleUndo}>
            Undo
          </button>
        </div>
      )}
    </div>
  );
}