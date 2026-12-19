import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import {
  selectBagLines,
  selectTotals,
  selectAppliedCoupon,
} from '../store/selectors';
import { orderPlaced } from '../store/orderSlice';
import { SAVED_ADDRESSES } from '../data/addresses';
import { validatePayment } from '../lib/validators';
import { processPayment } from '../lib/payment';
import { buildOrder } from '../lib/order';
import AddressSection from '../components/AddressSection';
import AddressDialog from '../components/AddressDialog';
import PaymentSection from '../components/PaymentSection';
import OrderSummary from '../components/OrderSummary';

const LAST_METHOD_KEY = 'solebox:lastMethod';

// Start on the method used last time (never COD if it isn't allowed now)
function initialPayment(codAllowed) {
  let method = 'upi';
  try {
    const saved = localStorage.getItem(LAST_METHOD_KEY);
    if (['upi', 'card', 'netbanking'].includes(saved) || (saved === 'cod' && codAllowed)) {
      method = saved;
    }
  } catch {
    /* storage blocked: fall back to UPI */
  }
  return {
    method,
    upi: { app: '', id: '' },
    card: { number: '', expiry: '', cvv: '', name: '' },
    netbanking: { bank: '' },
  };
}

const rememberMethod = (method) => {
  try {
    localStorage.setItem(LAST_METHOD_KEY, method);
  } catch {
    /* ignore */
  }
};

export default function Checkout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const lines = useSelector(selectBagLines);
  const totals = useSelector(selectTotals);
  const coupon = useSelector(selectAppliedCoupon);

  const [addresses, setAddresses] = useState(SAVED_ADDRESSES);
  const [addressId, setAddressId] = useState(SAVED_ADDRESSES[0].id);
  const [pickingAddress, setPickingAddress] = useState(false);
  const [payment, setPayment] = useState(() => initialPayment(totals.codAllowed));
  const [status, setStatus] = useState('idle'); // 'idle' | 'processing' | 'failed'
  const [failure, setFailure] = useState('');

  // A ref changes instantly, state only on the next render: a fast double tap
  // could slip through before `status` updates, so the ref is the real lock.
  const busy = useRef(false);
  const mounted = useRef(true);
  useEffect(() => {
    mounted.current = true;
    return () => {
      mounted.current = false;
    };
  }, []);

  const address = addresses.find((a) => a.id === addressId) ?? addresses[0];
  const { valid, errors } = useMemo(
    () => validatePayment(payment, totals),
    [payment, totals]
  );

  // Nothing to pay for: send them back to the bag
  if (lines.length === 0) return <Navigate to="/bag" replace />;

  const fail = (message) => {
    busy.current = false;
    setFailure(message);
    setStatus('failed');
  };

  const handleSubmit = async (e) => {
    e.preventDefault(); // Enter key in a field also lands here
    if (!valid || busy.current) return;

    busy.current = true;
    setStatus('processing');
    setFailure('');

    try {
      const result = await processPayment(payment);
      if (!mounted.current) return; // shopper left the page meanwhile

      if (!result.ok) {
        fail(result.error);
        return;
      }
      rememberMethod(payment.method);
      dispatch(orderPlaced(buildOrder({ lines, totals, coupon, address, payment })));
      navigate('/success', { replace: true });
    } catch {
      if (mounted.current) fail('Something went wrong. Please try again.');
    }
  };

  return (
    <div className="container checkout">
      <Link to="/bag" className="back-link">← Back to bag</Link>

      <header className="page-head">
        <h1>Checkout</h1>
        <p>Demo checkout · no real payment is taken</p>
      </header>

      <div className="co-layout">
        <form id="checkout-form" onSubmit={handleSubmit} noValidate>
          {/* a disabled fieldset locks every field while the payment is processing */}
          <fieldset className="co-fieldset" disabled={status === 'processing'}>
            <legend className="visually-hidden">Delivery and payment</legend>
            <AddressSection address={address} onChange={() => setPickingAddress(true)} />
            <PaymentSection
              payment={payment}
              errors={errors}
              totals={totals}
              onChange={setPayment}
            />
          </fieldset>
        </form>

        <OrderSummary
          lines={lines}
          totals={totals}
          couponCode={coupon?.code}
          method={payment.method}
          canPay={valid}
          status={status}
          failure={failure}
        />
      </div>

      {/* Outside the <form>: the dialog has its own form, and forms can't be nested */}
      {pickingAddress && (
        <AddressDialog
          addresses={addresses}
          selectedId={address.id}
          onSelect={setAddressId}
          onAdd={(a) => {
            const added = { ...a, id: `a${Date.now()}`, label: 'Other' };
            setAddresses((list) => [...list, added]);
            setAddressId(added.id);
          }}
          onClose={() => setPickingAddress(false)}
        />
      )}
    </div>
  );
}