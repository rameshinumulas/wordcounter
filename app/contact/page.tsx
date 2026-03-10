import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Contact – Word Counter',
  description: 'Get in touch with the WordCounter team. We welcome feedback, bug reports, and partnership enquiries.',
  alternates: { canonical: 'https://yourwordcounter.com/contact' },
};

export default function ContactPage() {
  return (
    <div className="max-w-xl mx-auto px-4 py-12">
      <h1 className="text-4xl font-extrabold text-gray-900 mb-2">Contact Us</h1>
      <p className="text-gray-500 mb-8">Have feedback, found a bug, or want to collaborate? We'd love to hear from you.</p>

      <div className="section-card">
        {/* NOTE: This is a static HTML form. For a real contact form you need a form backend
            like Formspree (https://formspree.io), Netlify Forms, or your own API route. */}
        <form action="https://formspree.io/f/YOUR_FORM_ID" method="POST" className="space-y-4">
          {/* 🔧 REPLACE YOUR_FORM_ID with your Formspree form ID */}
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="name">Your Name</label>
            <input
              id="name"
              name="name"
              type="text"
              required
              placeholder="Jane Smith"
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="email">Email Address</label>
            <input
              id="email"
              name="email"
              type="email"
              required
              placeholder="jane@example.com"
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 text-sm"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1" htmlFor="message">Message</label>
            <textarea
              id="message"
              name="message"
              required
              rows={5}
              placeholder="Your message..."
              className="w-full border border-gray-200 rounded-lg px-4 py-2.5 text-gray-800 focus:outline-none focus:border-blue-400 focus:ring-2 focus:ring-blue-100 text-sm resize-vertical"
            />
          </div>
          <button type="submit" className="btn-primary w-full py-3">Send Message</button>
        </form>
      </div>
    </div>
  );
}
