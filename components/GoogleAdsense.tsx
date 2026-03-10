'use client';

import Script from 'next/script';

interface GoogleAdsenseProps {
  publisherId: string;
}

export default function GoogleAdsense({ publisherId }: GoogleAdsenseProps) {
  // Only load in production
  if (process.env.NODE_ENV !== 'production') return null;

  return (
    <Script
      async
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${publisherId}`}
      crossOrigin="anonymous"
      strategy="afterInteractive"
    />
  );
}
