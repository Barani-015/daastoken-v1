'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';

export type AvatarSceneId =
  | 'about'
  | 'services'
  | 'products'
  | 'industries'
  | 'contact'
  | 'testimonials'
  | 'partnerships'
  | 'faq';

interface AvatarProps {
  id: string;
  x: number;
  y?: number;
  flip?: boolean;
  skin: string;
  hair: string;
  jacket: string;
  accent: string;
  hairStyle?: 'short' | 'bob' | 'wave';
  armAngle?: number;
}

/** Realistic-proportioned, 3D-shaded articulated SVG avatar (no text labels). */
function Avatar({
  id,
  x,
  y = 0,
  flip = false,
  skin,
  hair,
  jacket,
  accent,
  hairStyle = 'short',
  armAngle = -18,
}: AvatarProps) {
  const dir = flip ? -1 : 1;
  return (
    <g
      className="av-char"
      data-av={id}
      transform={`translate(${x}, ${y}) scale(${dir}, 1)`}
    >
      {/* Ground shadow */}
      <ellipse cx="0" cy="188" rx="34" ry="8" fill="#00000066" />

      {/* Legs / Lower stance */}
      <path d="M-16 122 L-18 182 L-6 182 L-2 126 Z" fill="#141834" />
      <path d="M4 126 L8 182 L20 182 L16 122 Z" fill="#10132b" />

      {/* Torso / Tailored Jacket */}
      <g className="av-torso">
        <path
          d="M-24 54 C-26 42 -14 36 0 36 C14 36 26 42 24 54 L20 124 L-20 124 Z"
          fill={jacket}
          stroke="#ffffff22"
          strokeWidth="1"
        />
        {/* Inner shirt & neon lapel accent */}
        <path d="M-8 36 L0 64 L8 36 Z" fill="#e6e9ff" opacity="0.9" />
        <path d="M-10 38 L-2 68 M10 38 L2 68" stroke={accent} strokeWidth="2" strokeLinecap="round" opacity="0.85" />

        {/* Back Arm */}
        <path
          d="M-20 48 C-30 68 -28 88 -16 102"
          fill="none"
          stroke={jacket}
          strokeWidth="12"
          strokeLinecap="round"
        />
        <circle cx="-15" cy="104" r="5.5" fill={skin} />

        {/* Head & Neck */}
        <g className="av-head">
          <rect x="-6" y="24" width="12" height="16" rx="5" fill={skin} />
          {/* Face */}
          <ellipse cx="2" cy="10" rx="16" ry="19" fill={skin} />
          {/* Subtle cheekbone & jaw shading */}
          <path d="M-10 14 C-6 26 10 28 16 16" fill="#00000018" />
          {/* Eye & brow */}
          <ellipse className="av-eye" cx="8" cy="8" rx="2.2" ry="2.6" fill="#12142b" />
          <path d="M4 3 Q9 1 13 4" fill="none" stroke={hair} strokeWidth="1.6" strokeLinecap="round" />

          {/* Hair */}
          {hairStyle === 'short' && (
            <path d="M-15 6 C-16 -12 4 -18 16 -6 C12 -10 0 -8 -6 -2 C-9 2 -11 8 -14 10 Z" fill={hair} />
          )}
          {hairStyle === 'bob' && (
            <path d="M-17 16 C-18 -14 6 -19 17 -6 C12 -8 2 -7 -4 0 C-7 6 -7 16 -10 22 Z" fill={hair} />
          )}
          {hairStyle === 'wave' && (
            <path d="M-16 12 C-18 -15 8 -20 18 -4 C12 -9 -2 -8 -8 2 C-10 10 -12 18 -15 20 Z" fill={hair} />
          )}
        </g>

        {/* Active Reaching / Giving / Receiving Arm */}
        <g className="av-arm" transform={`translate(16, 48) rotate(${armAngle})`}>
          <path
            d="M0 0 L24 14 L48 6"
            fill="none"
            stroke={jacket}
            strokeWidth="12"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
          <circle cx="51" cy="5" r="6" fill={skin} />
        </g>
      </g>
    </g>
  );
}

const ACCENT: Record<AvatarSceneId, string> = {
  about: '#a855f7',
  services: '#22a7ff',
  products: '#ff8a2a',
  industries: '#22e58b',
  contact: '#ff3fb4',
  testimonials: '#c06cff',
  partnerships: '#14bdee',
  faq: '#22e58b',
};

