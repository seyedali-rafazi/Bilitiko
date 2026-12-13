'use client';

import { useId } from 'react';

interface BrandMarkProps {
  className?: string;
  size?: number;
}

/**
 * Bilitiko orbital icon mark: airplane orbiting around a sleek ocean-blue
 * globe/badge core — used for favicon, splash screen, and loading spinner.
 */
export default function BrandMark({ className = '', size = 44 }: BrandMarkProps) {
  const uid = useId().replace(/:/g, '');
  const bgId = `bm-bg-${uid}`;
  const arcId = `bm-arc-${uid}`;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 64 64"
      width={size}
      height={size}
      className={className}
      aria-hidden
    >
      <defs>
        <linearGradient id={bgId} x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#38BDF8" />
          <stop offset="50%" stopColor="#1D91CC" />
          <stop offset="100%" stopColor="#0C3A52" />
        </linearGradient>
        <linearGradient id={arcId} x1="10" y1="44" x2="54" y2="20" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#FBBF24" />
          <stop offset="45%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0.35" />
        </linearGradient>
      </defs>

      <rect width="64" height="64" rx="18" fill={`url(#${bgId})`} />

      {/* Back dashed orbital path */}
      <path
        d="M 12 37 C 11 22, 26 14, 42 18 C 50 20, 54 25, 53 30"
        fill="none"
        stroke="#FFFFFF"
        strokeOpacity="0.45"
        strokeWidth="2.2"
        strokeDasharray="3.2 3.2"
        strokeLinecap="round"
      />

      {/* Stylized Persian 'ب' core dot & bowl in center */}
      <path
        d="M 21 31 C 21 37.5, 25.5 40.5, 33 40.5 C 40 40.5, 43.5 37.5, 43.5 32.5"
        fill="none"
        stroke="#FFFFFF"
        strokeWidth="4.2"
        strokeLinecap="round"
      />
      <rect
        x="30.2"
        y="44.2"
        width="5"
        height="5"
        rx="1.2"
        transform="rotate(45 32.7 46.7)"
        fill="#FBBF24"
      />

      {/* Front sweeping orbital trail */}
      <path
        d="M 53 30 C 51 43, 35 51, 20 46 C 14 44, 11 40, 12 35"
        fill="none"
        stroke={`url(#${arcId})`}
        strokeWidth="2.8"
        strokeLinecap="round"
      />

      {/* Orbiting airplane at top-right */}
      <path
        fill="#FFFFFF"
        transform="translate(36 8) scale(0.88) rotate(32 12 12)"
        d="M21 16v-2l-8-5V3.5c0-.83-.67-1.5-1.5-1.5S10 2.67 10 3.5V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z"
      />
    </svg>
  );
}
