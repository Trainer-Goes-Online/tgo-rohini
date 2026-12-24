'use client';

/**
 *   checkout -> PAYMENT -> /book-a-call?p=<payment_id> -> BOOKING -> /thank-you
 *
 * The first page after a payment: it fires GA4's purchase keyed on the payment
 * id (Meta's Purchase is the webhook's), ViewContent on arrival, and Schedule
 * from Calendly's event_scheduled message before handing over to /thank-you.
 */

import { Suspense, useEffect, useRef, useState } from 'react';
import { useSearchParams } from 'next/navigation';

import { SiteFooter } from '@/components/shared/SiteFooter';
import { feeLabel, site } from '@/lib/site';
import { EMAIL_LABEL, LEGAL, PHONE_DIGITS } from '@/lib/legal';
import { BOOKING_FAQS, WALK_AWAY } from '@/lib/offer';
import { AlertIcon, CheckGlyph, SparkleGlyph, WhatsappIcon } from '@/components/shared/icons';
import { trackPurchase, trackSchedule, trackViewItem } from '@/lib/track';
import { CALENDLY_URL, PAY_KEY } from '@/lib/booking';

const CALENDLY_SRC = `${CALENDLY_URL}?embed_type=Inline&hide_gdpr_banner=1&primary_color=7D1D26&text_color=1C1416&background_color=ffffff`;

const isCalendly = (origin: string) => {
  try {
    const h = new URL(origin).hostname;
    return h === 'calendly.com' || h.endsWith('.calendly.com');
  } catch {
    return false;
  }
};

/* Calendly has posted e.data as a JSON string in some embed versions. */
const readEvent = (data: unknown): string => {
  if (typeof data === 'string') {
    try {
      return String((JSON.parse(data) as { event?: string })?.event ?? '');
    } catch {
      return '';
    }
  }
  return data && typeof data === 'object' ? String((data as { event?: string }).event ?? '') : '';
};

const RESCUE_WA_TEXT = encodeURIComponent(
  "Hi, I've paid for my consultation but none of the listed slots work for me. My details: Name: | Email: | Phone: | Preferred day and time:",
);
const RESCUE_MAILTO = LEGAL.email
  ? `mailto:${LEGAL.email}?subject=${encodeURIComponent('Consultation booking: preferred slot request')}&body=${encodeURIComponent(
      'Name:\nEmail:\nPhone:\nPreferred day and time:\n',
    )}`
  : '';

/* The source /book-a-call page, verbatim. */
const REASSURANCES = [
  'Dedicated session with a senior blood sugar specialist not a generic sales call.',
  'Your call details arrive in your inbox the moment you book.',
  'Need to change the time? Use the reschedule link in your confirmation email.',
] as const;

export default function BookACallPage() {
  return (
    <Suspense fallback={null}>
      <BookACall />
    </Suspense>
  );
}

