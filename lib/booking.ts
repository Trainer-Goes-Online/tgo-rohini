/** sessionStorage key carrying the payment id from /book-a-call to
 *  /thank-you, in case Cal's success callback cannot read it. */
export const PAY_KEY = 'nt_payment_id';

/**
 * ⚠️ Cal.com "handle/event-slug". The client's live site books through
 * Calendly (nutracylifestylebydrrohinipatil/10min), not Cal.com, so this is
 * empty until a Cal.com event exists. In Cal's dashboard leave the event
 * type's own redirect EMPTY, or it wins over bookingSuccessful and Schedule
 * never fires.
 *
 * Empty shows the WhatsApp / email rescue instead of a calendar.
 */
export const CAL_LINK = '';
