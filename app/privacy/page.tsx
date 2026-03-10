import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy – Word Counter',
  description: 'Privacy policy for WordCounter. We do not collect, store, or share your text or personal data.',
  alternates: { canonical: 'https://yourwordcounter.com/privacy' },
};

export default function PrivacyPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Privacy Policy</h1>
      <p className="text-gray-400 text-sm mb-8">Last updated: January 1, 2025</p>
      <div className="section-card prose max-w-none text-gray-600 space-y-5">
        <p>
          At <strong>WordCounter</strong> ("we", "our", "us"), your privacy is our top priority.
          This Privacy Policy explains how we handle your information.
        </p>
        <h2 className="text-xl font-bold text-gray-800">1. Text You Enter</h2>
        <p>
          All text you enter into the word counter is processed entirely within your browser.
          We <strong>never transmit, store, or log your text</strong> to any server.
          Your content stays on your device at all times.
        </p>
        <h2 className="text-xl font-bold text-gray-800">2. Cookies & Analytics</h2>
        <p>
          We may use anonymous analytics (such as Google Analytics) to understand general usage patterns
          like page views, session duration, and geographic region. This data does not include your text
          or any personally identifiable information.
        </p>
        <h2 className="text-xl font-bold text-gray-800">3. Advertising</h2>
        <p>
          We use Google AdSense to display advertisements. Google may use cookies to serve ads based on
          your prior visits to our site or other sites. You can opt out of personalized advertising by
          visiting <a href="https://www.google.com/settings/ads" className="text-blue-600 underline" target="_blank" rel="noopener noreferrer">Google Ad Settings</a>.
        </p>
        <p>
          We comply with the Google AdSense program policies and do not display ads on pages with
          sensitive content.
        </p>
        <h2 className="text-xl font-bold text-gray-800">4. Third-Party Links</h2>
        <p>
          Our website may contain links to third-party websites. We are not responsible for their
          privacy practices and encourage you to review their policies.
        </p>
        <h2 className="text-xl font-bold text-gray-800">5. Changes to This Policy</h2>
        <p>
          We may update this Privacy Policy from time to time. Changes will be reflected with an
          updated date at the top of this page.
        </p>
        <h2 className="text-xl font-bold text-gray-800">6. Contact Us</h2>
        <p>
          If you have questions about this Privacy Policy, please contact us via our{' '}
          <a href="/contact" className="text-blue-600 underline">Contact page</a>.
        </p>
      </div>
    </div>
  );
}
