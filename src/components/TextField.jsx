export default function TextField({ id, label, error, hint, adornment, ...inputProps }) {
    const describedBy = error ? `${id}-error` : hint ? `${id}-hint` : undefined;

    return (
        <div className={`tf ${adornment ? 'tf--adorned' : ''}`}>
            <label htmlFor={id} className="field__label">{label}</label>
            <div className="tf__wrap">
                <input
                    id={id}
                    aria-invalid={error ? 'true' : 'false'}
                    aria-describedby={describedBy}
                    {...inputProps}
                />
                {adornment}
            </div>
            {error ? (
                <p id={`${id}-error`} className="tf__error" role="alert">{error}</p>
            ) : hint ? (
                <p id={`${id}-hint`} className="tf__hint">{hint}</p>
            ) : null}
        </div>
    );
}