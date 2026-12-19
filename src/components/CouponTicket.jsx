import { useEffect, useState } from 'react';
import { formatINR, formatDate } from '../lib/format';
import { describeTerms } from '../lib/coupons';

export default function CouponTicket({
  coupon,
  locked = false,
  reason,
  saving = 0,
  isBest = false,
  isApplied = false,
  onApply,
  onRemove,
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState('');
  const termsId = `terms-${coupon.code}`;

  // Clear the "Copied" message after 1.5s
  useEffect(() => {
    if (!copied) return;
    const timer = setTimeout(() => setCopied(''), 1500);
    return () => clearTimeout(timer);
  }, [copied]);

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(coupon.code);
      setCopied('Copied');
    } catch {
      setCopied('Copy failed'); // clipboard needs https or localhost
    }
  };

  const classes = [
    'ticket',
    locked && 'ticket--locked',
    isBest && 'ticket--best',
    isApplied && 'ticket--applied',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <li className={classes}>
      {/* The stub repeats what the title says, so screen readers skip it */}
      <div className="ticket__stub" aria-hidden="true">
        {coupon.type === 'flat' ? (
          <span className="stub__big">{formatINR(coupon.value)}</span>
        ) : (
          <span className="stub__big">{coupon.value}%</span>
        )}
        <span className="stub__small">off</span>
        {coupon.type === 'percent' && (
          <span className="stub__small">up to {formatINR(coupon.maxDiscount)}</span>
        )}
        {locked && <span className="stub__lock">LOCKED</span>}
      </div>

      <div className="ticket__body">
        <div className="ticket__top">
          <code className="ticket__code">{coupon.code}</code>
          <button type="button" className="link-btn link-btn--ink" onClick={copyCode}>
            {copied === 'Copied' ? 'Copied ✓' : 'Copy'}
            <span className="visually-hidden"> code {coupon.code}</span>
          </button>
          <span className="visually-hidden" role="status">{copied}</span>

          {isBest && <span className="badge badge--best">Best offer</span>}
          {isApplied && <span className="badge">Applied ✓</span>}
        </div>

        <h3 className="ticket__title">{coupon.title}</h3>
        <p className="ticket__desc">{coupon.description}</p>
        <p className="ticket__meta">
          Min order {formatINR(coupon.minOrder)} · Expires {formatDate(coupon.expiry)}
        </p>

        {locked ? (
          <p className="ticket__reason">{reason}</p>
        ) : (
          <p className="ticket__save">You save {formatINR(saving)} on this bag</p>
        )}

        <div className="ticket__actions">
          {isApplied ? (
            <button type="button" className="btn ticket__btn" onClick={onRemove}>
              Remove<span className="visually-hidden"> coupon {coupon.code}</span>
            </button>
          ) : !locked ? (
            <button
              type="button"
              className="btn btn--lime ticket__btn"
              onClick={() => onApply(coupon.code)}
            >
              Apply<span className="visually-hidden"> coupon {coupon.code}</span>
            </button>
          ) : null}

          <button
            type="button"
            className="link-btn link-btn--ink"
            aria-expanded={open}
            aria-controls={termsId}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? 'Hide terms' : 'View terms'}
            <span className="visually-hidden"> for {coupon.code}</span>
          </button>
        </div>

        <ul id={termsId} className="ticket__terms" hidden={!open}>
          {describeTerms(coupon).map((t) => (
            <li key={t}>{t}</li>
          ))}
        </ul>
      </div>
    </li>
  );
}
