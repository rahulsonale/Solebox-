import TextField from '../TextField';
import {
    detectCardBrand,
    formatCardNumber,
    formatExpiry,
    digitsOnly,
} from '../../lib/validators';

export default function CardPanel({ value, errors, onChange, onTouch }) {
    const brand = detectCardBrand(value.number);

    const update = (key, transform) => (e) =>
        onChange({ ...value, [key]: transform(e.target.value) });

    return (
        <div className="panel">
            <p className="panel__note">
                Demo store: never enter real card details. Try 4111 1111 1111 1111.
            </p>

            <TextField
                id="card-number"
                label="Card number"
                placeholder="1234 5678 9012 3456"
                inputMode="numeric"
                autoComplete="off"
                maxLength={19}
                value={value.number}
                error={errors.cardNumber}
                hint={brand ? undefined : 'We accept Visa, Mastercard and RuPay'}
                adornment={<span className="brand-tag" aria-live="polite">{brand}</span>}
                onChange={update('number', formatCardNumber)}
                onBlur={() => onTouch('cardNumber')}
            />

            <div className="panel__row">
                <TextField
                    id="card-expiry"
                    label="Expiry (MM/YY)"
                    placeholder="MM/YY"
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={5}
                    value={value.expiry}
                    error={errors.cardExpiry}
                    onChange={update('expiry', formatExpiry)}
                    onBlur={() => onTouch('cardExpiry')}
                />
                <TextField
                    id="card-cvv"
                    label="CVV"
                    type="password"
                    placeholder="•••"
                    inputMode="numeric"
                    autoComplete="off"
                    maxLength={3}
                    value={value.cvv}
                    error={errors.cardCvv}
                    onChange={update('cvv', (v) => digitsOnly(v).slice(0, 3))}
                    onBlur={() => onTouch('cardCvv')}
                />
            </div>

            <TextField
                id="card-name"
                label="Name on card"
                autoComplete="off"
                value={value.name}
                error={errors.cardName}
                onChange={update('name', (v) => v)}
                onBlur={() => onTouch('cardName')}
            />
        </div>
    );
}