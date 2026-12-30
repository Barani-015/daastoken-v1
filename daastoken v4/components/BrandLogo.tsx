'use client';

interface BrandLogoProps {
  compact?: boolean;
}

export default function BrandLogo({ compact = false }: BrandLogoProps) {
  return (
    <span className={`brand-logo ${compact ? 'compact' : ''}`}>
      <svg
        viewBox="0 0 36 36"
        className="brand-mark"
        fill="none"
        aria-hidden="true"
      >
        <defs>
          <linearGradient id="daas-grad" x1="2" y1="4" x2="34" y2="32" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#ff3fb4" />
            <stop offset="50%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#14d5f0" />
          </linearGradient>
          <filter id="daas-glow" x="-30%" y="-30%" width="160%" height="160%">
            <feGaussianBlur stdDeviation="2.2" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <path
          d="M8 7.5H18.5C25.4 7.5 30 12.1 30 18C30 23.9 25.4 28.5 18.5 28.5H7.5L13.2 15.5"
          stroke="url(#daas-grad)"
          strokeWidth="5.2"
          strokeLinecap="round"
          strokeLinejoin="round"
          filter="url(#daas-glow)"
        />
        <path
          d="M8 7.5H18.5C25.4 7.5 30 12.1 30 18C30 23.9 25.4 28.5 18.5 28.5H7.5L13.2 15.5"
          stroke="#ffffff"
          strokeOpacity="0.32"
          strokeWidth="1.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="brand-wordmark">
        Daastoken<sup>®</sup>
      </span>
    </span>
  );
}
