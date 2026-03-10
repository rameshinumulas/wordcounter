import Link from 'next/link';

export default function Header() {
  return (
    <header style={{ background: 'white', borderBottom: '1px solid #e2eaf5', position: 'sticky', top: 0, zIndex: 100 }}>
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2 no-underline">
          <div
            style={{
              width: 32, height: 32, borderRadius: 8,
              background: 'linear-gradient(135deg, #0c85f5, #0d6de1)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'white', fontWeight: 800, fontSize: '1rem',
            }}
          >
            W
          </div>
          <span style={{ fontWeight: 800, fontSize: '1.1rem', color: '#1a2233', letterSpacing: '-0.02em' }}>
            Word<span style={{ color: '#0c85f5' }}>Counter</span>
          </span>
        </Link>

        {/* Nav */}
        <nav className="flex items-center gap-1">
          {[
            { href: '/', label: 'Counter' },
            { href: '/faq', label: 'FAQ' },
            { href: '/about', label: 'About' },
            { href: '/contact', label: 'Contact' },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              style={{
                padding: '0.4rem 0.85rem',
                borderRadius: 7,
                fontSize: '0.875rem',
                fontWeight: 600,
                color: '#4a5568',
                textDecoration: 'none',
                transition: 'background 0.15s, color 0.15s',
              }}
              className="hover:bg-blue-50 hover:text-blue-600"
            >
              {label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}
