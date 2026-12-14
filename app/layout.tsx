import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { RevealEffects } from '@/components/reveal-effects';
import {
  DM_Mono,
  DM_Sans,
  Playfair_Display,
  Space_Grotesk,
} from 'next/font/google';

const dmMono = DM_Mono({
  subsets: ['latin'],
  weight: ['400', '500'],
  variable: '--font-mono',
  display: 'swap',
});
const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
});
const spaceGrotesk = Space_Grotesk({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
});
const playfair = Playfair_Display({
  subsets: ['latin'],
  style: ['normal', 'italic'],
  variable: '--font-serif',
  display: 'swap',
});

export const metadata: Metadata = {
  alternates: {
    canonical: '/',
  },
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? 'https://kamohelo-makhalemele.vercel.app'
  ),
  title: 'Kamohelo Makhalemele | Marketing, Brand & Commercial Thinking',
  description:
    'Meet Kamohelo Makhalemele: a marketing-oriented commercial professional connecting customer understanding, product value, brand positioning and business opportunity.',
  openGraph: {
    title: 'Kamohelo Makhalemele | Marketing, Brand & Commercial Thinking',
    description:
      'Understand the market. Position the product. Connect with people. Create commercial value.',
    type: 'website',
    locale: 'en_ZA',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'Kamohelo Makhalemele - Marketing, Brand and Commercial Thinking',
      },
    ],
  },
  twitter: {
    card: 'summary',
    images: ['/og-image.png'],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ??
    'https://kamohelo-makhalemele.vercel.app';

  const personSchema = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: 'Kamohelo Makhalemele',
    jobTitle: 'Marketing and Commercial Professional',
    url: siteUrl,
    email: 'mailto:kmakhalemele174@gmail.com',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Johannesburg',
      addressCountry: 'ZA',
    },
    sameAs: ['https://www.linkedin.com/in/kamohelo-m-1b52651b5/'],
  };

  return (
    <html lang="en">
      <body
        className={`${dmMono.variable} ${dmSans.variable} ${spaceGrotesk.variable} ${playfair.variable}`}
      >
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personSchema) }}
        />
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
        <RevealEffects />
      </body>
    </html>
  );
}