function BookACall() {
  const params = useSearchParams();
  const paymentId = params.get('p') ?? '';
  /* GA4 value is always the fee: a hand-edited url cannot skew it. */
  const paidRupees = site.feeInr;
  const [state, setState] = useState<'loading' | 'ready' | 'failed' | 'unset'>(
    'loading',
  );

  const payRef = useRef(paymentId);
  payRef.current = paymentId;

  useEffect(() => {
    if (paymentId) trackPurchase(paymentId, paidRupees);
  }, [paymentId, paidRupees]);

  /* A UPI buyer can come back hours later straight onto this page. */
  const arrived = useRef(false);
  useEffect(() => {
    if (arrived.current) return;
    arrived.current = true;
    trackViewItem();
  }, []);

  useEffect(() => {
    if (!paymentId) return;
    try {
      sessionStorage.setItem(PAY_KEY, paymentId);
    } catch {
      /* private mode */
    }
  }, [paymentId]);

  useEffect(() => {
    let handed = false;
    const onMessage = (e: MessageEvent) => {
      if (handed || !isCalendly(e.origin)) return;
      if (readEvent(e.data) !== 'calendly.event_scheduled') return;
      handed = true;
      let id = payRef.current;
      try {
        id = id || sessionStorage.getItem(PAY_KEY) || '';
      } catch {
        /* private mode */
      }
      trackSchedule(id);
      const q = id ? `?p=${encodeURIComponent(id)}&booked=1` : '?booked=1';
      window.location.href = `/thank-you${q}`;
    };
    window.addEventListener('message', onMessage);
    return () => window.removeEventListener('message', onMessage);
  }, []);

  useEffect(() => {
    const t = window.setTimeout(() => setState((s) => (s === 'ready' ? s : 'failed')), 12000);
    return () => window.clearTimeout(t);
  }, []);

  return (
    <div className="sm-book">
      <div className="bk-strip">
        <span className="bk-strip-tick" aria-hidden>
          <CheckGlyph />
        </span>
        Payment confirmed
        <span className="bk-strip-sep" aria-hidden>
          ·
        </span>
        {feeLabel} received
        <span className="bk-strip-sep" aria-hidden>
          ·
        </span>
        EXPERT NUTRITION GUIDANCE
      </div>

      <section className="bk-body">
        <div className="wrap">
          <ol className="bk-steps" aria-label="Progress">
            <li className="done">
              <span className="bk-dot" aria-hidden>
                <CheckGlyph />
              </span>
              Pay
            </li>
            <li className="now" aria-current="step">
              <span className="bk-dot" aria-hidden>
                2
              </span>
              Book call
            </li>
          </ol>

          <div className="bk-mast">
            <span className="bk-pill">
              <SparkleGlyph /> One step left
            </span>
            <h1>
              Pick A Time. Show Up. <em>Leave With A Clear Plan.</em>
            </h1>
            <p className="bk-deck">
              Your {feeLabel} is in. Now lock in your private consultation and take the first real
              step towards better blood sugar. Pick a slot below.
            </p>
          </div>

          <div className="bk-card bk-wide" id="calendar">
            <div className="bk-card-head">
              <h2>Pick A Slot That Works For You</h2>
              <p>
                *Please wait a while and let the calendar load &amp; if its taking too long refresh
                the page
              </p>
            </div>

            <div className={state === 'ready' ? 'bk-cal-inset ready' : 'bk-cal-inset'}>
              {state !== 'ready' && (
                <p className={state === 'loading' ? 'bk-cal-note' : `bk-cal-note ${state}`}>
                  {state === 'unset'
                    ? '[TODO: booking calendar] The calendar is not connected yet. Use the options below and we will set up your slot personally.'
                    : state === 'failed'
                      ? 'The calendar could not load here. Use the direct link below and your booking will work exactly the same.'
                      : 'Loading the calendar.'}
                </p>
              )}
              <div className="bk-cal" id="sm-cal">
                <iframe
                  src={CALENDLY_SRC}
                  title="Book your consultation"
                  onLoad={() => setState('ready')}
                />
              </div>
            </div>

            {CALENDLY_URL ? (
              <p className="bk-direct">
                Calendar not showing?{' '}
                <a href={CALENDLY_URL} target="_blank" rel="noopener noreferrer">
                  Open the booking page directly
                </a>
                .
              </p>
            ) : null}

            <ul className="bk-reassure">
              {REASSURANCES.map((t) => (
                <li key={t}>
                  <span className="bk-check" aria-hidden>
                    <CheckGlyph />
                  </span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="bk-rescue bk-wide">
            <span className="bk-rescue-eyebrow">
              <AlertIcon size={14} />
              Preferred slot not available?
            </span>
            <h2>Can&apos;t find a time that works for you?</h2>
            <p>
              You&apos;ve already paid and your seat is reserved, so you won&apos;t lose it. If none
              of the times above suit you, message us your{' '}
              <strong>name, email, phone number and preferred day and time</strong>, and we&apos;ll
              personally set up your slot.
            </p>
            <div className="bk-rescue-acts">
              {PHONE_DIGITS ? (
                <a
                  className="bk-rescue-wa"
                  href={`https://wa.me/${PHONE_DIGITS}?text=${RESCUE_WA_TEXT}`}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <WhatsappIcon size={17} />
                  Message us on WhatsApp
                </a>
              ) : null}
              {RESCUE_MAILTO ? (
                <a className="bk-rescue-mail" href={RESCUE_MAILTO}>
                  ✉ Email us
                </a>
              ) : null}
            </div>
            <p className="bk-rescue-direct">
              {PHONE_DIGITS ? <a href={`https://wa.me/${PHONE_DIGITS}`}>{LEGAL.phone}</a> : LEGAL.phone}
              <span aria-hidden> · </span>
              {LEGAL.email ? <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> : EMAIL_LABEL}
            </p>
          </div>

          <h2 className="bk-h2">
            What You Walk Away <em>With</em>
          </h2>
          <ol className="bk-value">
            {WALK_AWAY.map((w, i) => (
              <li key={w.title}>
                <span className="bk-ord">{String(i + 1).padStart(2, '0')}</span>
                <h3>{w.title}</h3>
                <p>{w.body}</p>
              </li>
            ))}
          </ol>

          <div className="bk-nudge">
            <h2>
              Paying Was Step One. <em>Booking Is What Changes Things.</em>
            </h2>
            <p>
              It&apos;s easy to think &ldquo;I&apos;ll book it on Monday&rdquo;. Then Monday passes,
              the weeks go by, and your sugar levels stay where they are.
            </p>
            <p>You&apos;re already through the hardest part. Take 30 seconds and pick a slot.</p>
            <a className="bk-btn" href="#calendar">
              Pick my slot
              <span aria-hidden>&nbsp;&rarr;</span>
            </a>
          </div>

          <h2 className="bk-h2">Two Quick Questions Before You Book</h2>
          <div className="bk-faq">
            {BOOKING_FAQS.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                {f.a.map((para) => (
                  <p key={para}>{para}</p>
                ))}
              </details>
            ))}
          </div>

          <div className="bk-final">
            <h2>
              You&rsquo;ve paid. Now <em>lock the call.</em>
            </h2>
            <p>One slot. 1:1 with a Dedicated specialist. Then the real work starts.</p>
            <a className="bk-btn lg" href="#calendar">
              Take me to the calendar
              <span aria-hidden>&nbsp;&rarr;</span>
            </a>
          </div>

          <p className="bk-help">
            Trouble booking? Write to{' '}
            {LEGAL.email ? <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> : EMAIL_LABEL} or call{' '}
            {LEGAL.phoneHref ? <a href={`tel:${LEGAL.phoneHref}`}>{LEGAL.phone}</a> : LEGAL.phone}.
          </p>
        </div>
      </section>

      <SiteFooter />
    </div>
  );
}
