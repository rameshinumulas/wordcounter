'use client';

import { useEffect, useRef } from 'react';

interface AdBannerProps {
  slot: string;
  style?: React.CSSProperties;
  format?: 'auto' | 'rectangle' | 'leaderboard' | 'skyscraper';
  // 🔧 REPLACE with your actual AdSense ad slot IDs from your AdSense dashboard
  adSlotId?: string;
}

// Map of slot names → your AdSense ad-slot IDs
// 🔧 REPLACE these values with real IDs from your Google AdSense account
const AD_SLOT_IDS: Record<string, string> = {
  'top-banner':   '1234567890',
  'sidebar-top':  '0987654321',
  'sidebar-mid':  '1122334455',
  'in-content':   '5566778899',
  'bottom-footer':'9988776655',
};

export default function AdBanner({ slot, style, format = 'auto' }: AdBannerProps) {
  const adRef = useRef<HTMLModElement>(null);
  const isProduction = process.env.NODE_ENV === 'production';

  useEffect(() => {
    if (!isProduction) return;
    try {
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      ((window as any).adsbygoogle = (window as any).adsbygoogle || []).push({});
    } catch {
      // AdSense not loaded yet
    }
  }, [isProduction]);

  // In development: show placeholder
  if (!isProduction) {
    return (
      <div
        className="ad-slot"
        style={{ ...style, minHeight: style?.height || 90 }}
      >
        📢 Ad Slot: {slot}
      </div>
    );
  }

  const adSlotId = AD_SLOT_IDS[slot];
  if (!adSlotId) return null;

  return (
    <ins
      ref={adRef}
      className="adsbygoogle"
      style={{ display: 'block', ...style }}
      data-ad-client="ca-pub-XXXXXXXXXXXXXXXX" // 🔧 REPLACE with your publisher ID
      data-ad-slot={adSlotId}
      data-ad-format={format}
      data-full-width-responsive="true"
    />
  );
}
