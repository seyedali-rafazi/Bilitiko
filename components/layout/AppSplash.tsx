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
      <div className="relative z-10 flex flex-col items-center px-6 -mt-12 sm:-mt-16 text-center">
        {/* Transparent Bilitiko Logo */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/bilitiko-logo.png"
          alt="بیلیتیکو"
          className="h-16 sm:h-20 md:h-24 w-auto object-contain mb-3 sm:mb-4 drop-shadow-[0_6px_18px_rgba(29,145,204,0.12)]"
        />

        {/* Illustrated ascending airplane + dashed contrail */}
        <div
          className="relative w-[270px] sm:w-[340px] md:w-[390px] mb-6 sm:mb-7 flex items-center justify-center pointer-events-none select-none"
          aria-hidden="true"
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/splash-plane.png"
            alt=""
            className="w-full h-auto object-contain -translate-x-[14%]"
          />
        </div>

        {/* Clean circular blue ring spinner */}
        <div
          className="w-9 h-9 sm:w-10 sm:h-10 rounded-full border-[3px] border-[#DCEAF8] border-t-[#1D91CC] border-r-[#1D91CC] animate-spin mb-4 sm:mb-5"
          aria-hidden="true"
        />

        {/* Loading text */}
        <p className="text-[#16365C] text-base sm:text-lg font-extrabold tracking-tight">
          در حال بارگذاری...
        </p>
        <p className="text-[#6B7E96] text-xs sm:text-sm mt-1.5 font-medium">
          تا چند لحظه دیگر، سفرتان را آغاز کنید
        </p>
      </div>
    </div>
  );
}
