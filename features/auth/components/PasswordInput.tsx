'use client';

import { useState } from 'react';
import { LockIcon } from '@/components/icons/BilitikoIcons';

interface PasswordInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder: string;
  autoComplete?: string;
  required?: boolean;
  heightClass?: string;
  iconSizeClass?: string;
  showAriaLabel?: string;
  hideAriaLabel?: string;
}

export default function PasswordInput({
  value,
  onChange,
  placeholder,
  autoComplete = 'current-password',
  required = true,
  heightClass = 'h-11',
  iconSizeClass = 'w-4 h-4',
  showAriaLabel = 'نمایش رمز عبور',
  hideAriaLabel = 'مخفی کردن رمز عبور',
}: PasswordInputProps) {
  const [visible, setVisible] = useState(false);

  return (
    <div
      className={`flex items-center gap-2.5 ${heightClass} px-3.5 rounded-xl border border-neutral-gray3/80 bg-white focus-within:border-primary-blue focus-within:ring-2 focus-within:ring-primary-blue/15 transition-all`}
    >
      <LockIcon className={`${iconSizeClass} text-neutral-gray5 shrink-0`} />
      <input
        type={visible ? 'text' : 'password'}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        required={required}
        autoComplete={autoComplete}
        className="w-full bg-transparent text-sm text-neutral-gray9 placeholder:text-neutral-gray5 focus:outline-none"
      />
      <button
        type="button"
        onClick={() => setVisible((prev) => !prev)}
        aria-label={visible ? hideAriaLabel : showAriaLabel}
        className="text-neutral-gray5 hover:text-neutral-gray7 transition-colors p-1"
      >
        {visible ? (
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
            <circle cx="12" cy="12" r="3" />
          </svg>
        ) : (
          <svg
            className="w-4 h-4"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
            <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
            <line x1="1" y1="1" x2="23" y2="23" />
          </svg>
        )}
      </button>
    </div>
  );
}
