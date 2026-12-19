export const digitsOnly = (s) => s.replace(/\D/g, '');

/* ---------- UPI ---------- */
// handle@provider: letters, digits, dot, dash, underscore, then @, then letters
const UPI_PATTERN = /^[a-zA-Z0-9._-]{2,256}@[a-zA-Z]{2,64}$/;

export function validateUpiId(id) {
    const v = id.trim();
    if (!v) return 'Enter your UPI ID';
    if (!UPI_PATTERN.test(v)) return 'Enter a valid UPI ID, like name@okbank';
    return '';
}

/* ---------- card ---------- */
export function detectCardBrand(number) {
    const d = digitsOnly(number);
    if (/^4/.test(d)) return 'Visa';
    // Mastercard: 51-55, and the newer 2221-2720 range
    if (/^(5[1-5]|2(22[1-9]|2[3-9]\d|[3-6]\d\d|7[01]\d|720))/.test(d)) return 'Mastercard';
    // RuPay: 60, 65, 81, 82, 508
    if (/^(60|65|81|82|508)/.test(d)) return 'RuPay';
    return '';
}

// "4111111111111111" -> "4111 1111 1111 1111"
export const formatCardNumber = (v) =>
    digitsOnly(v).slice(0, 16).replace(/(.{4})/g, '$1 ').trim();

// "1230" -> "12/30" (the slash appears when the 3rd digit is typed)
export function formatExpiry(v) {
    const d = digitsOnly(v).slice(0, 4);
    return d.length > 2 ? `${d.slice(0, 2)}/${d.slice(2)}` : d;
}

// Luhn checksum: catches most mistyped card numbers
export function passesLuhn(digits) {
    let sum = 0;
    for (let i = 0; i < digits.length; i++) {
        let n = Number(digits[digits.length - 1 - i]);
        if (i % 2 === 1) {
            n *= 2;
            if (n > 9) n -= 9;
        }
        sum += n;
    }
    return sum % 10 === 0;
}

export function validateCardNumber(value) {
    const d = digitsOnly(value);
    if (!d) return 'Enter your card number';
    if (d.length < 16) return 'Card number must be 16 digits';
    if (!detectCardBrand(d)) return 'We accept Visa, Mastercard and RuPay';
    if (!passesLuhn(d)) return "This card number doesn't look right. Check and retype it";
    return '';
}

export function validateExpiry(value, now = new Date()) {
    const m = value.match(/^(\d{2})\/(\d{2})$/);
    if (!m) return 'Enter the expiry as MM/YY';
    const month = Number(m[1]);
    const year = 2000 + Number(m[2]);
    if (month < 1 || month > 12) return 'Month must be between 01 and 12';
    // A card works through the last day of its expiry month
    const endOfMonth = new Date(year, month, 0, 23, 59, 59);
    if (endOfMonth < now) return 'This card has expired';
    return '';
}

export const validateCvv = (v) => (/^\d{3}$/.test(v) ? '' : 'CVV is 3 digits');

export const validateCardName = (v) =>
    /^[A-Za-z][A-Za-z .'-]+$/.test(v.trim()) ? '' : 'Enter the name on the card';

/* ---------- address ---------- */
export const validatePhone = (v) =>
    /^[6-9]\d{9}$/.test(v) ? '' : 'Enter a 10-digit mobile number';

export const validatePincode = (v) =>
    /^[1-9]\d{5}$/.test(v) ? '' : 'Enter a 6-digit pincode';

export const validateMinLength = (what, min) => (v) =>
    v.trim().length >= min ? '' : `Enter ${what}`;

/* ---------- the whole payment form ---------- */
// Returns { valid, errors }. Only the SELECTED method is checked.
export function validatePayment(p, { codAllowed }, now = new Date()) {
    const errors = {};

    if (p.method === 'upi') {
        // An app OR a valid UPI ID is enough
        if (!p.upi.app) {
            const msg = validateUpiId(p.upi.id);
            if (msg) errors.upiId = msg;
        }
    } else if (p.method === 'card') {
        const { number, expiry, cvv, name } = p.card;
        const checks = {
            cardNumber: validateCardNumber(number),
            cardExpiry: validateExpiry(expiry, now),
            cardCvv: validateCvv(cvv),
            cardName: validateCardName(name),
        };
        for (const [key, msg] of Object.entries(checks)) if (msg) errors[key] = msg;
    } else if (p.method === 'netbanking') {
        if (!p.netbanking.bank) errors.bank = 'Choose your bank to continue';
    } else if (p.method === 'cod') {

        if (!codAllowed) errors.cod = 'Cash on delivery is not available for this order';
    } else {
        errors.method = 'Choose a payment method';
    }

    return { valid: Object.keys(errors).length === 0, errors };
}