export default function AvatarStage({ scene }: { scene: AvatarSceneId }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const accent = ACCENT[scene];

  useEffect(() => {
    const el = rootRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      // Subtle breathing & blinking for all avatars
      gsap.to('.av-torso', {
        y: -2.5,
        duration: 1.9,
        repeat: -1,
        yoyo: true,
        ease: 'sine.inOut',
        stagger: 0.35,
      });

      gsap.to('.av-eye', {
        scaleY: 0.12,
        transformOrigin: 'center',
        duration: 0.12,
        repeat: -1,
        repeatDelay: 3.4,
        yoyo: true,
      });

      // Give-and-receive prop & arm choreography per page
      if (scene === 'about') {
        gsap.to('[data-av="a1"] .av-arm', { rotation: -28, duration: 1.6, repeat: -1, yoyo: true, ease: 'sine.inOut' });
        gsap.to('[data-av="a2"] .av-arm', { rotation: -12, duration: 1.6, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 0.5 });
        gsap.to('[data-av="a3"] .av-arm', { rotation: -26, duration: 1.6, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 0.9 });
        gsap.to('.prop-core', { y: -12, rotation: 180, transformOrigin: 'center', duration: 3.2, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      } else if (scene === 'services') {
        // Relay pass: Left -> Center -> Right -> Upward launch
        const tl = gsap.timeline({ repeat: -1 });
        tl.fromTo('.prop-relay', { x: 118, y: 122, scale: 0.9, opacity: 1 }, { x: 245, y: 108, duration: 1.2, ease: 'power2.inOut' })
          .to('.prop-relay', { x: 372, y: 116, scale: 1.15, duration: 1.2, ease: 'power2.inOut' })
          .to('.prop-relay', { y: 46, scale: 0.6, opacity: 0, duration: 0.9, ease: 'power2.in' });
        gsap.to('.av-arm', { rotation: -32, duration: 1.1, repeat: -1, yoyo: true, stagger: 0.4, ease: 'sine.inOut' });
      } else if (scene === 'products') {
        const tl = gsap.timeline({ repeat: -1 });
        tl.fromTo('.prop-cartridge', { x: 158, y: 126, opacity: 1 }, { x: 256, y: 128, duration: 1.3, ease: 'power2.inOut' })
          .to('.prop-cartridge', { y: 146, scale: 0.85, opacity: 0.4, duration: 0.7 })
          .to('.prop-wave', { scaleX: 1.35, opacity: 0.95, duration: 0.8, stagger: 0.15, yoyo: true, repeat: 1 }, '-=0.4');
      } else if (scene === 'industries') {
        gsap.to('.prop-orb-1', { x: 145, y: -22, duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut' });
        gsap.to('.prop-orb-2', { x: -140, y: 18, duration: 1.8, repeat: -1, yoyo: true, ease: 'sine.inOut', delay: 0.6 });
        gsap.to('.av-arm', { rotation: -26, duration: 1.5, repeat: -1, yoyo: true, stagger: 0.35 });
      } else if (scene === 'contact') {
        const tl = gsap.timeline({ repeat: -1 });
        tl.fromTo('.prop-signal', { x: 156, y: 126, scale: 0.9, opacity: 1 }, { x: 265, y: 74, scale: 1.15, duration: 0.9, ease: 'power1.out' })
          .to('.prop-signal', { x: 374, y: 124, scale: 0.95, duration: 0.9, ease: 'power1.in' })
          .fromTo('.prop-reply', { x: 374, y: 124, scale: 0.8, opacity: 1 }, { x: 156, y: 126, duration: 1.3, ease: 'power2.inOut' });
      } else if (scene === 'testimonials') {
        const tl = gsap.timeline({ repeat: -1 });
        tl.fromTo('.prop-star', { x: 155, y: 128, scale: 0.9 }, { x: 278, y: 108, scale: 1.25, duration: 1.4, ease: 'power2.inOut' })
          .to('.prop-star', { y: 82, rotation: 180, transformOrigin: 'center', duration: 1.1, ease: 'sine.inOut' })
          .to('.prop-star', { x: 155, y: 128, scale: 0.9, duration: 1.1, ease: 'power2.inOut' });
      } else if (scene === 'partnerships') {
        gsap.to('.prop-ring-l', { x: 74, duration: 1.7, repeat: -1, yoyo: true, ease: 'sine.inOut' });
        gsap.to('.prop-ring-r', { x: -74, duration: 1.7, repeat: -1, yoyo: true, ease: 'sine.inOut' });
        gsap.to('.av-arm', { rotation: -28, duration: 1.7, repeat: -1, yoyo: true, ease: 'sine.inOut' });
      } else if (scene === 'faq') {
        const tl = gsap.timeline({ repeat: -1 });
        tl.fromTo('.prop-answer', { x: 365, y: 122, scale: 0.9, opacity: 1 }, { x: 152, y: 118, scale: 1.15, duration: 1.5, ease: 'power2.inOut' })
          .to('.prop-answer', { scale: 0.8, opacity: 0.2, duration: 0.6 })
          .to('.prop-question-orb', { scale: 1.25, duration: 0.6, yoyo: true, repeat: 1 }, '-=0.5');
      }
    }, el);

    return () => ctx.revert();
  }, [scene]);

  return (
    <div
      ref={rootRef}
      className="avatar-stage"
      aria-hidden="true"
      style={{ '--av-accent': accent } as React.CSSProperties}
    >
      <svg viewBox="0 0 520 280" className="avatar-svg">
        <defs>
          <radialGradient id={`glow-${scene}`} cx="50%" cy="55%" r="55%">
            <stop offset="0%" stopColor={accent} stopOpacity="0.28" />
            <stop offset="100%" stopColor={accent} stopOpacity="0" />
          </radialGradient>
          <linearGradient id="floor-grad" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff00" />
            <stop offset="50%" stopColor={accent} stopOpacity="0.35" />
            <stop offset="100%" stopColor="#ffffff00" />
          </linearGradient>
        </defs>

        {/* Studio ambient glow & reflective floor */}
        <ellipse cx="260" cy="150" rx="230" ry="110" fill={`url(#glow-${scene})`} />
        <ellipse cx="260" cy="242" rx="220" ry="18" fill="#090b22" stroke="url(#floor-grad)" strokeWidth="1.5" />

        {/* Scene-specific studio props & action paths */}
        {scene === 'about' && (
          <>
            <polygon points="210,185 310,185 330,212 190,212" fill="#14183a" stroke="#a855f766" strokeWidth="1.5" />
            <g className="prop-core">
              <polygon points="260,118 282,138 260,158 238,138" fill="#a855f7cc" stroke="#fff" strokeWidth="1.4" />
            </g>
            <Avatar id="a1" x={115} y={54} skin="#f1c29b" hair="#1e1b38" jacket="#252954" accent="#a855f7" hairStyle="bob" />
            <Avatar id="a2" x={260} y={50} skin="#d99a70" hair="#111326" jacket="#2f2459" accent="#10d5f0" hairStyle="short" armAngle={-8} />
            <Avatar id="a3" x={405} y={54} flip skin="#f5cfb0" hair="#36244f" jacket="#1f2c52" accent="#a855f7" hairStyle="wave" />
          </>
        )}

        {scene === 'services' && (
          <>
            <path d="M120 118 Q260 66 390 118" fill="none" stroke="#22a7ff44" strokeWidth="2" strokeDasharray="5 5" />
            <Avatar id="s1" x={95} y={56} skin="#f1c29b" hair="#1c223e" jacket="#1e2d57" accent="#22a7ff" hairStyle="short" />
            <Avatar id="s2" x={255} y={54} skin="#c88660" hair="#121426" jacket="#272b5c" accent="#38bdf8" hairStyle="bob" armAngle={-12} />
            <Avatar id="s3" x={415} y={56} flip skin="#f4cbad" hair="#291d42" jacket="#1d3258" accent="#c084fc" hairStyle="wave" />
            <g className="prop-relay">
              <polygon points="0,-14 14,0 0,14 -14,0" fill="#22a7ff" stroke="#fff" strokeWidth="1.5" />
            </g>
          </>
        )}

        {scene === 'products' && (
          <>
            <rect x="235" y="138" width="76" height="86" rx="10" fill="#121634" stroke="#ff8a2a88" strokeWidth="1.6" />
            <line className="prop-wave" x1="250" y1="158" x2="296" y2="158" stroke="#ff8a2a" strokeWidth="3" strokeLinecap="round" />
            <line className="prop-wave" x1="250" y1="170" x2="286" y2="170" stroke="#10d5f0" strokeWidth="3" strokeLinecap="round" />
            <Avatar id="p1" x={125} y={56} skin="#e8b48e" hair="#1a1c36" jacket="#2c244c" accent="#ff8a2a" hairStyle="short" />
            <Avatar id="p2" x={375} y={56} flip skin="#f2c9aa" hair="#2d1e3b" jacket="#1d284f" accent="#ff8a2a" hairStyle="bob" />
            <rect className="prop-cartridge" x="-11" y="-8" width="22" height="16" rx="4" fill="#ff8a2a" stroke="#fff" strokeWidth="1.3" />
          </>
        )}

        {scene === 'industries' && (
          <>
            <path d="M120 140 C190 95 330 95 400 140" fill="none" stroke="#22e58b44" strokeWidth="2" />
            <Avatar id="i1" x={105} y={56} skin="#f1c29b" hair="#172038" jacket="#19334d" accent="#22e58b" hairStyle="bob" />
            <Avatar id="i2" x={260} y={52} skin="#cf8d68" hair="#101524" jacket="#1f344d" accent="#10d5f0" hairStyle="short" armAngle={-10} />
            <Avatar id="i3" x={415} y={56} flip skin="#f3cbb0" hair="#28213e" jacket="#21314a" accent="#22e58b" hairStyle="wave" />
            <circle className="prop-orb-1" cx="165" cy="128" r="9" fill="#22e58b" stroke="#fff" strokeWidth="1.5" />
            <circle className="prop-orb-2" cx="355" cy="122" r="9" fill="#10d5f0" stroke="#fff" strokeWidth="1.5" />
          </>
        )}

        {scene === 'contact' && (
          <>
            <path d="M156 126 Q265 62 374 124" fill="none" stroke="#ff3fb455" strokeWidth="2" strokeDasharray="4 4" />
            <Avatar id="c1" x={112} y={56} skin="#f1c29b" hair="#1e1938" jacket="#2f1e4f" accent="#ff3fb4" hairStyle="wave" />
            <Avatar id="c2" x={408} y={56} flip skin="#d89972" hair="#15172c" jacket="#222a54" accent="#10d5f0" hairStyle="short" />
            <rect className="prop-signal" x="-12" y="-8" width="24" height="16" rx="4" fill="#ff3fb4" stroke="#fff" strokeWidth="1.4" />
            <circle className="prop-reply" cx="0" cy="0" r="8" fill="#10d5f0" stroke="#fff" strokeWidth="1.4" />
          </>
        )}

        {scene === 'testimonials' && (
          <>
            <Avatar id="t1" x={120} y={56} skin="#f1c29b" hair="#2c1d42" jacket="#292454" accent="#c06cff" hairStyle="bob" />
            <Avatar id="t2" x={310} y={54} flip skin="#cf8d68" hair="#131629" jacket="#1f2c56" accent="#10d5f0" hairStyle="short" />
            <Avatar id="t3" x={410} y={56} flip skin="#f5cfb0" hair="#231c3d" jacket="#262452" accent="#c06cff" hairStyle="wave" />
            <g className="prop-star">
              <polygon
                points="0,-16 4.5,-5 16,-5 7,2 10,14 0,7 -10,14 -7,2 -16,-5 -4.5,-5"
                fill="#ffbe3b"
                stroke="#fff"
                strokeWidth="1.3"
              />
            </g>
          </>
        )}

        {scene === 'partnerships' && (
          <>
            <Avatar id="pa1" x={115} y={56} skin="#f1c29b" hair="#18203a" jacket="#1c2f59" accent="#14bdee" hairStyle="short" />
            <Avatar id="pa2" x={260} y={52} skin="#cf8d68" hair="#121426" jacket="#232856" accent="#a855f7" hairStyle="bob" armAngle={-10} />
            <Avatar id="pa3" x={405} y={56} flip skin="#f3cbb0" hair="#222a40" jacket="#1b3452" accent="#22e58b" hairStyle="wave" />
            <circle className="prop-ring-l" cx="176" cy="126" r="14" fill="none" stroke="#14bdee" strokeWidth="4" />
            <circle className="prop-ring-r" cx="344" cy="126" r="14" fill="none" stroke="#22e58b" strokeWidth="4" />
          </>
        )}

        {scene === 'faq' && (
          <>
            <Avatar id="f1" x={115} y={56} skin="#f1c29b" hair="#241c40" jacket="#222652" accent="#8b7cff" hairStyle="wave" />
            <Avatar id="f2" x={320} y={54} flip skin="#cf8d68" hair="#12162b" jacket="#1a324e" accent="#22e58b" hairStyle="short" />
            <Avatar id="f3" x={415} y={56} flip skin="#f5cfb0" hair="#1d243b" jacket="#1e2d54" accent="#22e58b" hairStyle="bob" />
            <circle className="prop-question-orb" cx="164" cy="112" r="11" fill="#8b7cff88" stroke="#fff" strokeWidth="1.5" />
            <polygon className="prop-answer" points="0,-13 11,0 0,13 -11,0" fill="#22e58b" stroke="#fff" strokeWidth="1.4" />
          </>
        )}
      </svg>
    </div>
  );
}
