'use client';

import { useEffect, useState } from 'react';

const SPLASH_KEY = 'bilito-splash-shown';
const MIN_DISPLAY_MS = 2200;

export default function AppSplash() {
  const [visible, setVisible] = useState(false);
  const [fadeOut, setFadeOut] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (sessionStorage.getItem(SPLASH_KEY)) return;

    setVisible(true);

    const start = Date.now();
    const progressTimer = setInterval(() => {
      const elapsed = Date.now() - start;
      const pct = Math.min(100, Math.round((elapsed / MIN_DISPLAY_MS) * 100));
      setProgress(pct);
    }, 40);

    const doneTimer = setTimeout(() => {
      setProgress(100);
      setFadeOut(true);
      setTimeout(() => {
        sessionStorage.setItem(SPLASH_KEY, '1');
        setVisible(false);
      }, 600);
    }, MIN_DISPLAY_MS);

    return () => {
      clearInterval(progressTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  if (!visible) return null;

  return (
    <div
      className={`fixed inset-0 z-[300] flex flex-col items-center justify-center overflow-hidden transition-opacity duration-600 ${
        fadeOut ? 'opacity-0 pointer-events-none' : 'opacity-100'
      }`}
      aria-hidden={fadeOut}
    >
      <div className="splash-bg absolute inset-0" />
      <div className="splash-grid absolute inset-0 opacity-30" />
      <div className="splash-aurora absolute inset-0" />

      <div className="relative z-10 flex flex-col items-center px-6">
        <div className="mb-7 rounded-3xl bg-white/95 px-8 py-5 shadow-2xl shadow-black/20 splash-mark-pulse">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/bilitiko-logo.jpg"
            alt="بیلیتیکو"
            className="h-24 sm:h-28 w-auto object-contain mix-blend-multiply"
          />
        </div>

        <p className="text-white/85 text-sm font-medium mb-8">مقایسه و رزرو آنلاین بلیط سفر</p>

        <div className="w-56 h-1.5 bg-white/20 rounded-full overflow-hidden mb-3">
          <div
            className="h-full bg-gradient-to-l from-white to-primary-tint5 rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
        <p className="text-white/60 text-xs tabular-nums">{progress}%</p>
      </div>
    </div>
  );
}
