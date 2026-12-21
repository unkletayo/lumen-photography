import React from 'react';

export const BrandLogo: React.FC<{ className?: string }> = ({ className = '' }) => (
  <div className={`brand-logo ${className}`} aria-label="LUMEN">
    <svg
      width="34"
      height="34"
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
    >
      <circle cx="18" cy="18" r="14" fill="#FFC634" />
      <path
        d="M18 8.5L20.6 15.4L27.5 18L20.6 20.6L18 27.5L15.4 20.6L8.5 18L15.4 15.4L18 8.5Z"
        fill="#000000"
      />
    </svg>
    <span className="brand-wordmark">LUMEN</span>
  </div>
);

export const PartnerBadge: React.FC = () => (
  <svg
    width="76"
    height="40"
    viewBox="0 0 76 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-label="Solis Foundation Partnership"
  >
    <rect
      x="0.75"
      y="0.75"
      width="74.5"
      height="38.5"
      rx="3"
      stroke="rgba(255,255,255,0.4)"
      strokeWidth="1.5"
    />
    <circle cx="20" cy="20" r="8" stroke="#FFC634" strokeWidth="2" />
    <circle cx="20" cy="20" r="3" fill="#FFC634" />
    <text
      x="34"
      y="24"
      fill="#FFFFFF"
      fontFamily="Geist Mono, monospace"
      fontSize="10.5"
      fontWeight="600"
      letterSpacing="0.06em"
    >
      SOLIS
    </text>
  </svg>
);

export const ArrowUpRight: React.FC<{ size?: number }> = ({ size = 14 }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 16 16"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M4.5 11.5L11.5 4.5M11.5 4.5H5.5M11.5 4.5V10.5"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

export const ScribbleOval: React.FC<{
  color?: string;
  className?: string;
  active?: boolean;
}> = ({ color = '#FFC634', className = '', active = true }) => (
  <svg
    className={`scribble-svg ${active ? 'is-drawn' : ''} ${className}`}
    viewBox="0 0 181 39"
    fill="none"
    preserveAspectRatio="none"
    xmlns="http://www.w3.org/2000/svg"
    aria-hidden="true"
  >
    <path
      d="M167.4 6.2C143.2 1.8 92.8 0.9 51.5 4.5C15.2 7.7 1.8 14.9 2.5 22.3C3.3 30.8 33.4 36.7 85.2 37.3C138.6 37.9 178.1 30.3 178.5 20.6C178.8 12.9 151.1 7.1 112.6 5.3"
      stroke={color}
      strokeWidth="2.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);
