import TextField from '../TextField';
import { UPI_APPS } from '../../data/paymentOptions';

export default function UpiPanel({ value, error, onChange, onTouch }) {
    return (
        <div className="panel">
            <fieldset className="opt">
                <legend>Pay with an app</legend>
                <div className="opt__row">
                    {UPI_APPS.map((app) => (
                        <label key={app.id} className="pill pill--wide">
                            <input
                                type="radio"
                                name="upi-app"
                                value={app.id}
                                checked={value.app === app.id}
                                onChange={() => onChange({ app: app.id, id: '' })}
                            />
                            <span>{app.label}</span>
                        </label>
                    ))}
                </div>
            </fieldset>

            <p className="panel__or" aria-hidden="true">or</p>

            <TextField
                id="upi-id"
                label="Enter UPI ID"
                placeholder="name@okhdfcbank"
                value={value.id}
                error={error}
                hint="Demo: fail@upi simulates a failed payment"
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                onChange={(e) => onChange({ app: '', id: e.target.value })}
                onBlur={onTouch}
            />
        </div>
    );
}