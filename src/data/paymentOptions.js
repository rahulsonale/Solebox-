export const UPI_APPS = [
    { id: 'gpay', label: 'Google Pay' },
    { id: 'phonepe', label: 'PhonePe' },
    { id: 'paytm', label: 'Paytm' },
];


export const POPULAR_BANKS = [
    { name: 'State Bank of India', short: 'SBI' },
    { name: 'HDFC Bank', short: 'HDFC' },
    { name: 'ICICI Bank', short: 'ICICI' },
    { name: 'Axis Bank', short: 'Axis' },
    { name: 'Kotak Mahindra Bank', short: 'Kotak' },
    { name: 'Punjab National Bank', short: 'PNB' },
];

export const ALL_BANKS = [
    ...POPULAR_BANKS.map((b) => b.name),
    'Bank of Baroda',
    'Bank of India',
    'Canara Bank',
    'Central Bank of India',
    'Federal Bank',
    'IDFC FIRST Bank',
    'Indian Bank',
    'IndusInd Bank',
    'RBL Bank',
    'South Indian Bank',
    'Union Bank of India',
    'Yes Bank',
].sort((a, b) => a.localeCompare(b));