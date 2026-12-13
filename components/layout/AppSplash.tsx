'use client';

import { useEffect, useState } from 'react';

const SPLASH_KEY = 'bilito-splash-shown';
const MIN_DISPLAY_MS = 2200;

export default function AppSplash() {
  const [visible, setVisible] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem(SPLASH_KEY)) return;

    setVisible(true);

    const doneTimer = setTimeout(() => {
      setFadeOut(true);
      setTimeout(() => {
        sessionStorage.setItem(SPLASH_KEY, '1');
        setVisible(false);
      }, 600);
    }, MIN_DISPLAY_MS);

    return () => {
      clearTimeout(doneTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[300] flex flex-col items-center justify-center overflow-hidden bg-[#F5FAFF] transition-opacity duration-600 ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-hidden={fadeOut}
      role="status"
      aria-live="polite"
    >
      {/* Airy pastel sky + landmark silhouettes background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-cover bg-bottom bg-no-repeat"
        style={{ backgroundImage: 'url(/splash-bg.jpg)' }}
      />

      {/* Center content */}
      <div className="relative z-10 flex flex-col items-center px-6 -mt-10 sm:-mt-14 text-center">
        {/* Transparent Bilitiko Logo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/bilitiko-logo.png"
          alt="بیلیتیکو"
          className="h-20 sm:h-24 w-auto object-contain mb-3 drop-shadow-[0_6px_18px_rgba(29,145,204,0.12)]"
        />

        {/* Subtle airplane + dashed contrail */}
        <div className="relative w-64 sm:w-72 h-14 mb-4 flex items-center justify-center" aria-hidden="true">
          <svg
            viewBox="0 0 280 64"
            fill="none"
            className="w-full h-full overflow-visible"
          >
            {/* Dashed flight trail */}
            <path
              d="M 18 52 C 58 26, 98 48, 138 34"
              stroke="#9FC6E8"
              strokeWidth="1.6"
              strokeDasharray="3.5 4.5"
              strokeLinecap="round"
              opacity="0.85"
            />
            {/* Sleek ascending airplane */}
            <g className="animate-bounce-slow" style={{ transformOrigin: '165px 28px' }}>
              {/* Tail fin */}
              <path
                d="M135 28 L127 16 L134 15 L146 25 Z"
                fill="#1D91CC"
              />
              {/* Far wing */}
              <path
                d="M154 24 L144 13 L152 13 L166 22 Z"
                fill="#77BDE0"
              />
              {/* Fuselage */}
              <path
                d="M132 30 C138 25, 166 17, 192 12 C202 10, 209 11, 211 14 C212 17, 205 22, 194 25 L142 36 C135 37, 130 34, 132 30 Z"
                fill="#FFFFFF"
                stroke="#B8D6EE"
                strokeWidth="1"
              />
              {/* Belly shading */}
              <path
                d="M136 33 L194 23 C202 21, 208 18, 210 15 C209 19, 202 23, 194 25 L142 36 C138 36.5, 135 35, 136 33 Z"
                fill="#CBE3F6"
              />
              {/* Cockpit window */}
              <path
                d="M196 14 L203 13 C205 13, 206 14.2, 204 15.2 L197 16.5 Z"
                fill="#1774A3"
              />
              {/* Cabin windows */}
              <g fill="#5FA9D6">
                <circle cx="154" cy="24.8" r="1" />
                <circle cx="160" cy="23.4" r="1" />
                <circle cx="166" cy="22" r="1" />
                <circle cx="172" cy="20.6" r="1" />
                <circle cx="178" cy="19.2" r="1" />
                <circle cx="184" cy="17.8" r="1" />
                <circle cx="190" cy="16.4" r="1" />
              </g>
              {/* Near wing */}
              <path
                d="M161 28 L175 41 L182 39 L174 26 Z"
                fill="#1D91CC"
              />
              {/* Engine */}
              <ellipse
                cx="171"
                cy="33"
                rx="4.2"
                ry="2.2"
                transform="rotate(-14 171 33)"
                fill="#1774A3"
              />
            </g>
          </svg>
        </div>

        {/* Clean circular blue ring spinner */}
        <div
          className="w-10 h-10 rounded-full border-[3px] border-[#DCEAF8] border-t-primary-blue animate-spin mb-5"
          aria-hidden="true"
        />

        {/* Loading text */}
        <p className="text-primary-shade4 text-base sm:text-lg font-extrabold tracking-tight">
          در حال بارگذاری...
        </p>
        <p className="text-neutral-gray6 text-xs sm:text-sm mt-1.5 font-medium">
          تا چند لحظه دیگر، سفرتان را آغاز کنید
        </p>
      </div>
    </div>
  );
}
