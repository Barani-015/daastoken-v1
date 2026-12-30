'use client';

import { useCallback, useEffect, useRef, useState, CSSProperties as C } from 'react';
import gsap from 'gsap';
import Scene from './Scene';
import Pages from './Pages';
import SiteHeader from './SiteHeader';
import { view } from './view';

export const ALL_NAV = [
  'Home',
  'About',
  'Services',
  'Products',
  'Industries',
  'Testimonials',
  'Partnerships',
  'FAQ',
  'Contact',
] as const;

const HOME_NAV = ['Home', 'About', 'Services', 'Products', 'Industries', 'Contact'] as const;

const at = (x: number, y: number, w?: number, h?: number) =>
  ({
    left: `calc(${x}*var(--u))`,
    top: `calc(${y}*var(--u))`,
    width: w && `calc(${w}*var(--u))`,
    height: h && `calc(${h}*var(--u))`,
  }) as C;

const T = (t: string, x: number, y: number, s: number, w: number, c = '') => (
  <span key={t} className={'t rv ' + c} data-w={w} style={{ ...at(x, y), fontSize: `calc(${s}*var(--u))` }}>
    {t}
  </span>
);

const SEC: any[] = [
  ['About', 'ABOUT US', [552, 466, 80, 20], 'About Daastoken', 511, 264, 554, [[543, 263, 'A technology partner building intelligent,'], [560, 249, 'secure and scalable digital solutions for'], [577, 126, 'modern enterprises.']], 'Know More', [557, 597, 112, 28], 925, 548, 437, '#a855f7'],
  ['Services', 'SERVICES', [206, 680, 79, 19], 'Our Services', 721, 178, 207, [[752, 225, 'End-to-end technology services to'], [770, 242, 'build, secure and scale your business.']], 'Explore Services', [208, 790, 141, 28], 34, 744, 652, '#2aa8ff'],
  ['Products', 'PRODUCTS', [552, 862, 91, 20], 'Our Products', 904, 190, 555, [[934, 238, 'Purpose-built digital products that'], [952, 216, 'solve real-world challenges.']], 'Explore Products', [559, 975, 152, 27], 922, 929, 841, '#ff8a2a'],
  ['Industries', 'INDUSTRIES', [195, 1043, 97, 19], 'Industries We Serve', 1083, 264, 195, [[1112, 240, 'Delivering domain-focused solutions'], [1127, 134, 'across key industries.']], 'View Industries', [196, 1146, 141, 27], 32, 1101, 1020, '#22e58b'],
  ['Contact', 'CONTACT', [549, 1210, 85, 19], 'Get in Touch', 1252, 175, 553, [[1282, 170, "Let's turn your ideas into"], [1300, 214, 'impactful, real-world solutions.']], 'Contact Us', [555, 1321, 128, 28], 920, 1274, 1188, '#ff3fb4'],
];

function resolveIndexFromLocation(fallback?: string): number {
  if (typeof window === 'undefined') {
    return fallback ? Math.max(0, ALL_NAV.indexOf(fallback as (typeof ALL_NAV)[number])) : 0;
  }
  const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
  if (path === '/testimonials') return ALL_NAV.indexOf('Testimonials');
  if (path === '/partnerships') return ALL_NAV.indexOf('Partnerships');
  if (path === '/faq') return ALL_NAV.indexOf('FAQ');

  const hash = window.location.hash.toLowerCase();
  const hi = ALL_NAV.findIndex((n) => '#' + n.toLowerCase() === hash);
  if (hi >= 0) return hi;

  if (fallback) {
    const fi = ALL_NAV.indexOf(fallback as (typeof ALL_NAV)[number]);
    if (fi >= 0) return fi;
  }
  return 0;
}

