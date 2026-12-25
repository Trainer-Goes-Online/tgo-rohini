'use client';

import { useState } from 'react';

import { asset } from '@/app/_landing/asset-version';

/** The three videos, and their order, from the live source's thank-you page. */
const VIDEOS = [
  { id: 'mudzOU5egQA', title: 'Best Ways To Reverse Diabetes Permanently | Doctor Explains' },
  { id: 'IsT0Az-dtSA', title: 'Eat This Superfood To Reverse Diabetes Permanently | Doctor Explains' },
  { id: 'y85sufacp4M', title: 'Forget 10,000 Steps: This 12-Minute Exercise Is Better For Insulin Resistance' },
];

/** Thumbnails until tapped: YouTube's player loads only on play, one at a time. */
export function VideoGrid() {
  const [playing, setPlaying] = useState<string | null>(null);

  return (
    <ul className="ty-videos">
      {VIDEOS.map((v) => (
        <li key={v.id}>
          <div className="ty-video-box">
            {playing === v.id ? (
              <iframe
                src={`https://www.youtube-nocookie.com/embed/${v.id}?autoplay=1&rel=0&playsinline=1`}
                title={v.title}
                allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
              />
            ) : (
              <button type="button" aria-label={`Play video: ${v.title}`} onClick={() => setPlaying(v.id)}>
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={asset(`/videos/${v.id}.webp`)} alt="" width={800} height={450} />
                <span className="ty-video-play" aria-hidden>
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M7 4.5v15l12-7.5z" />
                  </svg>
                </span>
              </button>
            )}
          </div>
          <p>{v.title}</p>
        </li>
      ))}
    </ul>
  );
}
