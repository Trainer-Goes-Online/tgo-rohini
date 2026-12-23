import Link from 'next/link';

import { EMAIL_LABEL, LEGAL, LEGAL_DISCLAIMER } from '@/lib/legal';

/**
 * One footer, every surface, in the source footer's taupe band. It carries the
 * four facts Razorpay's merchant review looks for on the site: entity, postal
 * address, phone and email. The source's own link rows and socials follow.
 */
const LEGAL_LINKS = [
  { href: '/privacy', label: 'Privacy Policy' },
  { href: '/terms', label: 'Terms & Conditions' },
  { href: '/refund', label: 'Refund Policy' },
] as const;

const SRC = 'https://nutracylifestylebydrrohinipatil.com';

/* The source footer's second row, verbatim, pointing where the source points. */
const SITE_LINKS = [
  { href: `${SRC}/`, label: 'Best Dietician in India' },
  { href: `${SRC}/the-complete-guide-to-choosing-the-best-nutritionist-in-india-for-sustainable-weight-loss/`, label: 'Obesity Nutritionist' },
  { href: `${SRC}/pcos-dietician-support-in-india-expert-nutrition-guidance-for-hormone-balance/`, label: 'Pcos Nutritionist' },
  { href: `${SRC}/how-a-skilled-dietician-for-kidney-disease-creates-personalised-indian-kidney-diet-plans/`, label: 'Dietician For Kidney Disease' },
  { href: `${SRC}/best-dietician-for-hypothyroidism-expert-nutrition-guidance-for-thyroid-health/`, label: 'Dietician For Hypothyroidism' },
  { href: `${SRC}/finding-the-best-diabetes-dietitian-in-india-your-complete-guide-to-smarter-nutrition/`, label: 'Best Diabetes Dietitian India' },
  { href: `${SRC}/dubai/`, label: 'Best Dietician in Dubai' },
] as const;

const SOCIALS = [
  {
    href: 'https://www.youtube.com/@drrohinipatil',
    label: 'YouTube',
    d: 'M23 7.2a3 3 0 0 0-2.1-2.1C19 4.6 12 4.6 12 4.6s-7 0-8.9.5A3 3 0 0 0 1 7.2 31 31 0 0 0 .5 12a31 31 0 0 0 .5 4.8 3 3 0 0 0 2.1 2.1c1.9.5 8.9.5 8.9.5s7 0 8.9-.5a3 3 0 0 0 2.1-2.1 31 31 0 0 0 .5-4.8 31 31 0 0 0-.5-4.8zM9.7 15.1V8.9l5.8 3.1z',
  },
  {
    href: 'https://www.instagram.com/dr.rohini.somnath.patil?igsh=MW9vczFnZjltdzhzOQ==',
    label: 'Instagram',
    d: 'M12 2.2c3.2 0 3.6 0 4.8.1 3.3.1 4.8 1.7 4.9 4.9.1 1.3.1 1.6.1 4.8s0 3.6-.1 4.8c-.1 3.2-1.7 4.8-4.9 4.9-1.3.1-1.6.1-4.8.1s-3.6 0-4.8-.1c-3.3-.1-4.8-1.7-4.9-4.9C2.2 15.6 2.2 15.2 2.2 12s0-3.6.1-4.8C2.4 3.9 3.9 2.4 7.2 2.3 8.4 2.2 8.8 2.2 12 2.2zm0 4.8a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 8.2a3.2 3.2 0 1 1 0-6.4 3.2 3.2 0 0 1 0 6.4zm5.2-9.6a1.2 1.2 0 1 0 0 2.4 1.2 1.2 0 0 0 0-2.4z',
  },
  {
    href: 'https://linkedin.com/in/dr-rohini-patil-a7394513a',
    label: 'LinkedIn',
    d: 'M4.98 3.5a2.5 2.5 0 1 1 0 5 2.5 2.5 0 0 1 0-5zM3 9.5h4V21H3zM9.5 9.5h3.8v1.6h.1c.5-1 1.8-2 3.8-2 4 0 4.8 2.6 4.8 6V21h-4v-5.1c0-1.2 0-2.8-1.7-2.8s-2 1.3-2 2.7V21h-4z',
  },
  {
    href: 'https://www.facebook.com/share/17SLpNfhbR/?mibextid=wwXIfr',
    label: 'Facebook',
    d: 'M14 8.5V6.8c0-.8.2-1.3 1.4-1.3H17V2.6c-.3 0-1.3-.1-2.4-.1-2.4 0-4 1.5-4 4.1v1.9H8V12h2.6v9.5H14V12h2.7l.4-3.5z',
  },
  {
    href: 'https://x.com/drrohinispatil',
    label: 'X',
    d: 'M17.8 3h3.1l-6.8 7.7 8 10.3h-6.3l-4.9-6.4L5.3 21H2.2l7.3-8.3L1.8 3h6.4l4.4 5.8zm-1.1 16.2h1.7L7.4 4.7H5.6z',
  },
] as const;

export function SiteFooter() {
  return (
    <footer className="sm-foot">
      <div className="sm-foot-wrap">
        <nav className="sm-foot-links" aria-label="Legal">
          {LEGAL_LINKS.map((l, i) => (
            <span key={l.href}>
              {i > 0 && <span className="sm-foot-bar" aria-hidden> | </span>}
              <Link href={l.href}>{l.label}</Link>
            </span>
          ))}
        </nav>

        <p className="sm-foot-lines">
          <span className="sm-foot-entity">{LEGAL.tradeName}</span>
          {!LEGAL.entity.startsWith('[TODO') && (
            <>
              <br />
              {LEGAL.entity}
            </>
          )}
          <br />
          {LEGAL.address}
          <br />
          {LEGAL.phoneHref ? <a href={`tel:${LEGAL.phoneHref}`}>{LEGAL.phone}</a> : LEGAL.phone}
          <span className="sm-foot-sep" aria-hidden>
            ·
          </span>
          {LEGAL.email ? <a href={`mailto:${LEGAL.email}`}>{LEGAL.email}</a> : EMAIL_LABEL}
        </p>

        <p className="sm-foot-site">
          {SITE_LINKS.map((l, i) => (
            <span key={l.href}>
              {i > 0 && <span className="sm-foot-bar" aria-hidden> | </span>}
              <a href={l.href} target="_blank" rel="noopener noreferrer">
                {l.label}
              </a>
            </span>
          ))}
        </p>

        <div className="sm-foot-social">
          {SOCIALS.map((s) => (
            <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}>
              <svg viewBox="0 0 24 24" aria-hidden>
                <path d={s.d} />
              </svg>
            </a>
          ))}
        </div>

        <p className="sm-foot-note">{LEGAL_DISCLAIMER}</p>

        <p className="sm-foot-copy">
          &copy; {new Date().getFullYear()} {LEGAL.tradeName}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