export default function DaastokenApp({ initialView }: { initialView?: string }) {
  const [on, setOn] = useState('Home');
  const [idx, setIdx] = useState(() => resolveIndexFromLocation(initialView));
  const dlg = useRef<HTMLDialogElement>(null);

  const transitionTo = useCallback((i: number, instant = false) => {
    const main = document.querySelector('main');
    const sheets = Array.from(document.querySelectorAll<HTMLElement>('.sheet'));
    if (!main) return;

    const apply = () => {
      main.style.translate = `${-view.pos * 100}vw 0`;
      main.style.visibility = view.pos >= 1 ? 'hidden' : '';
      sheets.forEach((e, k) => {
        const o = k + 1 - view.pos;
        e.style.translate = `${o * 100}vw 0`;
        e.style.visibility = Math.abs(o) < 1 ? 'visible' : 'hidden';
      });
    };

    setIdx(i);
    document.body.style.overflow = i ? 'hidden' : '';
    if (i && sheets[i - 1]) sheets[i - 1].scrollTop = 0;
    view.top = 0;

    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches || instant;
    const dist = Math.abs(i - view.pos);
    gsap.killTweensOf(view);
    if (reduced || dist === 0) {
      view.pos = i;
      apply();
    } else {
      gsap.to(view, {
        pos: i,
        duration: Math.min(1.15, 0.45 + 0.22 * dist),
        ease: 'power2.inOut',
        onUpdate: apply,
        onComplete: apply,
      });
    }
  }, []);

  const go = useCallback(
    (name: string) => {
      const targetIdx = Math.max(0, ALL_NAV.indexOf(name as (typeof ALL_NAV)[number]));
      if (name === 'Home' && view.pos === 0) {
        scrollTo({ top: 0, behavior: 'smooth' });
      }
      const nextUrl =
        name === 'Home'
          ? '/'
          : name === 'Testimonials' || name === 'Partnerships' || name === 'FAQ'
            ? `/${name.toLowerCase()}`
            : `/#${name.toLowerCase()}`;

      if (window.location.pathname + window.location.hash !== nextUrl) {
        window.history.pushState(null, '', nextUrl);
      }
      transitionTo(targetIdx);
    },
    [transitionTo]
  );

  useEffect(() => {
    const startIdx = resolveIndexFromLocation(initialView);
    transitionTo(startIdx, true);

    const onSync = () => {
      transitionTo(resolveIndexFromLocation());
    };
    addEventListener('hashchange', onSync);
    addEventListener('popstate', onSync);
    return () => {
      removeEventListener('hashchange', onSync);
      removeEventListener('popstate', onSync);
    };
  }, [initialView, transitionTo]);

  useEffect(() => {
    const fit = () =>
      document.querySelectorAll<HTMLElement>('[data-w]').forEach((e) => {
        e.style.transform = 'translateY(-50%)';
        const u = Math.min(innerWidth, document.documentElement.clientWidth) / 1024;
        e.style.transformOrigin = 'left';
        e.style.transform = 'translateY(-50%) scaleX(' + (+e.dataset.w! * u) / e.offsetWidth + ')';
      });
    const scroll = () => {
      let c = 'Home';
      HOME_NAV.forEach((n) => {
        const el = document.getElementById(n);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.6) c = n;
      });
      if (scrollY + innerHeight > document.body.scrollHeight - 4) c = 'Contact';
      if (scrollY < 20) c = 'Home';
      setOn(c);
    };
    Promise.all([300, 400, 500, 600].map((w) => document.fonts.load(w + ' 16px Figtree'))).then(fit);
    addEventListener('resize', fit);
    addEventListener('scroll', scroll);
    const io = new IntersectionObserver(
      (es) => es.forEach((e) => gsap.to(e.target, { opacity: e.isIntersecting ? 1 : 0, duration: 0.6 })),
      { rootMargin: '0px 0px -5% 0px' }
    );
    document.querySelectorAll('.rv').forEach((e) => io.observe(e));
    return () => {
      io.disconnect();
      removeEventListener('resize', fit);
      removeEventListener('scroll', scroll);
    };
  }, []);

  return (
    <>
      <SiteHeader active={idx ? ALL_NAV[idx] : on} onNav={go} />
      <main>
        <div id="Home" style={at(0, 0, 1024, 437)} />
        {T('WELCOME TO DAASTOKEN', 63, 102, 8.5, 193, 'b')}
        {T('Engineering Intelligence', 62, 140, 31, 379, 'b')}
        {T('for a Secure, Scalable', 62, 175, 31, 340, 'b')}
        {T('Digital World', 62, 211, 31, 227, 'b grad')}
        {T('Technology services and products that turn', 63, 253, 13, 298)}
        {T('data, cloud, security and AI into real business impact.', 63, 270, 13, 339)}
        <button className="btn fill rv" style={at(62, 299, 181, 33)} onClick={() => go('Services')}>
          Explore Our Solutions →
        </button>
        <button className="btn round rv" aria-label="Watch Overview" style={at(264, 301, 29, 29)} onClick={() => dlg.current?.showModal()}>
          ▶
        </button>
        {T('Watch Overview', 303, 316, 11, 89, 'b')}
        {[70, 120, 168].map((x, i) => (
          <i key={x} className="dash" style={{ ...at(x, 373, 39, 2), opacity: 1 - i * 0.25 }} />
        ))}
        {SEC.map(([id, tag, p, h, hy, hw, x, ls, b, bb, nx, ny, top, c], i) => (
          <div key={id}>
            <div id={id} style={at(0, top, 1024, i === 4 ? 188 : 180)} />
            <span className="btn rv tag" style={{ ...at(p[0], p[1], p[2], p[3]), borderColor: c }}>
              {tag}
            </span>
            {T(h, x, hy, 28, hw, 'b')}
            {ls.map((l: any) => T(l[2], x + 1, l[0], 12, l[1]))}
            <button className="btn rv" style={at(bb[0], bb[1], bb[2], bb[3])} onClick={() => go(id)}>
              {b}&nbsp; →
            </button>
            <span className="t rv num" style={at(nx, ny)}>
              0{i + 1}
            </span>
          </div>
        ))}
        {HOME_NAV.map((n, i) => (
          <button key={n} className="t link" style={at([320, 383, 447, 524, 605, 692][i], 1423)} onClick={() => go(n)}>
            {n}
          </button>
        ))}
        {['LinkedIn', 'GitHub', 'YouTube', 'X'].map((n, i) => (
          <a key={n} aria-label={n} href="#" style={{ position: 'absolute', ...at([824, 863, 903, 943][i], 1406, 29, 29) }} />
        ))}
        {T('© 2026 Daastoken. All rights reserved.', 60, 1476, 9.5, 183)}
        {['Privacy Policy', 'Terms of Use', 'Sitemap'].map((n, i) => (
          <a key={n} href="#" className="t link small" style={at([768, 855, 938][i], 1478)}>
            {n}
          </a>
        ))}
      </main>
      <Pages onNav={go} />
      <Scene />
      <output id="toast" />
      <dialog ref={dlg} onClose={(e) => e.currentTarget.querySelector('video')?.pause()}>
        <form method="dialog">
          <button>Close ✕</button>
        </form>
        <video src="/overview.mp4" controls preload="none" />
      </dialog>
    </>
  );
}
