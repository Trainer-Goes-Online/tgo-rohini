import './landing.css';

import Link from 'next/link';

import { SiteFooter } from '@/components/shared/SiteFooter';
import { site } from '@/lib/site';
import { asset } from './asset-version';
import { CALL, FIT, HELPS, HERO, PROFILE, RESULTS, SEATS_LEFT, STICKY, TESTIMONIALS_TITLE } from './content';
import { Faq } from './Faq';
import { ProfileReveal } from './ProfileReveal';
import { ResultsGrid } from './ResultsGrid';
import { Testimonials } from './Testimonials';
import { ArrowUpRightGlyph, AsteriskGlyph, ClockGlyph, SparkleGlyph } from '@/components/shared/icons';

/**
 * Replica of the live Nutracy diabetes landing page, section for section, in
 * the source's order and palette. Only the type is changed.
 *
 *   1  hero (bannersec)         trust pill, H1, chips, ringed portrait, stats, CTA, seats
 *   2  real results             seven before/after cards, 4-up, tap to enlarge
 *   3  testimonials             one-at-a-time slider
 *   4  meet Dr. Rohini Patil    arched portrait, stats, bio, featured book
 *   5  how Nutracy helps        four numbered steps
 *   6  not another diet plan    for you / not for you, CTA
 *   7  strategy call            the ivory "luxury" call card
 *   8  faq                      boxed accordion
 *      sticky bar               seats + CTA, always on
 */
