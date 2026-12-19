import { useEffect, useRef, useState } from 'react';
import TextField from './TextField';
import {
    digitsOnly,
    validatePhone,
    validatePincode,
    validateMinLength,
} from '../lib/validators';

const EMPTY = { name: '', phone: '', line: '', city: '', pincode: '' };

const FIELDS = [
    { key: 'name', label: 'Full name', autoComplete: 'name', validate: validateMinLength('the full name', 2) },
    { key: 'phone', label: 'Mobile number', digits: true, maxLength: 10, inputMode: 'numeric', autoComplete: 'tel-national', validate: validatePhone },
    { key: 'line', label: 'Flat, building, street', autoComplete: 'street-address', validate: validateMinLength('your address', 5) },
    { key: 'city', label: 'City', autoComplete: 'address-level2', validate: validateMinLength('the city', 2) },
    { key: 'pincode', label: 'Pincode', digits: true, maxLength: 6, inputMode: 'numeric', autoComplete: 'postal-code', validate: validatePincode },
];

export default function AddressDialog({ addresses, selectedId, onSelect, onAdd, onClose }) {
    const ref = useRef(null);
    const [view, setView] = useState('list'); // 'list' | 'form'
    const [choice, setChoice] = useState(selectedId);
    const [form, setForm] = useState(EMPTY);
    const [errors, setErrors] = useState({});

    useEffect(() => {
        if (!ref.current.open) ref.current.showModal();
    }, []);

    const close = () => ref.current.close(); // fires onClose below

    const confirm = () => {
        onSelect(choice);
        close();
    };

    const save = (e) => {
        e.preventDefault();
        const found = {};
        for (const f of FIELDS) {
            const msg = f.validate(form[f.key]);
            if (msg) found[f.key] = msg;
        }
        setErrors(found);
        const firstBad = FIELDS.find((f) => found[f.key]);
        if (firstBad) {
            document.getElementById(`addr-${firstBad.key}`)?.focus();
            return;
        }
        onAdd({
            ...form,
            name: form.name.trim(),
            line: form.line.trim(),
            city: form.city.trim(),
        });
        close();
    };

    return (
        <dialog
            ref={ref}
            className="sheet"
            aria-labelledby="addr-dialog-title"
            onClose={onClose}
            onClick={(e) => {
                if (e.target === e.currentTarget) close();
            }}
        >
            <div className="sheet__inner">
                <div className="sheet__head">
                    <h2 id="addr-dialog-title" className="sheet__title">
                        {view === 'list' ? 'Delivery address' : 'New address'}
                    </h2>
                    <button type="button" className="sheet__x" onClick={close} aria-label="Close">
                        ✕
                    </button>
                </div>

                {view === 'list' ? (
                    <>
                        <fieldset className="opt">
                            <legend className="visually-hidden">Saved addresses</legend>
                            <ul className="addr-list">
                                {addresses.map((a) => (
                                    <li key={a.id}>
                                        <label className="addr-opt">
                                            <input
                                                type="radio"
                                                name="address"
                                                value={a.id}
                                                checked={choice === a.id}
                                                onChange={() => setChoice(a.id)}
                                            />
                                            <span>
                                                <strong>{a.label}</strong> · {a.name}
                                                <br />
                                                {a.line}, {a.city} {a.pincode}
                                            </span>
                                        </label>
                                    </li>
                                ))}
                            </ul>
                        </fieldset>
                        <button type="button" className="btn btn--lime sheet__cta" onClick={confirm}>
                            Deliver here
                        </button>
                        <button type="button" className="link-btn link-btn--ink" onClick={() => setView('form')}>
                            + Add a new address
                        </button>
                    </>
                ) : (
                    <form onSubmit={save} noValidate className="addr-form">
                        {FIELDS.map((f, i) => (
                            <TextField
                                key={f.key}
                                id={`addr-${f.key}`}
                                label={f.label}
                                value={form[f.key]}
                                error={errors[f.key]}
                                maxLength={f.maxLength}
                                inputMode={f.inputMode}
                                autoComplete={f.autoComplete}
                                autoFocus={i === 0}
                                onChange={(e) => {
                                    const v = f.digits ? digitsOnly(e.target.value) : e.target.value;
                                    setForm({ ...form, [f.key]: v });
                                    setErrors({ ...errors, [f.key]: '' });
                                }}
                            />
                        ))}
                        <button type="submit" className="btn btn--lime sheet__cta">Save and deliver here</button>
                        <button type="button" className="link-btn link-btn--ink" onClick={() => setView('list')}>
                            ← Back to saved addresses
                        </button>
                    </form>
                )}
            </div>
        </dialog>
    );
}