// Simulated payment gateway for the demo checkout (no real charge is made).
const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function processPayment(payment) {
  await delay(payment.method === 'cod' ? 500 : 1200);

  if (
    payment.method === 'upi' &&
    payment.upi.id.trim().toLowerCase() === 'fail@upi'
  ) {
    return {
      ok: false,
      error: 'Payment was declined by your bank. Please try again or use another method.',
    };
  }

  return { ok: true };
}
