'use client';

import Link from 'next/link';
import { HASH_NAV, ROUTE_NAV, TAIL_NAV } from './SiteHeader';
import BrandLogo from './BrandLogo';

const SERVICES_SHORT = [
  { label: 'Data', detail: 'Pipelines & Analytics' },
  { label: 'Cloud', detail: 'Multi-Region Platforms' },
  { label: 'Security', detail: 'Zero-Trust & Compliance' },
  { label: 'AI', detail: 'Grounded Automation' },
];

const SOCIALS = [
  {
    name: 'LinkedIn',
    href: 'https://linkedin.com',
    path: 'M16 8a6 6 0 016 6v7h-4v-7a2 2 0 00-4 0v7h-4v-7a6 6 0 016-6zM2 9h4v12H2zM4 6a2 2 0 100-4 2 2 0 000 4z',
  },
  {
    name: 'GitHub',
    href: 'https://github.com',
    path: 'M9 19c-5 1.5-5-2.5-7-3m14 6v-3.87a3.37 3.37 0 00-.94-2.61c3.14-.35 6.44-1.54 6.44-7A5.44 5.44 0 0020 4.77 5.07 5.07 0 0019.91 1S18.73.65 16 2.48a13.38 13.38 0 00-7 0C6.27.65 5.09 1 5.09 1A5.07 5.07 0 005 4.77a5.44 5.44 0 00-1.5 3.78c0 5.42 3.3 6.61 6.44 7A3.37 3.37 0 009 18.13V22',
  },
  {
    name: 'YouTube',
    href: 'https://youtube.com',
    path: 'M22.54 6.42a2.78 2.78 0 00-1.94-2C18.88 4 12 4 12 4s-6.88 0-8.6.46a2.78 2.78 0 00-1.94 2A29 29 0 001 11.75a29 29 0 00.46 5.33A2.78 2.78 0 003.4 19c1.72.46 8.6.46 8.6.46s6.88 0 8.6-.46a2.78 2.78 0 001.94-2 29 29 0 00.46-5.25 29 29 0 00-.46-5.33zM9.75 15.02V8.48l5.75 3.27-5.75 3.27z',
  },
  {
    name: 'X',
    href: 'https://x.com',
    path: 'M4 4l11.73 16h4.27L8.27 4H4zm0 16l6.73-7.73M20 4l-6.73 7.73',
  },
];

interface SiteFooterProps {
  onNav?: (name: string) => void;
}

export default function SiteFooter({ onNav }: SiteFooterProps) {
  return (
    <footer className="site-footer">
      <div className="site-footer-inner">
        <div className="site-footer-grid">
          <div className="site-footer-brand">
            {onNav ? (
              <button type="button" onClick={() => onNav('Home')} className="site-footer-logo" aria-label="Daastoken Home">
                <BrandLogo compact />
              </button>
            ) : (
              <Link href="/" className="site-footer-logo" aria-label="Daastoken Home">
                <BrandLogo compact />
              </Link>
            )}
            <p className="site-footer-desc">
              Engineering intelligence across data, cloud, cybersecurity, and practical enterprise AI.
            </p>
            <div className="site-footer-socials">
              {SOCIALS.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noreferrer"
                  aria-label={s.name}
                  className="social-pill"
                >
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round">
                    <path d={s.path} />
                  </svg>
                </a>
              ))}
            </div>
          </div>

          <div className="site-footer-col">
            <span className="site-footer-heading">Our Services</span>
            <div className="site-footer-services">
              {SERVICES_SHORT.map((svc) =>
                onNav ? (
                  <button key={svc.label} type="button" className="footer-svc-item" onClick={() => onNav('Services')}>
                    <strong>{svc.label}</strong>
                    <span>{svc.detail}</span>
                  </button>
                ) : (
                  <Link key={svc.label} href="/#services" className="footer-svc-item">
                    <strong>{svc.label}</strong>
                    <span>{svc.detail}</span>
                  </Link>
                )
              )}
            </div>
          </div>

          <div className="site-footer-col">
            <span className="site-footer-heading">Navigation</span>
            <nav className="site-footer-nav-grid" aria-label="Footer">
              {HASH_NAV.map((name) =>
                onNav ? (
                  <button key={name} type="button" onClick={() => onNav(name)}>
                    {name}
                  </button>
                ) : (
                  <Link key={name} href={`/#${name.toLowerCase()}`}>
                    {name}
                  </Link>
                )
              )}
              {ROUTE_NAV.map((item) =>
                onNav ? (
                  <button key={item.name} type="button" onClick={() => onNav(item.name)}>
                    {item.name}
                  </button>
                ) : (
                  <Link key={item.name} href={item.href}>
                    {item.name}
                  </Link>
                )
              )}
              {TAIL_NAV.map((name) =>
                onNav ? (
                  <button key={name} type="button" onClick={() => onNav(name)}>
                    {name}
                  </button>
                ) : (
                  <Link key={name} href={`/#${name.toLowerCase()}`}>
                    {name}
                  </Link>
                )
              )}
            </nav>
          </div>

          <div className="site-footer-col">
            <span className="site-footer-heading">Connect</span>
            <p className="site-footer-desc" style={{ marginBottom: 14 }}>
              Ready to modernize your platform or explore a partnership?
            </p>
            <div style={{ display: 'flex', flexDirection: 'column', gap: 10, alignItems: 'flex-start' }}>
              {onNav ? (
                <>
                  <button type="button" className="btn-primary" style={{ padding: '10px 20px', fontSize: 13 }} onClick={() => onNav('Contact')}>
                    Get in Touch ↗
                  </button>
                  <button type="button" className="btn-outline" style={{ padding: '9px 18px', fontSize: 13 }} onClick={() => onNav('Partnerships')}>
                    Become a Partner
                  </button>
                </>
              ) : (
                <>
                  <Link href="/#contact" className="btn-primary" style={{ padding: '10px 20px', fontSize: 13 }}>
                    Get in Touch ↗
                  </Link>
                  <Link href="/partnerships" className="btn-outline" style={{ padding: '9px 18px', fontSize: 13 }}>
                    Become a Partner
                  </Link>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="site-footer-bottom">
          <span>© 2026 Daastoken. All rights reserved.</span>
          <div className="site-footer-legal">
            {onNav ? (
              <>
                <button type="button" onClick={() => onNav('FAQ')}>Privacy Policy</button>
                <button type="button" onClick={() => onNav('FAQ')}>Terms of Use</button>
                <button type="button" onClick={() => onNav('Home')}>Sitemap</button>
              </>
            ) : (
              <>
                <Link href="/faq">Privacy Policy</Link>
                <Link href="/faq">Terms of Use</Link>
                <Link href="/#home">Sitemap</Link>
              </>
            )}
          </div>
        </div>
      </div>
    </footer>
  );
}
