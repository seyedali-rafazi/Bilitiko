'use client';

import Link from 'next/link';
import GoogleAuthButton from '@/components/auth/GoogleAuthButton';
import {
  UserIcon,
  MailIcon,
  PhoneIcon,
} from '@/components/icons/BilitikoIcons';
import PasswordInput from './PasswordInput';

export interface RegisterFormState {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  password: string;
  confirmPassword: string;
}

interface RegisterFormProps {
  form: RegisterFormState;
  loading: boolean;
  onChange: (next: RegisterFormState) => void;
  onSubmit: (e: React.FormEvent) => void;
}

export default function RegisterForm({
  form,
  loading,
  onChange,
  onSubmit,
}: RegisterFormProps) {
  return (
    <>
      <form onSubmit={onSubmit} className="space-y-3.5">
        {/* Name row */}
        <div className="grid grid-cols-2 gap-3">
          <div className="flex items-center gap-2 h-11 px-3 rounded-xl border border-neutral-gray3/80 bg-white focus-within:border-primary-blue focus-within:ring-2 focus-within:ring-primary-blue/15 transition-all">
            <UserIcon className="w-4 h-4 text-neutral-gray5 shrink-0" />
            <input
              type="text"
              value={form.firstName}
              onChange={(e) => onChange({ ...form, firstName: e.target.value })}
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
              onChange={(e) => onChange({ ...form, lastName: e.target.value })}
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
            onChange={(e) => onChange({ ...form, email: e.target.value })}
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
            onChange={(e) => onChange({ ...form, phone: e.target.value })}
            placeholder="شماره موبایل (مثلاً 09123456789)"
            pattern="09[0-9]{9}"
            required
            autoComplete="tel"
            className="w-full bg-transparent text-sm text-neutral-gray9 placeholder:text-neutral-gray5 focus:outline-none"
          />
        </div>

        {/* Password */}
        <PasswordInput
          value={form.password}
          onChange={(password) => onChange({ ...form, password })}
          placeholder="رمز عبور (حداقل ۸ کاراکتر)"
          autoComplete="new-password"
        />

        {/* Confirm password */}
        <PasswordInput
          value={form.confirmPassword}
          onChange={(confirmPassword) => onChange({ ...form, confirmPassword })}
          placeholder="تکرار رمز عبور"
          autoComplete="new-password"
          showAriaLabel="نمایش تکرار رمز عبور"
          hideAriaLabel="مخفی کردن تکرار رمز عبور"
        />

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
    </>
  );
}
