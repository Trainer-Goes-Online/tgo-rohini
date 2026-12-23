import type { Metadata } from 'next';
import localFont from 'next/font/local';

import './globals.css';
import './footer.css';

import Analytics from '@/components/shared/Analytics';
import FunnelTracker from '@/components/shared/FunnelTracker';
import MetaPixel from '@/components/shared/MetaPixel';

/* Self-hosted so the build never fetches Google Fonts. Plus Jakarta Sans
   (variable 200-800) sets every heading and body line. Jakarta's latin file lacks ₹ (U+20B9), so latin-ext sits second in
   every stack and supplies it. Variables go on <html>: :root reads them. */
const jakarta = localFont({
  src: [
    { path: './fonts/plus-jakarta-sans-latin.woff2', weight: '200 800', style: 'normal' },
    { path: './fonts/plus-jakarta-sans-latin-italic.woff2', weight: '200 800', style: 'italic' },
  ],
  variable: '--font-jakarta',
  display: 'swap',
});

const jakartaExt = localFont({
  src: './fonts/plus-jakarta-sans-latin-ext.woff2',
  weight: '200 800',
  variable: '--font-jakarta-ext',
  display: 'swap',
  preload: false,
  adjustFontFallback: false,
});

export const metadata: Metadata = {
  title: 'Nutracy Lifestyle By Dr Rohini Patil',
  description:
    'Book Your Diabetes Strategy Call with the Nutracy team. 30-min Zoom, pick your own slot, get personalised guidance.',
  /* Pre-launch: the client facts and legal pages are not signed off. */
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`${jakarta.variable} ${jakartaExt.variable}`}>
      <body>
        {children}
        {/* Each renders nothing without its env id. MetaPixel captures
            attribution ABOVE its own pixel guard, on every page. */}
        <MetaPixel />
        <Analytics />
        <FunnelTracker />
      </body>
    </html>
  );
}
