import { useState } from 'react';
import { formatINR } from '../lib/format';
import { COD_LIMIT } from '../lib/pricing';
import UpiPanel from './payment/UpiPanel';
import CardPanel from './payment/CardPanel';
import NetBankingPanel from './payment/NetBankingPanel';

const METHODS = [
    { id: 'upi', label: 'UPI', sub: 'Google Pay, PhonePe, Paytm or UPI ID' },
    { id: 'card', label: 'Credit / debit card', sub: 'Visa, Mastercard, RuPay' },
    { id: 'netbanking', label: 'Net banking', sub: 'All major banks' },
    { id: 'cod', label: 'Cash on delivery', sub: 'Pay when it arrives' },
];

export default function PaymentSection({ payment, errors, totals, onChange }) {
    // Errors only show after a field has been visited, so we don't shout while typing
    const [touched, setTouched] = useState({});
    const touch = (key) => setTouched((t) => (t[key] ? t : { ...t, [key]: true }));
    const shown = (key) => (touched[key] ? errors[key] : '');
    const patch = (method, value) => onChange({ ...payment, [method]: value });

    return (
        <section className="co-card" aria-labelledby="pay-title">
            <h2 id="pay-title" className="co-card__title">
                <span className="co-step" aria-hidden="true">2</span> Payment
            </h2>

            <fieldset className="methods">
                <legend className="visually-hidden">Payment method</legend>

                {METHODS.map((m) => {
                    const disabled = m.id === 'cod' && !totals.codAllowed;
                    const selected = payment.method === m.id;

                    return (
                        <div
                            key={m.id}
                            className={`method ${selected ? 'method--on' : ''} ${disabled ? 'method--off' : ''}`}
                        >
                            <label className="method__head">
                                <input
                                    type="radio"
                                    name="pay-method"
                                    value={m.id}
                                    checked={selected}
                                    disabled={disabled}
                                    onChange={() => onChange({ ...payment, method: m.id })}
                                />
                                <span className="method__text">
                                    <strong>{m.label}</strong>
                                    <small>
                                        {disabled
                                            ? `Not available on orders of ${formatINR(COD_LIMIT)} or more`
                                            : m.sub}
                                    </small>
                                </span>
                            </label>

                            {selected && (
                                <div className="method__panel">
                                    {m.id === 'upi' && (
                                        <UpiPanel
                                            value={payment.upi}
                                            error={shown('upiId')}
                                            onChange={(v) => patch('upi', v)}
                                            onTouch={() => touch('upiId')}
                                        />
                                    )}
                                    {m.id === 'card' && (
                                        <CardPanel
                                            value={payment.card}
                                            errors={{
                                                cardNumber: shown('cardNumber'),
                                                cardExpiry: shown('cardExpiry'),
                                                cardCvv: shown('cardCvv'),
                                                cardName: shown('cardName'),
                                            }}
                                            onChange={(v) => patch('card', v)}
                                            onTouch={touch}
                                        />
                                    )}
                                    {m.id === 'netbanking' && (
                                        <NetBankingPanel
                                            value={payment.netbanking}
                                            error={shown('bank')}
                                            onChange={(v) => patch('netbanking', v)}
                                            onTouch={() => touch('bank')}
                                        />
                                    )}
                                    {m.id === 'cod' && (
                                        <p className="panel panel__note">
                                            Pay {formatINR(totals.payable)} in cash or UPI when your order
                                            arrives. Please keep the exact amount handy.
                                        </p>
                                    )}
                                </div>
                            )}
                        </div>
                    );
                })}
            </fieldset>
        </section>
    );
}