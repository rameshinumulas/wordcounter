import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'FAQ – Word Counter Questions Answered',
  description: 'Frequently asked questions about our free online word counter tool. Learn how to count words, characters, reading time, and keyword density.',
  alternates: { canonical: 'https://yourwordcounter.com/faq' },
};

const faqs = [
  { q: 'Is the word counter free to use?', a: 'Yes, completely free with no sign-up or registration required. You can use it as many times as you like.' },
  { q: 'Does the tool store my text?', a: 'No. All processing happens in your browser. Your text never leaves your device and is never stored on any server.' },
  { q: 'How does word counting work?', a: 'Words are counted by splitting text on whitespace and punctuation boundaries. Hyphenated words count as one word.' },
  { q: 'What is keyword density?', a: 'Keyword density is how often a word appears as a percentage of total word count. A density of 1–3% is considered healthy for SEO.' },
  { q: 'How accurate is the reading time estimator?', a: 'It uses an average reading speed of 238 words per minute for silent reading and 130 wpm for speaking aloud. Actual times vary by reader.' },
  { q: 'Can I count words in multiple languages?', a: 'Yes. The word counter works with any text, including most Latin and non-Latin scripts. Results are most accurate for space-separated languages.' },
];

export default function FAQPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Frequently Asked Questions</h1>
      <p className="text-gray-500 mb-8">Everything you need to know about the Word Counter tool.</p>

      {/* JSON-LD for FAQPage rich results */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: faqs.map(f => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }),
        }}
      />

      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <div key={i} className="section-card">
            <h2 className="font-bold text-gray-800 mb-2">{faq.q}</h2>
            <p className="text-gray-600 text-sm">{faq.a}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
