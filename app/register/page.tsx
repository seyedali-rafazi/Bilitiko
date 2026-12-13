'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import AuthLayout from '@/components/auth/AuthLayout';
import GoogleAuthButton from '@/components/auth/GoogleAuthButton';
import {
  UserIcon,
  MailIcon,
  PhoneIcon,
  LockIcon,
} from '@/components/icons/BilitikoIcons';
import { authApi } from '@/lib/api';
import { useToast } from '@/components/providers/ToastProvider';
import { toFarsiError } from '@/lib/error-messages';

export default function RegisterPage() {
  const router = useRouter();
  const { success, error: toastError } = useToast();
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
      await authApi.register({
        email: form.email.trim(),
        password: form.password,
        first_name: form.firstName.trim(),
        last_name: form.lastName.trim(),
        phone: form.phone.trim(),
      });
      success('ثبت نام با موفقیت انجام شد! در حال انتقال به صفحه ورود…');
      setTimeout(() => router.push('/login?returnUrl=/profile&registered=1'), 1500);
    } catch (err: unknown) {
      toastError(toFarsiError(err, 'خطا در ثبت نام. لطفاً دوباره تلاش کنید.'));
    } finally {
      setLoading(false);
    }
  };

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
          <span>{loading ? 'در حال ثبت نام…' : 'ثبت نام'}</span>
        </button>
      </form>

      <GoogleAuthButton label="ادامه با گوگل" returnUrl="/profile" />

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
