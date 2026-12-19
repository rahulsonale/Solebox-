import { useState } from 'react';
import { coupons } from '../data/coupons';
import { validateCouponCode } from '../lib/pricing';

export default function CouponCodeForm({ subtotal, onApply }) {
  const [value, setValue] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = validateCouponCode(value, coupons, subtotal);
    if (!result.ok) {
      setError(result.error);
      return;
    }
    onApply(result.coupon.code);
  };

  return (
    <form className="codeform" onSubmit={handleSubmit} noValidate>
      <label htmlFor="coupon-input" className="field__label">
        Have a code?
      </label>
      <div className="codeform__row">
        <input
          id="coupon-input"
          type="text"
          value={value}
          placeholder="e.g. FIRST200"
          autoComplete="off"
          autoCapitalize="characters"
          spellCheck={false}
          aria-invalid={error ? 'true' : 'false'}
          aria-describedby={error ? 'coupon-error' : undefined}
          onChange={(e) => {
            setValue(e.target.value);
            setError(''); // clear the error as soon as they start fixing it
          }}
        />
        <button type="submit" className="btn btn--lime">Apply</button>
      </div>
      {error && (
        <p id="coupon-error" className="codeform__error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
