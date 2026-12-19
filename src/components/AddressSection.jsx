export default function AddressSection({ address, onChange }) {
    return (
        <section className="co-card" aria-labelledby="addr-title">
            <h2 id="addr-title" className="co-card__title">
                <span className="co-step" aria-hidden="true">1</span> Delivery address
            </h2>
            <div className="addr">
                <p className="addr__label">{address.label}</p>
                <p><strong>{address.name}</strong> · +91 {address.phone}</p>
                <p>{address.line}, {address.city} {address.pincode}</p>
            </div>
            <button type="button" className="link-btn link-btn--ink" onClick={onChange}>
                Change or add new
            </button>
        </section>
    );
}