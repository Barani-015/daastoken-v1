'use client';

import Link from 'next/link';
import { useState, CSSProperties } from 'react';
import BrandLogo from './BrandLogo';

export const HASH_NAV = ['Home', 'About', 'Services', 'Products', 'Industries'] as const;
export const ROUTE_NAV = [
  { name: 'Testimonials', href: '/testimonials' },
  { name: 'Partnerships', href: '/partnerships' },
  { name: 'FAQ', href: '/faq' },
] as const;
export const TAIL_NAV = ['Contact'] as const;

interface SiteHeaderProps {
  active: string;
  onNav?: (name: string) => void;
}

const at = (x: number, y: number, w?: number, h?: number): CSSProperties => ({
  left: `calc(${x}*var(--u))`,
  top: `calc(${y}*var(--u))`,
  width: w ? `calc(${w}*var(--u))` : undefined,
  height: h ? `calc(${h}*var(--u))` : undefined,
});

export default function SiteHeader({ active, onNav }: SiteHeaderProps) {
  const [menu, setMenu] = useState(false);

  const handleClick = (name: string) => {
    setMenu(false);
    if (onNav) onNav(name);
  };

  return (
    <header className="site-header">
      {onNav ? (
        <button
          type="button"
          aria-label="Daastoken Home"
          onClick={() => handleClick('Home')}
          className="header-logo-btn"
          style={{ ...at(58, 6, 157, 36), position: 'absolute', display: 'flex', alignItems: 'center' }}
        >
          <BrandLogo />
        </button>
      ) : (
        <Link
          href="/"
          aria-label="Daastoken Home"
          className="header-logo-btn"
          style={{ ...at(58, 6, 157, 36), position: 'absolute', display: 'flex', alignItems: 'center' }}
        >
          <BrandLogo />
        </Link>
      )}

      <button
        type="button"
        className="burger"
        onClick={() => setMenu((m) => !m)}
        aria-label="Toggle navigation menu"
        aria-expanded={menu}
      >
        {menu ? '✕' : '☰'}
      </button>

      <nav className={`site-nav ${menu ? 'open' : ''}`} aria-label="Primary">
        {HASH_NAV.map((name) =>
          onNav ? (
            <button
              key={name}
              type="button"
              className={active === name ? 'on' : ''}
              onClick={() => handleClick(name)}
            >
              {name}
            </button>
          ) : (
            <Link
              key={name}
              href={`/#${name.toLowerCase()}`}
              className={active === name ? 'on' : ''}
              onClick={() => setMenu(false)}
            >
              {name}
            </Link>
          )
        )}

        {ROUTE_NAV.map((item) =>
          onNav ? (
            <button
              key={item.name}
              type="button"
              className={active === item.name ? 'on' : ''}
              onClick={() => handleClick(item.name)}
            >
              {item.name}
            </button>
          ) : (
            <Link
              key={item.name}
              href={item.href}
              className={active === item.name ? 'on' : ''}
              onClick={() => setMenu(false)}
            >
              {item.name}
            </Link>
          )
        )}

        {TAIL_NAV.map((name) =>
          onNav ? (
            <button
              key={name}
              type="button"
              className={active === name ? 'on' : ''}
              onClick={() => handleClick(name)}
            >
              {name}
            </button>
          ) : (
            <Link
              key={name}
              href={`/#${name.toLowerCase()}`}
              className={active === name ? 'on' : ''}
              onClick={() => setMenu(false)}
            >
              {name}
            </Link>
          )
        )}
      </nav>

      {onNav ? (
        <button
          type="button"
          className="btn fill header-cta"
          style={{ ...at(862, 11, 108, 26), fontSize: 'calc(10*var(--u))' }}
          onClick={() => handleClick('Contact')}
        >
          Get in Touch ↗
        </button>
      ) : (
        <Link
          href="/#contact"
          className="btn fill header-cta"
          style={{ ...at(862, 11, 108, 26), fontSize: 'calc(10*var(--u))', position: 'absolute' }}
        >
          Get in Touch ↗
        </Link>
      )}
    </header>
  );
}
