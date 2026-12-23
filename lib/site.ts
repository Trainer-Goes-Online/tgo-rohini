/**
 * The one declaration of the price. The checkout, the Razorpay amount and
 * every Meta / GA4 `value` read the derived values below.
 *
 * `Number(x) || 97`: a .env.local copied from .env.example ships the key
 * present but blank, and Number('') is 0.
 */
export const site = {
  checkoutUrl: '/checkout',
  feeInr: Number(process.env.NEXT_PUBLIC_PRICE_RUPEES ?? '97') || 97,
  /** The struck-through figure on the source checkout's order summary. */
  listInr: 999,
};

export const feePaise = site.feeInr * 100;
export const feeLabel = `₹${site.feeInr.toLocaleString('en-IN')}`;
export const listLabel = `₹${site.listInr.toLocaleString('en-IN')}`;
