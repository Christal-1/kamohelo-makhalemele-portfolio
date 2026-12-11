import type { Metadata } from 'next';
import './globals.css';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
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
        url: '/icon-512.png',
        width: 512,
        height: 512,
        alt: 'Kamohelo Makhalemele',
      },
    ],
  },
  twitter: {
    card: 'summary',
    images: ['/icon-512.png'],
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body
        className={`${dmMono.variable} ${dmSans.variable} ${spaceGrotesk.variable} ${playfair.variable}`}
      >
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <Header />
        {children}
        <Footer />
      </body>
    </html>
  );
}
