/**
 * What is being sold, read by the checkout, the booking page, the thank-you
 * and the policy pages. Every client string is from the live source: the
 * landing page, its checkout, or its /book-a-call page.
 */
export const OFFER_PENDING = false;

/** The source checkout's line item. */
export const START_TITLE = 'Diabetes Strategy Call';
export const START_LINE = 'Personalised Consultation • Dedicated Specialist';

/** From the landing: "Book a 30-minute Diabetes Strategy Call with the Nutracy team". */
export const START_WITH = 'With the Nutracy team';
export const START_DURATION = '30-min Zoom';

/* Neutral labels for Razorpay's sheet, the GA4 item and Pabbly. They never
   reach Meta, and are kept apart from START_TITLE so a condition word cannot
   leak into a tracked payload when that is edited. */
export const PRODUCT_LABEL = 'Strategy Call Booking';
export const GA4_ITEM_ID = 'nutracy-call';

/**
 * The checkout's numbered "What's included" rows. Rows 1 to 3 are the
 * landing's "On the call, we will", verbatim. Row 4's line is the source
 * checkout's own; its short title is ours.
 */
export const START_COVERS: { t: string; d: string }[] = [
  { t: 'Review Your Reports', d: 'Look at your latest reports and current medicines.' },
  {
    t: 'Understand What May Be Holding You Back',
    d: 'Explore food, timing, sleep or stress as possible factors affecting your progress.',
  },
  {
    t: 'Get an Honest Recommendation',
    d: 'We’ll tell you honestly whether Nutracy is the right fit. If it isn’t, we’ll say so.',
  },
  {
    t: 'Your path forward',
    d: 'Walk-through of the 13-Week Programme and your personalised path forward',
  },
];

/** The source /book-a-call page, "What You Walk Away With", verbatim. */
export const WALK_AWAY: { title: string; body: string }[] = [
  {
    title: "An Honest Read On What's Keeping Your Sugar High",
    body: "Diet, meal timing, sleep, stress or activity: we look at your reports and routine and name what's really driving your numbers.",
  },
  {
    title: 'The Pattern In Your Day Behind The Spikes',
    body: "The late dinner, the tea-time snack, the skipped breakfast. The exact points in your day we'll plan around.",
  },
  {
    title: 'Your Next 30 Days, Mapped',
    body: 'What to change first, what to keep, what to track, while still eating roti, rice and home food. Realistic for your life.',
  },
];

/** The source /book-a-call page, "Two Quick Questions Before You Book", verbatim. */
export const BOOKING_FAQS: { q: string; a: string[] }[] = [
  {
    q: 'Will my call be directly with Dr. Rohini Patil?',
    a: [
      'No. Your consultation will be conducted by one of our expert nutritionists, who will understand your health goals and provide guidance tailored to your needs.',
    ],
  },
  {
    q: "What if I can't find a suitable time slot?",
    a: [
      "Don't worry! If none of the available slots work for you, simply message us on WhatsApp with your preferred day and time, and our team will help arrange your consultation.",
    ],
  },
];

/** What to have ready, from the landing's "Review Your Reports" row, in its words. */
export const HAVE_READY: { title: string; body: string }[] = [
  { title: 'Your latest reports', body: 'Look at your latest reports and current medicines.' },
  {
    title: 'Your routine',
    body: 'Explore food, timing, sleep or stress as possible factors affecting your progress.',
  },
];
