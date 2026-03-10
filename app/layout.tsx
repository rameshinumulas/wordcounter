import type { Metadata } from 'next';
import './globals.css';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import GoogleAdsense from '@/components/GoogleAdsense';

export const metadata: Metadata = {
  metadataBase: new URL('https://yourwordcounter.com'), // 🔧 REPLACE with your domain
  title: {
    default: 'Word Counter – Free Online Word Count Tool',
    template: '%s | Word Counter',
  },
  description:
    'Free online word counter tool. Count words, characters, sentences, paragraphs, reading time and keyword density instantly as you type.',
  keywords: [
    'word counter',
    'character counter',
    'word count',
    'online word counter',
    'free word counter',
    'character count',
    'reading time calculator',
    'keyword density checker',
    'sentence counter',
    'word count tool',
  ],
  authors: [{ name: 'WordCounter' }],
  creator: 'WordCounter',
  publisher: 'WordCounter',
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true, 'max-image-preview': 'large' },
  },
  openGraph: {
    type: 'website',
    locale: 'en_US',
    url: 'https://yourwordcounter.com',
    siteName: 'Word Counter',
    title: 'Word Counter – Free Online Word Count Tool',
    description: 'Count words, characters, sentences, and more instantly.',
    images: [{ url: '/og-image.png', width: 1200, height: 630, alt: 'Word Counter Tool' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Word Counter – Free Online Word Count Tool',
    description: 'Count words, characters, sentences, and more instantly.',
    images: ['/og-image.png'],
  },
  alternates: {
    canonical: 'https://yourwordcounter.com',
  },
  verification: {
    google: 'YOUR_GOOGLE_SEARCH_CONSOLE_TOKEN', // 🔧 REPLACE with your Google Search Console verification token
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        {/* Google AdSense – 🔧 REPLACE ca-pub-XXXXXXXXXXXXXXXX with your publisher ID */}
        <GoogleAdsense publisherId="ca-pub-XXXXXXXXXXXXXXXX" />

        {/* Structured Data (JSON-LD) for Google Rich Results */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebApplication',
              name: 'Word Counter',
              url: 'https://yourwordcounter.com',
              description: 'Free online word counter tool',
              applicationCategory: 'UtilityApplication',
              operatingSystem: 'Any',
              offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
            }),
          }}
        />
      </head>
      <body>
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
