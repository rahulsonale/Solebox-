import { formatINR } from '../lib/format';
import { FREE_DELIVERY_ABOVE } from '../lib/pricing';

export default function DeliveryNudge({ totals }) {
    const unlocked = totals.addForFreeDelivery === 0;
    const pct = unlocked
        ? 100
        : Math.min(100, Math.round((totals.subtotal / (FREE_DELIVERY_ABOVE + 1)) * 100));

    return (
        <div className={`nudge ${unlocked ? 'nudge--done' : ''}`}>
            <p className="nudge__text" aria-live="polite">
                {unlocked ? (
                    '✓ Free delivery unlocked'
                ) : (
                    <>
                        Add <strong>{formatINR(totals.addForFreeDelivery)}</strong> more for free delivery
                    </>
                )}
            </p>
            <div className="nudge__track" aria-hidden="true">
                <div className="nudge__fill" style={{ width: `${pct}%` }} />
            </div>
        </div>
    );
}