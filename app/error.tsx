'use client';

import { useEffect } from 'react';
import Link from 'next/link';

interface GlobalErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function GlobalError({ error, reset }: GlobalErrorProps) {
  useEffect(() => {
    console.error('Unhandled application error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-[#F4F8FB] flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-white rounded-[24px] border border-neutral-gray2 p-8 text-center shadow-[0_6px_28px_rgba(12,58,82,0.06)] space-y-4">
        <div className="w-14 h-14 mx-auto rounded-2xl bg-status-errorBg text-status-error flex items-center justify-center text-2xl">
          ⚠️
        </div>
        <h1 className="text-lg font-bold text-neutral-gray9">
          خطایی در بارگذاری صفحه رخ داد
        </h1>
        <p className="text-sm text-neutral-gray6 leading-relaxed">
          متأسفانه مشکلی غیرمنتظره پیش آمد. می‌توانید دوباره تلاش کنید یا به صفحه
          اصلی بازگردید.
        </p>
        <div className="flex items-center justify-center gap-3 pt-2">
          <button
            type="button"
            onClick={reset}
            className="px-5 py-2.5 rounded-xl text-xs font-bold bg-primary-blue hover:bg-primary-shade1 text-white transition-colors"
          >
            تلاش مجدد
          </button>
          <Link
            href="/"
            className="px-5 py-2.5 rounded-xl text-xs font-semibold border border-neutral-gray2 bg-white hover:bg-neutral-gray1 text-neutral-gray8 transition-colors"
          >
            صفحه اصلی
          </Link>
        </div>
      </div>
    </div>
  );
}
