'use client';

import { useRef, useState } from 'react';

import { TESTIMONIALS } from './content';

/** The source's slider: one quote at a time, a 180ms fade, no autoplay. */
export function Testimonials() {
  const [i, setI] = useState(0);
  const [out, setOut] = useState(false);
  const t = useRef<number | null>(null);
  const n = TESTIMONIALS.length;

  const show = (next: number) => {
    const target = (next + n) % n;
    setOut(true);
    if (t.current) window.clearTimeout(t.current);
    t.current = window.setTimeout(() => {
      setI(target);
      setOut(false);
    }, 180);
  };

  const s = TESTIMONIALS[i];

  return (
    <section id="nt-slider" aria-roledescription="carousel" aria-label="Client testimonials">
      <div className="nt-inner">
        <div className="nt-mark" aria-hidden>
          &ldquo;
        </div>
        <div className={out ? 'nt-body nt-fade nt-out' : 'nt-body nt-fade'} aria-live="polite">
          <p className="nt-quote">{s.quote}</p>
          <p className="nt-by">
            <strong className="nt-name">{s.name}</strong> <span className="nt-tag">{s.tag}</span>
          </p>
        </div>
        <div className="nt-nav">
          <button className="nt-btn nt-prev" type="button" aria-label="Previous testimonial" onClick={() => show(i - 1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M15 5l-7 7 7 7" />
            </svg>
          </button>
          <span className="nt-count">
            {i + 1} / {n}
          </span>
          <button className="nt-btn nt-next" type="button" aria-label="Next testimonial" onClick={() => show(i + 1)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <path d="M9 5l7 7-7 7" />
            </svg>
          </button>
        </div>
      </div>
    </section>
  );
}
