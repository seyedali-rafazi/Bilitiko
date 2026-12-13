'use client';

import { Suspense, useEffect, useRef, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import Link from 'next/link';
import AuthLayout from '@/components/auth/AuthLayout';
import GoogleAuthButton from '@/components/auth/GoogleAuthButton';
import PageLayout from '@/components/layout/PageLayout';
import SuccessAnimation from '@/components/ui/SuccessAnimation';
import {
  UserIcon,
  MailIcon,
  PhoneIcon,
  LockIcon,
} from '@/components/icons/BilitikoIcons';
import { authApi } from '@/lib/api';
import { useAuth } from '@/hooks/useAuth';
import { useToast } from '@/components/providers/ToastProvider';
import { toFarsiError } from '@/lib/error-messages';

const OTP_LENGTH = 6;
const DEFAULT_COOLDOWN = 60;

function toEnglishDigits(value: string): string {
  return value
    .replace(/[۰-۹]/g, (d) => String(d.charCodeAt(0) - 0x06f0))
    .replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x0660))
    .replace(/\D/g, '');
}

function formatCountdown(seconds: number): string {
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
}

function RegisterContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const { loginWithApi } = useAuth();
  const { success, error: toastError } = useToast();

  const [step, setStep] = useState<'form' | 'otp' | 'done'>('form');
  const [form, setForm] = useState({
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [loading, setLoading] = useState(false);

  const [pendingEmail, setPendingEmail] = useState('');
  const [otpDigits, setOtpDigits] = useState<string[]>(Array(OTP_LENGTH).fill(''));
  const [verifying, setVerifying] = useState(false);
  const [resending, setResending] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const otpInputRefs = useRef<(HTMLInputElement | null)[]>([]);

  // Support deep-linking directly to the OTP step (e.g. from /login when email is unverified)
  useEffect(() => {
    const verifyFlag = searchParams.get('verify');
    const emailParam = searchParams.get('email');
    if (verifyFlag === '1' && emailParam) {
      const normalized = emailParam.trim().toLowerCase();
      setPendingEmail(normalized);
      setForm((prev) => ({ ...prev, email: normalized }));
      setStep('otp');
      setCooldown(DEFAULT_COOLDOWN);
    }
  }, [searchParams]);

  // Countdown timer for resending OTP
  useEffect(() => {
    if (cooldown <= 0) return;
    const timer = setInterval(() => {
      setCooldown((prev) => (prev > 1 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, [cooldown]);

  // Auto-focus first OTP input when entering OTP step
  useEffect(() => {
    if (step === 'otp') {
      const id = setTimeout(() => otpInputRefs.current[0]?.focus(), 50);
      return () => clearTimeout(id);
    }
  }, [step]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (form.password.length < 8) {
      toastError('رمز عبور باید حداقل ۸ کاراکتر داشته باشد. لطفاً رمز قوی‌تری انتخاب کنید.');
      return;
    }

    if (form.password !== form.confirmPassword) {
      toastError('رمز عبور و تکرار آن یکسان نیستند.');
      return;
    }

    setLoading(true);
    try {
      const trimmedEmail = form.email.trim().toLowerCase();
      await authApi.register({
        email: trimmedEmail,
        password: form.password,
        first_name: form.firstName.trim(),
        last_name: form.lastName.trim(),
        phone: form.phone.trim(),
      });
      setPendingEmail(trimmedEmail);
      setOtpDigits(Array(OTP_LENGTH).fill(''));
      setCooldown(DEFAULT_COOLDOWN);
      setStep('otp');
      success('کد تأیید ۶ رقمی به ایمیل شما ارسال شد.');
    } catch (err: unknown) {
      toastError(toFarsiError(err, 'خطا در ثبت نام. لطفاً دوباره تلاش کنید.'));
    } finally {
      setLoading(false);
    }
  };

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

    // Handle paste or autofill of multiple digits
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

  const handleOtpKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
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
    const pasted = toEnglishDigits(e.clipboardData.getData('text')).slice(0, OTP_LENGTH);
    if (!pasted) return;
    const next = Array(OTP_LENGTH).fill('');
    for (let i = 0; i < pasted.length; i++) {
      next[i] = pasted[i];
    }
    setOtpDigits(next);
    const focusIdx = Math.min(pasted.length, OTP_LENGTH - 1);
    otpInputRefs.current[focusIdx]?.focus();
  };

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = otpDigits.join('');
    if (code.length !== OTP_LENGTH) {
      toastError('لطفاً هر ۶ رقم کد تأیید را وارد کنید.');
      return;
    }

    setVerifying(true);
    try {
      const res = await authApi.verifyOtp(pendingEmail, code);
      const role = res.role === 0 || res.role === 1 ? res.role : 2;
      loginWithApi({
        id: res.id ? String(res.id) : undefined,
        firstName: res.first_name ?? '',
        lastName: res.last_name ?? '',
        phone: res.phone ?? '',
        email: res.email ?? pendingEmail,
        role,
        loggedInAt: new Date().toISOString(),
      });
      const targetUrl = role === 0 || role === 1 ? '/admin' : '/';
      success('حساب کاربری شما با موفقیت تأیید شد! خوش آمدید.');
      setStep('done');
      setTimeout(() => router.push(targetUrl), 1200);
    } catch (err: unknown) {
      toastError(toFarsiError(err, 'خطا در تأیید کد. لطفاً دوباره تلاش کنید.'));
    } finally {
      setVerifying(false);
    }
  };

  const handleResendOtp = async () => {
    if (cooldown > 0 || resending || !pendingEmail) return;
    setResending(true);
    try {
      const res = await authApi.resendOtp(pendingEmail);
      setOtpDigits(Array(OTP_LENGTH).fill(''));
      setCooldown(res.cooldown_seconds || DEFAULT_COOLDOWN);
      success('کد تأیید جدید به ایمیل شما ارسال شد.');
      otpInputRefs.current[0]?.focus();
    } catch (err: unknown) {
      toastError(toFarsiError(err, 'خطا در ارسال مجدد کد. لطفاً کمی صبر کنید.'));
    } finally {
      setResending(false);
    }
  };

  if (step === 'done') {
    return (
      <PageLayout showFooter={false} mobileTitle="تأیید حساب کاربری">
        <div className="min-h-[calc(100vh-80px)] flex flex-col items-center justify-center px-4 text-center">
          <SuccessAnimation />
          <h2 className="text-lg font-bold text-neutral-gray8 mt-4">
            حساب کاربری شما فعال شد!
          </h2>
          <p className="text-sm text-neutral-gray6 mt-1">
            در حال انتقال به صفحه اصلی…
          </p>
        </div>
      </PageLayout>
    );
  }

  if (step === 'otp') {
    const codeComplete = otpDigits.every((d) => d.length === 1);

    return (
      <AuthLayout
        mode="register"
        title="تأیید ایمیل"
        subtitle="کد ۶ رقمی ارسال شده به ایمیل خود را وارد کنید"
      >
        <div className="mb-5 rounded-xl bg-primary-blue/5 border border-primary-blue/20 px-4 py-3 text-center">
          <p className="text-xs text-neutral-gray6 mb-1">
            کد تأیید به آدرس ایمیل زیر ارسال شد:
          </p>
          <p dir="ltr" className="text-sm font-bold text-primary-blue break-all">
            {pendingEmail}
          </p>
        </div>

        <form onSubmit={handleVerifyOtp} className="space-y-5">
          {/* 6-digit OTP inputs */}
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
              onClick={handleResendOtp}
              disabled={resending}
              className="text-primary-blue font-bold hover:underline disabled:opacity-60"
            >
              {resending ? 'در حال ارسال مجدد…' : 'ارسال مجدد کد تأیید'}
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setOtpDigits(Array(OTP_LENGTH).fill(''));
              setStep('form');
            }}
            className="text-neutral-gray5 hover:text-neutral-gray8 transition-colors text-xs"
          >
            ویرایش اطلاعات یا تغییر ایمیل
          </button>
        </div>
      </AuthLayout>
    );
  }

  return (
    <AuthLayout
      mode="register"
      title="ایجاد حساب کاربری"
      subtitle="اطلاعات خود را برای عضویت در بیلیتیکو وارد کنید"
    >
      <form onSubmit={handleSubmit} className="space-y-3.5">
        {/* Name row */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 h-11 px-3 rounded-xl border border-neutral-gray3/80 bg-white focus-within:border-primary-blue focus-within:ring-2 focus-within:ring-primary-blue/15 transition-all">
            <UserIcon className="w-4 h-4 text-neutral-gray5 shrink-0" />
            <input
              type="text"
              value={form.firstName}
              onChange={(e) => setForm({ ...form, firstName: e.target.value })}
              placeholder="نام"
              required
              autoComplete="given-name"
              className="w-full bg-transparent text-sm text-neutral-gray9 placeholder:text-neutral-gray5 focus:outline-none"
            />
          </div>

          <div className="flex items-center gap-2 h-11 px-3 rounded-xl border border-neutral-gray3/80 bg-white focus-within:border-primary-blue focus-within:ring-2 focus-within:ring-primary-blue/15 transition-all">
            <input
              type="text"
              value={form.lastName}
              onChange={(e) => setForm({ ...form, lastName: e.target.value })}
              placeholder="نام خانوادگی"
              required
              autoComplete="family-name"
              className="w-full bg-transparent text-sm text-neutral-gray9 placeholder:text-neutral-gray5 focus:outline-none"
            />
          </div>
        </div>

        {/* Email */}
        <div className="flex items-center gap-2.5 h-11 px-3.5 rounded-xl border border-neutral-gray3/80 bg-white focus-within:border-primary-blue focus-within:ring-2 focus-within:ring-primary-blue/15 transition-all">
          <MailIcon className="w-4 h-4 text-neutral-gray5 shrink-0" />
          <input
            type="email"
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="ایمیل"
            required
            autoComplete="email"
            className="w-full bg-transparent text-sm text-neutral-gray9 placeholder:text-neutral-gray5 focus:outline-none"
          />
        </div>

        {/* Phone */}
        <div className="flex items-center gap-2.5 h-11 px-3.5 rounded-xl border border-neutral-gray3/80 bg-white focus-within:border-primary-blue focus-within:ring-2 focus-within:ring-primary-blue/15 transition-all">
          <PhoneIcon className="w-4 h-4 text-neutral-gray5 shrink-0" />
          <input
            type="tel"
            value={form.phone}
            onChange={(e) => setForm({ ...form, phone: e.target.value })}
            placeholder="شماره موبایل (مثلاً 09123456789)"
            pattern="09[0-9]{9}"
            required
            autoComplete="tel"
            className="w-full bg-transparent text-sm text-neutral-gray9 placeholder:text-neutral-gray5 focus:outline-none"
          />
        </div>

        {/* Password */}
        <div>
          <div className="flex items-center gap-2.5 h-11 px-3.5 rounded-xl border border-neutral-gray3/80 bg-white focus-within:border-primary-blue focus-within:ring-2 focus-within:ring-primary-blue/15 transition-all">
            <LockIcon className="w-4 h-4 text-neutral-gray5 shrink-0" />
            <input
              type={showPassword ? 'text' : 'password'}
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="رمز عبور (حداقل ۸ کاراکتر)"
              required
              autoComplete="new-password"
              className="w-full bg-transparent text-sm text-neutral-gray9 placeholder:text-neutral-gray5 focus:outline-none"
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              aria-label={showPassword ? 'مخفی کردن رمز عبور' : 'نمایش رمز عبور'}
              className="text-neutral-gray5 hover:text-neutral-gray7 transition-colors p-1"
            >
              {showPassword ? (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                  <circle cx="12" cy="12" r="3" />
                </svg>
              ) : (
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                  <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                  <line x1="1" y1="1" x2="23" y2="23" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Confirm password */}
        <div className="flex items-center gap-2.5 h-11 px-3.5 rounded-xl border border-neutral-gray3/80 bg-white focus-within:border-primary-blue focus-within:ring-2 focus-within:ring-primary-blue/15 transition-all">
          <LockIcon className="w-4 h-4 text-neutral-gray5 shrink-0" />
          <input
            type={showConfirm ? 'text' : 'password'}
            value={form.confirmPassword}
            onChange={(e) => setForm({ ...form, confirmPassword: e.target.value })}
            placeholder="تکرار رمز عبور"
            required
            autoComplete="new-password"
            className="w-full bg-transparent text-sm text-neutral-gray9 placeholder:text-neutral-gray5 focus:outline-none"
          />
          <button
            type="button"
            onClick={() => setShowConfirm((prev) => !prev)}
            aria-label={showConfirm ? 'مخفی کردن تکرار رمز عبور' : 'نمایش تکرار رمز عبور'}
            className="text-neutral-gray5 hover:text-neutral-gray7 transition-colors p-1"
          >
            {showConfirm ? (
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                <circle cx="12" cy="12" r="3" />
              </svg>
            ) : (
              <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
                <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
                <line x1="1" y1="1" x2="23" y2="23" />
              </svg>
            )}
          </button>
        </div>

        {/* Submit */}
        <button
          type="submit"
          disabled={loading}
          className="w-full h-12 rounded-xl bg-primary-blue hover:bg-primary-shade1 disabled:opacity-60 text-white font-bold text-sm flex items-center justify-center gap-2 shadow-[0_8px_20px_rgba(29,145,204,0.28)] transition-all mt-2"
        >
          <UserIcon className="w-4 h-4 shrink-0" />
          <span>{loading ? 'در حال ارسال کد تأیید…' : 'ادامه و دریافت کد تأیید'}</span>
        </button>
      </form>

      <GoogleAuthButton label="ادامه با گوگل" />

      <div className="mt-5 pt-4 border-t border-neutral-gray2 text-center">
        <p className="text-xs sm:text-sm text-neutral-gray6">
          قبلاً ثبت نام کرده‌اید؟{' '}
          <Link
            href="/login"
            className="text-primary-blue font-bold hover:underline"
          >
            وارد شوید
          </Link>
        </p>
      </div>
    </AuthLayout>
  );
}

export default function RegisterPage() {
  return (
    <Suspense fallback={null}>
      <RegisterContent />
    </Suspense>
  );
}
