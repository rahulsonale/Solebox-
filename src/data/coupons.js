const pad = (n) => String(n).padStart(2, '0');


const daysFromNow = (n) => {
    const d = new Date();
    d.setDate(d.getDate() + n);
    return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
};

export const coupons = [
    {
        code: 'FIRST200',
        title: '₹200 off your first order',
        description: 'Flat ₹200 off on orders of ₹1,500 or more.',
        type: 'flat',
        value: 200,
        minOrder: 1500,
        expiry: daysFromNow(90),
    },
    {
        code: 'SOLE15',
        title: '15% off, up to ₹300',
        description: 'Get 15% off on orders of ₹2,000 or more.',
        type: 'percent',
        value: 15,
        maxDiscount: 300,
        minOrder: 2000,
        expiry: daysFromNow(45),
    },
    {
        code: 'BIGBOX500',
        title: '₹500 off big orders',
        description: 'Flat ₹500 off on orders of ₹4,000 or more.',
        type: 'flat',
        value: 500,
        minOrder: 4000,
        expiry: daysFromNow(180),
    },
    {
        code: 'RUN10',
        title: '10% off, up to ₹250',
        description: 'Get 10% off on any order of ₹999 or more.',
        type: 'percent',
        value: 10,
        maxDiscount: 250,
        minOrder: 999,
        expiry: daysFromNow(30),
    },
    {
        code: 'PAIR25',
        title: '25% off, up to ₹800',
        description: 'Get 25% off on orders of ₹6,000 or more.',
        type: 'percent',
        value: 25,
        maxDiscount: 800,
        minOrder: 6000,
        expiry: daysFromNow(365),
    },
    {
        code: 'DIWALI26',
        title: 'Festive ₹300 off',
        description: 'Flat ₹300 off on orders of ₹1,000 or more.',
        type: 'flat',
        value: 300,
        minOrder: 1000,
        expiry: '2026-11-15',
    },
];