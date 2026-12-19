import { useEffect, useRef } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { clearBag } from '../store/bagSlice';
import { clearOrder } from '../store/orderSlice';
import { formatINR, formatDate, formatTime } from '../lib/format';
import { downloadReceipt } from '../lib/receipt';
import ProductImage from '../components/ProductImage';
import PriceBreakdown from '../components/PriceBreakdown';

export default function Success() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const order = useSelector((state) => state.order.lastOrder);
  const headingRef = useRef(null);

  // Move focus to the heading so screen-reader users hear the result straight away
  useEffect(() => {
    headingRef.current?.focus();
  }, []);

  // Opened /success directly with no order: nothing to show
  if (!order) return <Navigate to="/" replace />;

  const t = order.totals;
  const firstName = order.address.name.split(' ')[0];

  const continueShopping = () => {
    dispatch(clearBag()); // empties the bag and removes the coupon
    dispatch(clearOrder());
    navigate('/');
  };

  return (
    <div className="container success">
      <section className="success__hero">
        {/* Decorative: the heading and the text below say the same thing */}
        <div className="parcel" aria-hidden="true">
          <div className="parcel__box">
            <div className="parcel__tape" />
            <span className="parcel__label">SOLEBOX · {order.id}</span>
          </div>
          <div className="parcel__stampwrap">
            <div className="stamp">SHIPPED</div>
          </div>
        </div>

        <div>
          <h1 ref={headingRef} tabIndex={-1}>Order placed.</h1>
          <p className="success__sub">
            Thanks, {firstName}. We're packing your {t.itemCount}{' '}
            {t.itemCount === 1 ? 'pair' : 'pairs'}.
          </p>
        </div>
      </section>

      <div className="success__grid">
        <div className="success__main">
          <section className="co-card" aria-labelledby="od-title">
            <h2 id="od-title" className="co-card__title">Order details</h2>
            <dl className="facts">
              <div>
                <dt>Order ID</dt>
                <dd className="facts__id">{order.id}</dd>
              </div>
              <div>
                <dt>{order.paid ? 'Amount paid' : 'To pay on delivery'}</dt>
                <dd>{formatINR(t.payable)}</dd>
              </div>
              <div>
                <dt>Payment method</dt>
                <dd>{order.paymentLabel}</dd>
              </div>
              <div>
                <dt>Placed on</dt>
                <dd>{formatDate(order.placedAt)}, {formatTime(order.placedAt)}</dd>
              </div>
              <div>
                <dt>Estimated delivery</dt>
                <dd>By {formatDate(order.estimatedDelivery)}</dd>
              </div>
              <div>
                <dt>Delivering to</dt>
                <dd>
                  {order.address.name}, {order.address.line}, {order.address.city}{' '}
                  {order.address.pincode}
                </dd>
              </div>
            </dl>
          </section>

          <section className="co-card" aria-labelledby="oi-title">
            <h2 id="oi-title" className="co-card__title">
              Items <span className="count">{t.itemCount}</span>
            </h2>
            <ul className="order-items">
              {order.items.map((i) => (
                <li key={i.lineId}>
                  <div className="oi__img" style={{ background: i.product.tone }}>
                    <ProductImage product={i.product} />
                  </div>
                  <div className="oi__text">
                    <strong>{i.product.brand} {i.product.name}</strong>
                    <small>UK {i.size} · {i.color} · Qty {i.quantity}</small>
                  </div>
                  <span className="oi__price">{formatINR(i.price * i.quantity)}</span>
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="success__side">
          <PriceBreakdown totals={t} couponCode={order.couponCode} />
          <button type="button" className="btn btn--lime success__cta" onClick={continueShopping}>
            Continue shopping
          </button>
          <button type="button" className="btn success__cta" onClick={() => downloadReceipt(order)}>
            Download receipt
          </button>
        </aside>
      </div>
    </div>
  );
}