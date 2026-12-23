'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

/**
 * The profile section's staggered entrance. Fails open: the hidden start state
 * only applies under `.rp-armed`, which JS adds, so without JS nothing is hidden.
 */
export function ProfileReveal({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLElement | null>(null);
  const [armed, setArmed] = useState(false);
  const [seen, setSeen] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === 'undefined') return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setArmed(true);
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold: 0.15 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const cls = ['rp-profile-section', armed ? 'rp-armed' : '', seen || !armed ? 'rp-visible' : '']
    .filter(Boolean)
    .join(' ');

  return (
    <section ref={ref} className={cls}>
      {children}
    </section>
  );
}
