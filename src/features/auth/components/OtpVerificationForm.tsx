'use client';

import { useEffect, useRef, useState } from 'react';
import { toEnglishDigits } from '@/lib/format-fa';

const OTP_LENGTH = 6;
const DEFAULT_COOLDOWN = 60;

function formatCountdown(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

interface OtpVerificationFormProps {
  email: string;
  initialCooldown?: number;
  verifying: boolean;
  resending: boolean;
  onVerify: (code: string) => void;
  onResend: () => Promise<number | void>;
  onEditEmail: () => void;
}

export default function OtpVerificationForm({
  email,
  initialCooldown = DEFAULT_COOLDOWN,
  verifying,
  resending,
  onVerify,
  onResend,
  onEditEmail,
}: OtpVerificationFormProps) {
  const [otpDigits, setOtpDigits] = useState<string[]>(
    Array(OTP_LENGTH).fill(''),
  );
  const [cooldown, setCooldown] = useState(initialCooldown);
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  useEffect(() => {
    const id = setTimeout(() => otpInputRefs.current[0]?.focus(), 50);
    return () => clearTimeout(id);
  }, []);

  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  const handleOtpChange = (index: number, rawValue: string) => {
    const digits = toEnglishDigits(rawValue);
    if (!digits) {
      setOtpDigits((prev) => {
        const next = [...prev];
        next[index] = '';
        return next;
      });
      return;
    }

    if (digits.length > 1) {
      const next = [...otpDigits];
      for (let i = 0; i < digits.length && index + i < OTP_LENGTH; i++) {
        next[index + i] = digits[i];
      }
      setOtpDigits(next);
      const nextFocus = Math.min(index + digits.length, OTP_LENGTH - 1);
      otpInputRefs.current[nextFocus]?.focus();
      return;
    }

    setOtpDigits((prev) => {
      const next = [...prev];
      next[index] = digits;
      return next;
    });
    if (index < OTP_LENGTH - 1) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === 'Backspace') {
      if (otpDigits[index]) {
        setOtpDigits((prev) => {
          const next = [...prev];
          next[index] = '';
          return next;
        });
      } else if (index > 0) {
        otpInputRefs.current[index - 1]?.focus();
        setOtpDigits((prev) => {
          const next = [...prev];
          next[index - 1] = '';
          return next;
        });
      }
      e.preventDefault();
    } else if (e.key === 'ArrowLeft' && index > 0) {
      otpInputRefs.current[index - 1]?.focus();
    } else if (e.key === 'ArrowRight' && index < OTP_LENGTH - 1) {
      otpInputRefs.current[index + 1]?.focus();
    }
  };

  const handleOtpPaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pasted = toEnglishDigits(e.clipboardData.getData('text')).slice(
      0,
      OTP_LENGTH,
    );
    if (!pasted) return;
    const next = Array(OTP_LENGTH).fill('');
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i];
    }
    setOtpDigits(next);
    const focusIdx = Math.min(pasted.length, OTP_LENGTH - 1);
    otpInputRefs.current[focusIdx]?.focus();
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onVerify(otpDigits.join(''));
  };

  const handleResendClick = async () => {
    if (cooldown > 0 || resending) return;
    const nextCooldown = await onResend();
    if (typeof nextCooldown === 'number') {
      setOtpDigits(Array(OTP_LENGTH).fill(''));
      setCooldown(nextCooldown || DEFAULT_COOLDOWN);
      otpInputRefs.current[0]?.focus();
    }
  };

  const codeComplete = otpDigits.every((d) => d.length === 1);

  return (
    <>
      <div className="mb-5 rounded-xl bg-primary-blue/5 border border-primary-blue/20 px-4 py-3 text-center">
        <p className="text-xs text-neutral-gray6 mb-1">
          کد تأیید به آدرس ایمیل زیر ارسال شد:
        </p>
        <p dir="ltr" className="text-sm font-bold text-primary-blue break-all">
          {email}
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-5">
        <div dir="ltr" className="grid grid-cols-6 gap-2 sm:gap-2.5">
          {otpDigits.map((digit, index) => (
            <input
              key={index}
              ref={(el) => {
                otpInputRefs.current[index] = el;
              }}
              type="text"
              inputMode="numeric"
              autoComplete={index === 0 ? 'one-time-code' : 'off'}
              maxLength={OTP_LENGTH}
              value={digit}
              onChange={(e) => handleOtpChange(index, e.target.value)}
              onKeyDown={(e) => handleOtpKeyDown(index, e)}
              onPaste={handleOtpPaste}
              aria-label={`رقم ${index + 1} کد تأیید`}
              className="h-12 sm:h-14 w-full text-center text-lg sm:text-xl font-bold rounded-xl border border-neutral-gray3/80 bg-white text-neutral-gray9 focus:border-primary-blue focus:ring-2 focus:ring-primary-blue/20 focus:outline-none transition-all"
            />
          ))}
        </div>

        <button
          type="submit"
          disabled={verifying || !codeComplete}
          className="w-full h-12 rounded-xl bg-primary-blue hover:bg-primary-shade1 disabled:opacity-60 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(29,145,204,0.28)] transition-all"
        >
          <span>{verifying ? 'در حال بررسی کد…' : 'تأیید و فعال‌سازی حساب'}</span>
        </button>
      </form>

      <div className="mt-5 flex flex-col items-center gap-3 text-xs sm:text-sm">
        {cooldown > 0 ? (
          <p className="text-neutral-gray5">
            ارسال مجدد کد تا{' '}
            <span dir="ltr" className="font-bold text-neutral-gray7">
              {formatCountdown(cooldown)}
            </span>
          </p>
        ) : (
          <button
            type="button"
            onClick={handleResendClick}
            disabled={resending}
            className="text-primary-blue font-bold hover:underline disabled:opacity-60"
          >
            {resending ? 'در حال ارسال مجدد…' : 'ارسال مجدد کد تأیید'}
          </button>
        )}

        <button
          type="button"
          onClick={onEditEmail}
          className="text-neutral-gray5 hover:text-neutral-gray8 transition-colors text-xs"
        >
          ویرایش اطلاعات یا تغییر ایمیل
        </button>
      </div>
    </>
  );
}