export default function LandingPage() {
  return (
    <main className="nx">
      <Hero />

      <section className="nx-row nx-results">
        <div className="nx-wrap">
          <p className="nx-eyebrow-plain">{RESULTS.eyebrow}</p>
          <h2 className="nx-h2">
            <span className="nx-red">{RESULTS.h2Accent}</span>
            {RESULTS.h2Rest}
          </h2>
          <p className="nx-lede">{RESULTS.sub}</p>
          <ResultsGrid images={[...RESULTS.images]} />
        </div>
      </section>

      <section className="nx-row nx-testimonials">
        <div className="nx-wrap">
          <h2 className="nx-h2 nx-red">{TESTIMONIALS_TITLE}</h2>
          <Testimonials />
        </div>
      </section>

      <ProfileReveal>
        <div className="rp-profile-container">
          <div className="rp-profile-image-wrap">
            <div className="rp-profile-image">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={asset('/rohini/rohini-profile.webp')}
                alt="Dr. Rohini Patil, Clinical Nutritionist and Founder of Nutracy Lifestyle"
                width={1000}
                height={1500}
                loading="lazy"
              />
            </div>
            <div className="rp-image-accent" />
            <div className="rp-image-caption">
              <span className="rp-caption-icon"><SparkleGlyph /></span>
              <div>
                <strong>{PROFILE.captionStrong}</strong>
                <span>{PROFILE.captionSmall}</span>
              </div>
            </div>
          </div>

          <div className="rp-profile-content">
            <span className="rp-eyebrow">{PROFILE.eyebrow}</span>
            <h2>
              {PROFILE.h2a}
              <span>{PROFILE.h2b}</span>
            </h2>
            <p className="rp-profile-title">
              {PROFILE.titleA}
              <span>·</span>
              {PROFILE.titleB}
            </p>
            <div className="rp-profile-stats">
              <div className="rp-stat">
                <strong>
                  {PROFILE.statNum}
                  <span>{PROFILE.statPlus}</span>
                </strong>
                <small>{PROFILE.statLabel}</small>
              </div>
              <div className="rp-stat-divider" />
              <div className="rp-stat rp-author-stat">
                <strong>{PROFILE.authorStrong}</strong>
                <small>{PROFILE.authorSmall}</small>
              </div>
            </div>
            {PROFILE.paras.map((p) => (
              <p key={p.slice(0, 24)} className="rp-profile-description">
                {p}
              </p>
            ))}
            <div className="rp-book-highlight">
              <span className="rp-book-icon"><SparkleGlyph /></span>
              <div>
                <span className="rp-book-label">{PROFILE.bookLabel}</span>
                <h3>{PROFILE.bookTitle}</h3>
                <p>{PROFILE.bookSub}</p>
              </div>
            </div>
          </div>
        </div>
      </ProfileReveal>

      <section className="nx-row nx-helps">
        <div className="nx-wrap">
          <h2 className="nx-h2">
            <span className="nx-red">{HELPS.h2Accent}</span>
            {HELPS.h2Rest}
          </h2>
          <p className="nx-lede">{HELPS.sub}</p>
          <ol className="nx-steps">
            {HELPS.steps.map((s, i) => (
              <li key={s} className="nx-step">
                <div className="badge">{String(i + 1).padStart(2, '0')}</div>
                <p>{s}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="nx-row nx-fit">
        <div className="nx-wrap">
          <h2 className="nx-h2">
            <span className="nx-red">{FIT.h2Accent}</span>
            {FIT.h2Rest}
          </h2>
          <p className="nx-lede">{FIT.sub}</p>
          <div className="nx-fit-grid">
            <div className="nx-fit-col nx-fit-yes">
              <h3>{FIT.yesTitle}</h3>
              <ul className="nx-check">
                {FIT.yes.map((t) => (
                  <li key={t}>
                    <span className="nx-check-ic" aria-hidden>
                      <TickGlyph />
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="nx-fit-col nx-fit-no">
              <h3>{FIT.noTitle}</h3>
              <ul className="nx-check">
                {FIT.no.map((t) => (
                  <li key={t}>
                    <span className="nx-check-ic" aria-hidden>
                      <CrossGlyph />
                    </span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
          <div className="nx-fit-cta">
            <Link className="cta" href={site.checkoutUrl}>
              <span>{FIT.cta}</span>
              <i aria-hidden><ArrowIcon /></i>
            </Link>
            <hr className="nx-sep" />
            <div className="nutracy-meta">
              <span>
                <MetaIcon kind="zoom2" />
                {FIT.meta[0]}
              </span>
              <span>
                <MetaIcon kind="person" />
                {FIT.meta[1]}
              </span>
              <span>
                <MetaIcon kind="cal2" />
                {FIT.meta[2]}
              </span>
            </div>
          </div>
        </div>
      </section>

      <section className="nx-row nx-call-row">
        <div className="nt-luxury-call">
          <div className="nt-luxury-wrap">
            <div className="nt-luxury-top">
              <div className="nt-luxury-brand">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="nt-brand-logo"
                  src={asset('/brand/nutracy-logo.webp')}
                  alt="Nutracy Lifestyle by Dr. Rohini Somnath Patil"
                  width={800}
                  height={566}
                  loading="lazy"
                />
              </div>
              <span className="nt-top-label">{CALL.topLabel}</span>
            </div>

            <div className="nt-luxury-grid">
              <div className="nt-luxury-intro">
                <span className="nt-eyebrow">
                  <i />
                  {CALL.eyebrow}
                </span>
                <h2>
                  {CALL.h2[0]}
                  <br />
                  {CALL.h2[1]}
                  <br />
                  <em>{CALL.h2Em}</em>
                </h2>
                <div className="nt-gold-rule" />
                <p className="nt-luxury-description">{CALL.desc}</p>
                <Link href={site.checkoutUrl} className="nt-luxury-button">
                  <span>{CALL.cta}</span>
                  <span className="nt-button-arrow" aria-hidden><ArrowIcon up /></span>
                </Link>
                <div className="nt-session-note">
                  <span className="nt-note-icon"><ClockGlyph /></span>
                  <span>{CALL.note}</span>
                </div>
              </div>

              <div className="nt-luxury-details" id="nt-strategy-details">
                <div className="nt-details-heading">
                  <span className="nt-section-number">{CALL.sectionNumber}</span>
                  <h3>
                    {CALL.h3}
                    <br />
                    <em>{CALL.h3Em}</em>
                  </h3>
                  <p>{CALL.detailsP}</p>
                </div>
                {CALL.benefits.map((b) => (
                  <div key={b.n} className="nt-luxury-benefit">
                    <div className="nt-benefit-number">{b.n}</div>
                    <div className="nt-benefit-content">
                      <h4>{b.t}</h4>
                      <p>{b.d}</p>
                    </div>
                    <span className="nt-benefit-symbol"><ArrowUpRightGlyph /></span>
                  </div>
                ))}
                <div className="nt-luxury-footer">
                  <span className="nt-footer-star"><AsteriskGlyph /></span>
                  <span>{CALL.footer}</span>
                </div>
              </div>
            </div>

            <div className="nt-luxury-bottom">
              <span>{CALL.bottom[0]}</span>
              <span>{CALL.bottom[1]}</span>
            </div>
          </div>
        </div>
      </section>

      <Faq />

      <div className="nx-sticky">
        <div className="nx-sticky-inner">
          <div className="nx-sticky-text">
            Last <span className="seats-count">{SEATS_LEFT}</span> {STICKY.text}
          </div>
          <Link href={site.checkoutUrl} className="nx-sticky-cta">
            {STICKY.cta}
            <span aria-hidden><ArrowIcon /></span>
          </Link>
        </div>
      </div>

      <SiteFooter />
    </main>
  );
}

function Hero() {
  return (
    <div className="bannersec">
      <div className="top">
        <span>{HERO.top[0]}</span>•<span>{HERO.top[1]}</span>
      </div>
      <section className="bannersection">
        <div className="trust">
          <div>
            <span className="stars">{HERO.stars}</span>
            <span>
              <b>{HERO.rating}</b> {HERO.ratingOn}
            </span>
          </div>
          <div>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M8 21h8M12 17v4M7 4h10v5a5 5 0 0 1-10 0zM7 6H4v1a3 3 0 0 0 3 3M17 6h3v1a3 3 0 0 1-3 3" />
            </svg>
            {HERO.trust[0]}
          </div>
          <div>
            <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M12 6c-2-1.5-5-2-9-2v14c4 0 7 .5 9 2 2-1.5 5-2 9-2V4c-4 0-7 .5-9 2zM12 6v14" />
            </svg>
            {HERO.trust[1]}
          </div>
        </div>

        <div>
          <span className="tag">{HERO.tag}</span>
        </div>

        <h1>
          {HERO.h1.a}
          <mark>{HERO.h1.m1}</mark>
          {HERO.h1.b}
          <mark>{HERO.h1.m2}</mark>
          {HERO.h1.c}
        </h1>

        <p className="sub">
          {HERO.sub.a}
          <b>{HERO.sub.b}</b>
          {HERO.sub.c}
        </p>

        <div className="chips">
          {HERO.chips.map((c, i) => (
            <span key={c}>
              <ChipIcon i={i} />
              {c}
            </span>
          ))}
        </div>

        <div className="hero">
          <div className="ring" />
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            className="photo"
            src={asset('/rohini/rohini-hero.webp')}
            alt="Dr. Rohini Patil"
            width={900}
            height={900}
            fetchPriority="high"
          />
          <div className="stat s1">
            <i>
              <svg viewBox="0 0 24 24" aria-hidden>
                <circle cx="9" cy="8" r="3.5" />
                <path d="M3 20c0-3.5 3-6 6-6s6 2.5 6 6M16 5a3 3 0 0 1 0 6M18 14c2 .8 3 3 3 6" />
              </svg>
            </i>
            <div>
              <strong>{HERO.stats[0].strong}</strong>
              <small>{HERO.stats[0].small}</small>
            </div>
          </div>
          <div className="stat s2">
            <i>
              <svg viewBox="0 0 24 24" aria-hidden>
                <circle cx="12" cy="12" r="9" />
                <path d="M10 8.5l5 3.5-5 3.5z" />
              </svg>
            </i>
            <div>
              <strong>{HERO.stats[1].strong}</strong>
              <small>{HERO.stats[1].small}</small>
            </div>
          </div>
          <div className="stat s3 gold">
            <i>
              <svg viewBox="0 0 24 24" aria-hidden>
                <circle cx="12" cy="9" r="5" />
                <path d="M9 13.5L8 21l4-2 4 2-1-7.5" />
              </svg>
            </i>
            <div>
              <strong>{HERO.stats[2].strong}</strong>
              <small>{HERO.stats[2].small}</small>
            </div>
          </div>
        </div>

        <div className="name">{HERO.name}</div>
        <div className="role">{HERO.role}</div>

        <Link className="cta" href={site.checkoutUrl}>
          <span>{HERO.cta}</span>
          <i aria-hidden><ArrowIcon /></i>
        </Link>

        <div className="nutracy-seats-wrap">
          <p className="nutracy-seats-text">
            Last <span className="seat-chip">{SEATS_LEFT}</span> Seats Left
            <span className="seat-booking-text">Booking Closes Once Full</span>
          </p>
        </div>

        <div className="meta">
          <span>
            <MetaIcon kind="zoom" />
            {HERO.meta[0]}
          </span>
          <span>
            <MetaIcon kind="cal" />
            {HERO.meta[1]}
          </span>
          <span>
            <MetaIcon kind="guide" />
            {HERO.meta[2]}
          </span>
        </div>
      </section>
    </div>
  );
}

function ChipIcon({ i }: { i: number }) {
  const paths = [
    <path key="a" d="M12 3s6 6.5 6 11a6 6 0 0 1-12 0c0-4.5 6-11 6-11z" />,
    <path key="b" d="M4 17a8 8 0 0 1 16 0M12 17l4-5" />,
    <path key="c" d="M4 20l5-5M14 6l4 4M9 11l4 4M12 3l9 9-3 3-9-9zM3 21l1-1" />,
    <g key="d">
      <circle cx="12" cy="12" r="8" />
      <circle cx="12" cy="12" r="3" />
    </g>,
    <g key="e">
      <rect x="7" y="8" width="10" height="8" rx="2" />
      <path d="M7 12H3M17 12h4" />
    </g>,
  ];
  return (
    <svg viewBox="0 0 24 24" aria-hidden>
      {paths[i]}
    </svg>
  );
}

function MetaIcon({ kind }: { kind: 'zoom' | 'cal' | 'guide' | 'zoom2' | 'person' | 'cal2' }) {
  const body = {
    zoom: (
      <>
        <rect x="3" y="6" width="13" height="12" rx="2" />
        <path d="M16 10l5-3v10l-5-3" />
      </>
    ),
    cal: (
      <>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M4 10h16M9 3v4M15 3v4" />
      </>
    ),
    guide: (
      <>
        <circle cx="10" cy="8" r="3.5" />
        <path d="M3 20c0-3.5 3-6 7-6M15 17l2 2 4-4" />
      </>
    ),
    zoom2: (
      <>
        <rect x="2.5" y="6" width="13" height="12" rx="2" />
        <path d="M15.5 10.5 21.5 7v10l-6-3.5" />
      </>
    ),
    person: (
      <>
        <circle cx="12" cy="8" r="4" />
        <path d="M4 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5" />
      </>
    ),
    cal2: (
      <>
        <rect x="3.5" y="5" width="17" height="15" rx="2" />
        <path d="M3.5 10h17M8 3v4M16 3v4" />
      </>
    ),
  }[kind];
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      {body}
    </svg>
  );
}

function TickGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

function CrossGlyph() {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden>
      <path d="M6.5 6.5l11 11M17.5 6.5l-11 11" />
    </svg>
  );
}

/** Drawn CTA arrow: a text glyph sits on the font's baseline and never centres in its circle. */
function ArrowIcon({ up = false }: { up?: boolean }) {
  return (
    <svg className="nx-arrow" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
      {up ? <path d="M7 17 17 7M8 7h9v9" /> : <path d="M5 12h14M13 6l6 6-6 6" />}
    </svg>
  );
}
