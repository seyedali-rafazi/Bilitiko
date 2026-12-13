'use client';

import { useState } from 'react';
import { startGoogleOAuth } from '@/lib/google-auth';
import { useToast } from '@/components/providers/ToastProvider';

interface GoogleAuthButtonProps {
  label?: string;
  returnUrl?: string;
}

export default function GoogleAuthButton({
  label = 'ادامه با گوگل',
  returnUrl = '/profile',
}: GoogleAuthButtonProps) {
  const { error: toastError } = useToast();
  const [redirecting, setRedirecting] = useState(false);

  const handleClick = () => {
    setRedirecting(true);
    const started = startGoogleOAuth(returnUrl);
    if (!started) {
      setRedirecting(false);
      toastError('ورود با گوگل هنوز روی سرور پیکربندی نشده است.');
    }
  };

  return (
    <div className="mt-5">
      <div className="relative flex items-center justify-center mb-4">
        <div className="w-full border-t border-neutral-gray2" />
        <span className="bg-white px-3 text-xs text-neutral-gray5 whitespace-nowrap">
          یا
        </span>
        <div className="w-full border-t border-neutral-gray2" />
      </div>

      <button
        type="button"
        onClick={handleClick}
        disabled={redirecting}
        className="w-full h-12 rounded-xl bg-white hover:bg-neutral-gray1 disabled:opacity-60 border border-neutral-gray3/80 text-neutral-gray8 font-semibold text-sm flex items-center justify-center gap-2.5 transition-all"
      >
        <svg className="w-5 h-5 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
          <path
            fill="#4285F4"
            d="M23.49 12.27c0-.79-.07-1.54-.2-2.27H12v4.3h6.45a5.52 5.52 0 0 1-2.39 3.62v3h3.87c2.26-2.08 3.56-5.15 3.56-8.65Z"
          />
          <path
            fill="#34A853"
            d="M12 24c3.24 0 5.95-1.07 7.93-2.91l-3.87-3c-1.07.72-2.45 1.15-4.06 1.15-3.12 0-5.77-2.11-6.71-4.95H1.3v3.1A12 12 0 0 0 12 24Z"
          />
          <path
            fill="#FBBC05"
            d="M5.29 14.29A7.2 7.2 0 0 1 4.91 12c0-.79.14-1.56.38-2.29v-3.1H1.3A12 12 0 0 0 0 12c0 1.94.46 3.77 1.3 5.39l3.99-3.1Z"
          />
          <path
            fill="#EA4335"
            d="M12 4.77c1.76 0 3.34.61 4.59 1.8l3.44-3.44C17.95 1.19 15.24 0 12 0A12 12 0 0 0 1.3 6.61l3.99 3.1c.94-2.84 3.59-4.94 6.71-4.94Z"
          />
        </svg>
        <span>{redirecting ? 'در حال انتقال به گوگل…' : label}</span>
      </button>
    </div>
  );
}
