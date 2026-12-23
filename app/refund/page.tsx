import type { Metadata } from 'next';

import '../legal.css';
import { LegalPage, type Clause } from '@/components/legal/LegalPage';
import { EMAIL_LABEL, LEGAL } from '@/lib/legal';
import { feeLabel } from '@/lib/site';

/* The client's refund term lives in the Disclaimer on their /privacy-policy/
   page; their /refund-policy/ URL returns 404. Clause 1 is that text, verbatim. */

export const metadata: Metadata = {
  title: 'Refund Policy',
  description: 'Refund policy for the strategy call booking fee.',
  robots: { index: false, follow: false },
};

const SupportEmail = () =>
  LEGAL.email ? <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> : <>{EMAIL_LABEL}</>;

const CLAUSES: Clause[] = [
  {
    id: 'no-refund-policy',
    heading: 'No Refund Policy',
    body: (
      <p>
        Due to the personalized nature of our consultations and services, we do not offer refunds
        once payment is made and services have been initiated.
      </p>
    ),
  },
  {
    id: 'what-this-covers',
    heading: 'What this covers',
    pending: (
      <>
        The client has not said when a {feeLabel} booking counts as &ldquo;initiated&rdquo;
        (on payment, on booking a slot, or on the call), or what happens if the team cancels.
        Confirm before launch.
      </>
    ),
    body: (
      <p>
        This policy applies to the {feeLabel} strategy call booking fee paid on this website.
      </p>
    ),
  },
  {
    id: 'contact',
    heading: 'Contact',
    body: (
      <p>
        Questions about a payment go to <SupportEmail />.
      </p>
    ),
  },
];

export default function RefundPage() {
  return (
    <LegalPage
      eyebrow="Refund Policy"
      title={
        <>
          Refund <em>Policy</em>
        </>
      }
      lede={<p>The terms that apply to the {feeLabel} strategy call booking fee.</p>}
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
