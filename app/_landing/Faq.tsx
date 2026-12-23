'use client';

import { useState } from 'react';

import { FAQ } from './content';

/** The source's boxed accordion: one panel open at a time, all closed on load. */
export function Faq() {
  const [open, setOpen] = useState<number | null>(null);

  return (
    <section className="nx-row nx-faq">
      <div className="nx-wrap">
        <h2 className="nx-h2">
          <span className="nx-red">{FAQ.h2Accent}</span>
          {FAQ.h2Rest}
        </h2>
        <div className="nx-acc">
          {FAQ.items.map((it, i) => {
            const on = open === i;
            const id = `faq-${i}`;
            return (
              <div key={it.q} className={on ? 'nx-acc-panel on' : 'nx-acc-panel'}>
                <h3 className="nx-acc-title">
                  <button
                    type="button"
                    aria-expanded={on}
                    aria-controls={id}
                    onClick={() => setOpen(on ? null : i)}
                  >
                    <span className="nx-acc-icon" aria-hidden>
                      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round">
                        <path d="M6 12h12" />
                        {!on && <path d="M12 6v12" />}
                      </svg>
                    </span>
                    <span className="nx-acc-heading">{it.q}</span>
                  </button>
                </h3>
                <div id={id} className="nx-acc-body" hidden={!on}>
                  <p>{it.a}</p>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
