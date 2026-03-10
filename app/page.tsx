import type { Metadata } from 'next';
import WordCounterTool from '@/components/WordCounterTool';
import AdBanner from '@/components/AdBanner';

export const metadata: Metadata = {
  title: 'Free Online Word Counter – Count Words & Characters Instantly',
  description:
    'Use our free online word counter to count words, characters (with/without spaces), sentences, paragraphs, reading time, and keyword density. No sign-up required.',
  alternates: { canonical: 'https://yourwordcounter.com' },
};

export default function HomePage() {
  return (
    <>
      {/* TOP BANNER AD */}
      <div className="bg-white border-b border-gray-100">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <AdBanner slot="top-banner" style={{ width: '100%', height: '90px' }} />
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* Hero */}
        <section className="text-center mb-8 animate-fadein">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 leading-tight mb-3">
            Free Online{' '}
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-500 to-blue-700">
              Word Counter
            </span>
          </h1>
          <p className="text-lg text-gray-500 max-w-xl mx-auto">
            Count words, characters, sentences, paragraphs, reading time and keyword density — instantly as you type.
          </p>
        </section>

        {/* Main Tool + Sidebar */}
        <div className="flex flex-col lg:flex-row gap-6">
          {/* Tool */}
          <div className="flex-1 min-w-0">
            <WordCounterTool />
          </div>

          {/* Sidebar Ads */}
          <aside className="lg:w-72 flex-shrink-0 space-y-4">
            <AdBanner slot="sidebar-top" style={{ width: '100%', height: '250px' }} />
            <AdBanner slot="sidebar-mid" style={{ width: '100%', height: '250px' }} />
          </aside>
        </div>

        {/* In-content Ad */}
        <div className="my-8">
          <AdBanner slot="in-content" style={{ width: '100%', height: '90px' }} />
        </div>

        {/* SEO Content */}
        <section className="section-card mt-8 animate-fadein">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">About Our Word Counter Tool</h2>
          <div className="prose max-w-none text-gray-600 space-y-3">
            <p>
              Our <strong>free online word counter</strong> is a powerful writing tool that counts words,
              characters, sentences, and paragraphs instantly as you type — no sign-up, no downloads required.
              Whether you're a student, blogger, writer, or professional, this tool helps you stay within
              word limits and optimize your content.
            </p>
            <p>
              The tool also provides an accurate <strong>reading time estimator</strong> based on an average
              reading speed of 200–238 words per minute, perfect for blog posts, articles, and presentations.
            </p>
            <h3 className="text-lg font-semibold text-gray-800 mt-4">How to use the Word Counter</h3>
            <ol className="list-decimal list-inside space-y-1 text-gray-600">
              <li>Type or paste your text into the editor above.</li>
              <li>Your word count, character count, and stats update in real time.</li>
              <li>Scroll down to see keyword density and full text analysis.</li>
              <li>Use the Clear button to reset and start fresh.</li>
            </ol>
            <h3 className="text-lg font-semibold text-gray-800 mt-4">Why use a Word Counter?</h3>
            <ul className="list-disc list-inside space-y-1 text-gray-600">
              <li>Stay within word limits for essays, assignments, and submissions.</li>
              <li>Meet character limits for Twitter/X, LinkedIn, and meta descriptions.</li>
              <li>Estimate reading time for blogs, newsletters, and articles.</li>

            </ul>
          </div>
        </section>

        {/* FAQ – great for SEO */}
        <section className="section-card mt-6 animate-fadein">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Frequently Asked Questions</h2>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <details key={i} className="border border-gray-100 rounded-lg overflow-hidden">
                <summary className="px-4 py-3 font-semibold text-gray-800 cursor-pointer hover:bg-blue-50 transition-colors list-none flex justify-between items-center">
                  {faq.q}
                  <span className="text-blue-500 text-lg">+</span>
                </summary>
                <p className="px-4 py-3 text-gray-600 text-sm border-t border-gray-100">{faq.a}</p>
              </details>
            ))}
          </div>
        </section>

        {/* Bottom Ad */}
        <div className="my-8">
          <AdBanner slot="bottom-footer" style={{ width: '100%', height: '90px' }} />
        </div>
      </div>
    </>
  );
}

const faqs = [
  {
    q: 'How does the word counter work?',
    a: 'Our word counter splits your text by spaces and punctuation to count individual words. Characters are counted per keystroke. The tool updates all stats in real time as you type or paste text.',
  },
  {
    q: 'Does it count characters with or without spaces?',
    a: 'Both! The tool shows character count with spaces and without spaces separately, so you can use whichever metric your platform requires.',
  },
  {
    q: 'How is reading time calculated?',
    a: 'Reading time is estimated based on an average adult reading speed of 200–238 words per minute. For example, a 1,000-word article takes about 4–5 minutes to read.',
  },
  {
    q: 'Is my text stored or saved?',
    a: 'No. All processing happens in your browser. We never store, log, or transmit your text to any server. Your content is 100% private.',
  },
  {
    q: 'Can I use this tool for free?',
    a: 'Yes, our word counter is completely free with no sign-up, no account, and no usage limits.',
  },

];
