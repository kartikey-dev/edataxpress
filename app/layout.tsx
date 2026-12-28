import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import localFont from 'next/font/local';
import './globals.css';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import { BUSINESS_PROFILE, getSiteUrl } from '@/lib/content';

const dmSans = localFont({
  src: './fonts/dm-sans-latin.woff2',
  weight: '400 700',
  variable: '--font-sans',
  display: 'swap',
});

const playfairDisplay = localFont({
  src: [
    {
      path: './fonts/playfair-display-latin.woff2',
      weight: '500 700',
      style: 'normal',
    },
    {
      path: './fonts/playfair-display-latin-italic.woff2',
      weight: '500 700',
      style: 'italic',
    },
  ],
  variable: '--font-serif',
  display: 'swap',
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover',
  themeColor: '#F6F2EA',
};

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  title: {
    default: `${BUSINESS_PROFILE.name} — Publication, Printing, Digital Studio Setup & Marketing`,
    template: `%s | ${BUSINESS_PROFILE.name}`,
  },
  description:
    'eDataXpress in Delhi offers Publication, Printing Solutions, Digital Studio Setup (including Interactive Flat Panel 65-inch), and Digital Marketing.',
  openGraph: {
    type: 'website',
    siteName: BUSINESS_PROFILE.name,
    locale: 'en_IN',
  },
  icons: {
    icon: '/assets/favicon.png',
    shortcut: '/assets/favicon.png',
    apple: '/assets/favicon.png',
  },
};

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html
      lang="en-IN"
      className={`${dmSans.variable} ${playfairDisplay.variable}`}
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
