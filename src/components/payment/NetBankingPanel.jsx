import { POPULAR_BANKS, ALL_BANKS } from '../../data/paymentOptions';

export default function NetBankingPanel({ value, error, onChange, onTouch }) {
    return (
        <div className="panel">
            <fieldset className="opt">
                <legend>Popular banks</legend>
                <div className="opt__row">
                    {POPULAR_BANKS.map((b) => (
                        <label key={b.name} className="pill pill--wide">
                            <input
                                type="radio"
                                name="bank-quick"
                                value={b.name}
                                checked={value.bank === b.name}
                                onChange={() => onChange({ bank: b.name })}
                            />
                            <span>{b.short}</span>
                        </label>
                    ))}
                </div>
            </fieldset>

            <div className="tf">
                <label htmlFor="bank-select" className="field__label">Or choose from all banks</label>
                <div className="tf__wrap">
                    <select
                        id="bank-select"
                        value={value.bank}
                        aria-invalid={error ? 'true' : 'false'}
                        aria-describedby={error ? 'bank-error' : undefined}
                        onChange={(e) => onChange({ bank: e.target.value })}
                        onBlur={onTouch}
                    >
                        <option value="">Select your bank</option>
                        {ALL_BANKS.map((name) => (
                            <option key={name} value={name}>{name}</option>
                        ))}
                    </select>
                </div>
                {error && <p id="bank-error" className="tf__error" role="alert">{error}</p>}
            </div>
        </div>
    );
}