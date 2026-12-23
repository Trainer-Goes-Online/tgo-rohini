import type { Metadata } from 'next';

import '../legal.css';
import { LegalPage, type Clause } from '@/components/legal/LegalPage';
import { EMAIL_LABEL, LEGAL, LEGAL_DISCLAIMER, STRUCTURE_KNOWN, TRADING_AS } from '@/lib/legal';
import { feeLabel } from '@/lib/site';
import { START_DURATION, START_TITLE } from '@/lib/offer';

/* Not client-supplied: the client site has no terms page. Health and results
   clauses quote the client's own Disclaimer; the rest are house clauses. */

export const metadata: Metadata = {
  title: 'Terms & Conditions',
  description: 'The terms on which the strategy call is provided.',
  robots: { index: false, follow: false },
};

const CLAUSES: Clause[] = [
  {
    id: 'these-terms',
    heading: 'These terms',
    pending: <>These terms are not client-supplied. Have the client approve them before launch.</>,
    body: (
      <p>
        These terms apply when you use this website or pay the {feeLabel} booking fee for a{' '}
        {START_TITLE} provided by {LEGAL.entity}
        {STRUCTURE_KNOWN ? `, ${LEGAL.structure},` : ''}
        {TRADING_AS ? ` trading as ${TRADING_AS}` : ''}. By paying you accept these terms. If you
        do not accept them, please do not pay.
      </p>
    ),
  },
  {
    id: 'health-disclaimer',
    heading: 'Health disclaimer',
    body: (
      <>
        <p>
          All content, services, and programs offered by Nutracy Lifestyle by Dr. Rohini Patil
          are designed for wellness, nutrition education, and lifestyle improvement. They do not
          replace medical treatment or professional healthcare.
        </p>
        <ul>
          <li>Our services and guidance do not constitute medical advice or treatment.</li>
          <li>
            Please consult a certified medical professional before making any significant changes
            to your diet, medication, or health plan.
          </li>
        </ul>
        <p>{LEGAL_DISCLAIMER}</p>
      </>
    ),
  },
  {
    id: 'results',
    heading: 'Results',
    body: (
      <p>
        Outcomes may differ based on individual body type, health condition, and adherence to
        guidance. We do not guarantee specific results.
      </p>
    ),
  },
  {
    id: 'the-booking-fee',
    heading: `The ${feeLabel} booking fee`,
    body: (
      <p>
        The {feeLabel} pays for one {START_TITLE} ({START_DURATION}). Your slot is confirmed only
        after payment. Refunds are covered by the Refund Policy page, which forms part of these
        terms.
      </p>
    ),
  },
  {
    id: 'payment',
    heading: 'Payment',
    body: (
      <p>
        Payments are taken through our payment gateway. Prices are shown in Indian Rupees. We do
        not see or store your card details.
      </p>
    ),
  },
  {
    id: 'our-materials',
    heading: 'Our materials',
    body: (
      <p>
        The plans, guides and other materials we give you are licensed to you for your personal
        use. Please do not copy, publish or distribute them.
      </p>
    ),
  },
  {
    id: 'liability',
    heading: 'Limitation of liability',
    body: (
      <p>
        To the extent permitted by law, our total liability to you is limited to the amount you
        have paid us. Nothing in these terms limits liability that cannot be limited by law.
      </p>
    ),
  },
  {
    id: 'governing-law',
    heading: 'Governing law',
    body: (
      <p>
        These terms are governed by the laws of India. The courts in {LEGAL.jurisdiction} have
        exclusive jurisdiction over any dispute arising from them.
      </p>
    ),
  },
  {
    id: 'contact',
    heading: 'Contact',
    body: (
      <p>
        Questions about these terms go to{' '}
        {LEGAL.email ? <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> : EMAIL_LABEL}. Our full
        business details are below.
      </p>
    ),
  },
];

export default function TermsPage() {
  return (
    <LegalPage
      eyebrow="Terms & Conditions"
      title={
        <>
          The <em>terms</em> we work with you on
        </>
      }
      lede={
        <p>
          These terms cover what you pay for and the limits of what a nutrition and lifestyle
          consultation can do.
        </p>
      }
      clauses={CLAUSES}
      close={{
        heading: (
          <>
            Ask before you <em>pay</em>
          </>
        ),
        body: 'If anything on this page is unclear, put the question to us first.',
      }}
    />
  );
}
