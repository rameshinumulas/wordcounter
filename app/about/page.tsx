import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'About Us – Word Counter',
  description: 'Learn about WordCounter – a free, fast, and private word counting tool built for students, writers, bloggers and professionals.',
  alternates: { canonical: 'https://yourwordcounter.com/about' },
};

export default function AboutPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-4">About WordCounter</h1>
      <div className="section-card prose max-w-none text-gray-600 space-y-4">
        <p>
          <strong>WordCounter</strong> is a free, fast, and privacy-first word counting tool built for writers,
          students, bloggers, and professionals. Our mission is to provide the most useful and accurate text
          analysis tools on the web — without ever compromising your privacy.
        </p>
        <p>
          Unlike many tools that upload your text to servers, <strong>all processing happens entirely in your browser</strong>.
          This means your content stays private, the tool works offline once loaded, and there's zero latency.
        </p>
        <h2 className="text-xl font-bold text-gray-800">What we offer</h2>
        <ul className="list-disc list-inside space-y-1">
          <li>Instant word and character counting</li>
          <li>Sentence, paragraph, and unique word counts</li>
          <li>Reading and speaking time estimators</li>
          <li>Keyword density analysis for SEO</li>
          <li>Lexical density and vocabulary richness metrics</li>
        </ul>
        <h2 className="text-xl font-bold text-gray-800">Who uses WordCounter?</h2>
        <p>
          Students checking essay lengths, SEO writers optimizing keyword density, bloggers estimating
          reading times, novelists tracking chapter word counts, and social media managers fitting
          copy into character limits.
        </p>
      </div>
    </div>
  );
}
