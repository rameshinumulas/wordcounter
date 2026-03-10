import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Terms of Use – Word Counter',
  description: 'Terms of use for the WordCounter website and tools.',
};

export default function TermsPage() {
  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Terms of Use</h1>
      <p className="text-gray-400 text-sm mb-8">Last updated: January 1, 2025</p>
      <div className="section-card prose max-w-none text-gray-600 space-y-5">
        <p>By using WordCounter, you agree to these terms. Please read them carefully.</p>
        <h2 className="text-xl font-bold text-gray-800">1. Use of the Service</h2>
        <p>WordCounter is provided free of charge for personal and commercial use. You may not use this service for illegal purposes or to process content that violates any laws.</p>
        <h2 className="text-xl font-bold text-gray-800">2. No Warranties</h2>
        <p>The tool is provided "as is" without warranties of any kind. We do not guarantee the accuracy of word counts or any analysis results for legal or contractual purposes.</p>
        <h2 className="text-xl font-bold text-gray-800">3. Limitation of Liability</h2>
        <p>WordCounter shall not be liable for any damages arising from use of this service.</p>
        <h2 className="text-xl font-bold text-gray-800">4. Changes</h2>
        <p>We reserve the right to modify these terms at any time. Continued use of the service constitutes acceptance of updated terms.</p>
        <h2 className="text-xl font-bold text-gray-800">5. Contact</h2>
        <p>Questions? Visit our <a href="/contact" className="text-blue-600 underline">Contact page</a>.</p>
      </div>
    </div>
  );
}
