'use client';

import { useEffect, useState } from 'react';

import { asset } from './asset-version';
import { CloseGlyph } from '@/components/shared/icons';

/** Seven result cards, 4-up, each opening full size in a lightbox. */
export function ResultsGrid({ images }: { images: string[] }) {
  const [open, setOpen] = useState<number | null>(null);

  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(null);
      if (e.key === 'ArrowRight') setOpen((o) => (o === null ? o : (o + 1) % images.length));
      if (e.key === 'ArrowLeft') setOpen((o) => (o === null ? o : (o - 1 + images.length) % images.length));
    };
    window.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      window.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [open, images.length]);

  return (
    <>
      <div className="nx-results-grid">
        {images.map((src, i) => (
          <div key={src} className="nx-result-card">
            <a
              href={asset(src)}
              className="nx-lightbox"
              onClick={(e) => {
                e.preventDefault();
                setOpen(i);
              }}
              aria-label={`Open result ${i + 1} of ${images.length}`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={asset(src)} alt="" width={1080} height={1080} loading={i < 4 ? 'eager' : 'lazy'} />
            </a>
          </div>
        ))}
      </div>

      {open !== null && (
        <div className="nx-lb" role="dialog" aria-modal="true" aria-label="Result" onClick={() => setOpen(null)}>
          <button type="button" className="nx-lb-close" aria-label="Close" onClick={() => setOpen(null)}>
            <CloseGlyph />
          </button>
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={asset(images[open])}
            alt=""
            width={1080}
            height={1080}
            onClick={(e) => e.stopPropagation()}
          />
          <button
            type="button"
            className="nx-lb-nav prev"
            aria-label="Previous"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open - 1 + images.length) % images.length);
            }}
          >
            ‹
          </button>
          <button
            type="button"
            className="nx-lb-nav next"
            aria-label="Next"
            onClick={(e) => {
              e.stopPropagation();
              setOpen((open + 1) % images.length);
            }}
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
