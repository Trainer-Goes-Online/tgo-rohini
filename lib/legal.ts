/**
 * Every business fact the footer, the policy pages, the checkout sheet and the
 * booking fallback need, in one place. Filled only from the client's own
 * site (landing footer, /book-a-call, /privacy-policy).
 *
 * ⚠️ EVERY `[TODO]` IS A LAUNCH BLOCKER AND RENDERS ON THE PAGE. None may be
 * invented. Razorpay's merchant review looks for the entity, address, phone
 * and email ON THE SITE, not inside one policy page.
 */
export const LEGAL = {
  /* ⚠️ The registered name on the Razorpay account: the payment sheet's
     `name`, which is what appears on the buyer's card statement. */
  entity: '[TODO: registered legal entity]',
  /* ⚠️ For a sole proprietorship, the individual on the PAN record. */
  legalName: '[TODO: legal name of the proprietor or company]',
  tradeName: 'Nutracy Lifestyle by Dr. Rohini Patil',
  /** As it should read in a sentence, lower case: 'a sole proprietorship'. Empty names no structure. */
  structure: '',
  address:
    'A diet, nutrition and wellness clinic, 3rd floor, above Rise n Shine plants boutique, Lane number 5, near Malaka Spice, Ganga fortune society, Meera Nagar, Koregaon Park, Pune, Maharashtra 411 001',
  /** The booking page's WhatsApp line. */
  phone: '+91 95030 70500',
  /** Digits with the country code. Empty disables tel: and wa.me links. */
  phoneHref: '+919503070500',
  /** The booking page's support address. */
  email: 'nutritionistnutracylifestyle01@gmail.com',
  /** The privacy policy's address for data requests. */
  privacyEmail: 'nutracylifestyle.ops@gmail.com',
  /** The privacy policy's phone line. */
  privacyPhone: '+91-8956126097',
  /* ⚠️ Inferred from the Pune address; confirm the forum with the client. */
  jurisdiction: '[TODO: courts of jurisdiction, e.g. Pune, Maharashtra]',
  effectiveDate: '23 December 2026',
  brand: 'Nutracy Lifestyle',
} as const;

export const EMAIL_LABEL = LEGAL.email || '[TODO: support email]';
export const PHONE_DIGITS = LEGAL.phoneHref.replace(/\D/g, '');
export const STRUCTURE_KNOWN = LEGAL.structure.trim().length > 0;
export const TRADING_AS: string = (LEGAL.tradeName as string) !== LEGAL.entity ? LEGAL.tradeName : '';

/* The client's own disclaimer, verbatim, from the footer of its live
   /best-diabetes-dietitian-india/book-a-call/ page. */
export const LEGAL_DISCLAIMER =
  'The information and consultations provided are for educational purposes and do not guarantee specific results. This is not a substitute for medical advice. Please continue any prescribed medication and consult your doctor before changing your treatment. Individual results vary.';
