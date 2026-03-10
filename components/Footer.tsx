import Link from 'next/link';

export default function Footer() {
  const year = new Date().getFullYear();
  return (
    <footer style={{ background: '#111827', color: '#9ca3af', marginTop: '3rem', padding: '2rem 0' }}>
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-6">
          {/* Brand */}
          <div>
            <div style={{ fontWeight: 800, fontSize: '1.1rem', color: 'white', marginBottom: '0.5rem' }}>
              Word<span style={{ color: '#0c85f5' }}>Counter</span>
            </div>
            <p style={{ fontSize: '0.85rem', lineHeight: 1.7 }}>
              A free, fast, and private online word counter. No data stored, no sign-up needed.
            </p>
          </div>

          {/* Links */}
          <div>
            <div style={{ fontWeight: 700, color: 'white', marginBottom: '0.75rem', fontSize: '0.9rem' }}>
              Quick Links
            </div>
            <ul className="space-y-1">
              {[
                { href: '/', label: 'Word Counter' },
                { href: '/faq', label: 'FAQ' },
                { href: '/about', label: 'About Us' },
                { href: '/contact', label: 'Contact' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    style={{ color: '#9ca3af', textDecoration: 'none', fontSize: '0.85rem' }}
                    className="hover:text-blue-400"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Legal */}
          <div>
            <div style={{ fontWeight: 700, color: 'white', marginBottom: '0.75rem', fontSize: '0.9rem' }}>
              Legal
            </div>
            <ul className="space-y-1">
              {[
                { href: '/privacy', label: 'Privacy Policy' },
                { href: '/terms', label: 'Terms of Use' },
              ].map(({ href, label }) => (
                <li key={href}>
                  <Link
                    href={href}
                    style={{ color: '#9ca3af', textDecoration: 'none', fontSize: '0.85rem' }}
                    className="hover:text-blue-400"
                  >
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div style={{ borderTop: '1px solid #374151', paddingTop: '1.25rem', textAlign: 'center', fontSize: '0.8rem' }}>
          © {year} WordCounter. All rights reserved. Built with ❤️ for writers everywhere.
        </div>
      </div>
    </footer>
  );
}
