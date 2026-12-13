'use client';

import Link from 'next/link';
import PageLayout from '@/components/layout/PageLayout';
import { HeadsetIcon, ShieldIcon } from '@/components/icons/BilitikoIcons';
import clsx from 'clsx';

interface AuthLayoutProps {
  mode: 'login' | 'register';
  title: string;
  subtitle: string;
  children: React.ReactNode;
}

export default function AuthLayout({
  mode,
  title,
  subtitle,
  children,
}: AuthLayoutProps) {
  return (
    <PageLayout showFooter={false} mobileTitle={mode === 'login' ? 'ورود' : 'ثبت نام'}>
      <div className="relative min-h-[calc(100vh-56px)] lg:min-h-[calc(100vh-68px)] overflow-hidden bg-gradient-to-b from-[#D9ECFF] via-[#EAF4FF] to-[#F4F9FF]">
        {/* Scenic sky, airplane & landmarks background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-cover bg-center lg:bg-left opacity-95"
          style={{ backgroundImage: 'url(/auth-bg.jpg)' }}
        />

        {/* Subtle mobile readability veil */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-b from-white/50 via-white/30 to-white/60 lg:hidden"
        />

        <div className="container mx-auto px-4 max-w-[1224px] py-8 lg:py-12 relative z-10 min-h-[calc(100vh-56px)] lg:min-h-[calc(100vh-68px)] flex items-center">
          <div className="w-full grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Right column (RTL): Auth Card */}
            <div className="lg:col-span-5 w-full max-w-[440px] mx-auto lg:mx-0">
              <div className="bg-white/95 backdrop-blur-md rounded-[24px] shadow-[0_20px_60px_rgba(12,58,82,0.10)] border border-white p-6 sm:p-8">
                {/* Top Segmented Tabs */}
                <div className="grid grid-cols-2 border-b border-neutral-gray2 mb-6">
                  <Link
                    href="/login"
                    className={clsx(
                      'flex items-center justify-center gap-2 py-3 text-sm transition-all rounded-t-xl -mb-px',
                      mode === 'login'
                        ? 'bg-[#EEF6FD] text-primary-blue font-bold border-b-2 border-primary-blue'
                        : 'text-neutral-gray6 font-medium hover:text-neutral-gray8'
                    )}
                  >
                    <svg
                      className="w-4 h-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
                      <polyline points="10 17 15 12 10 7" />
                      <line x1="15" y1="12" x2="3" y2="12" />
                    </svg>
                    <span>ورود</span>
                  </Link>

                  <Link
                    href="/register"
                    className={clsx(
                      'flex items-center justify-center gap-2 py-3 text-sm transition-all rounded-t-xl -mb-px',
                      mode === 'register'
                        ? 'bg-[#EEF6FD] text-primary-blue font-bold border-b-2 border-primary-blue'
                        : 'text-neutral-gray6 font-medium hover:text-neutral-gray8'
                    )}
                  >
                    <svg
                      className="w-4 h-4 shrink-0"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <line x1="19" y1="8" x2="19" y2="14" />
                      <line x1="22" y1="11" x2="16" y2="11" />
                    </svg>
                    <span>ثبت نام</span>
                  </Link>
                </div>

                {/* Card Title */}
                <div className="text-center mb-6">
                  <h1 className="text-xl font-extrabold text-neutral-gray9">
                    {title}
                  </h1>
                  <p className="text-xs sm:text-sm text-neutral-gray6 mt-1.5">
                    {subtitle}
                  </p>
                </div>

                {children}
              </div>

              <p className="text-center text-xs text-neutral-gray7 mt-4">
                با {mode === 'login' ? 'ورود' : 'ثبت نام'}،{' '}
                <Link
                  href="/terms"
                  className="text-primary-blue font-semibold hover:underline"
                >
                  قوانین و مقررات
                </Link>{' '}
                بیلیتیکو را می‌پذیرید.
              </p>
            </div>

            {/* Left column (RTL): Scenic Brand Messaging */}
            <div className="hidden lg:flex lg:col-span-7 flex-col items-center justify-center text-center px-6">
              <div className="max-w-lg bg-white/45 backdrop-blur-[2px] rounded-3xl px-8 py-7">
                <h2 className="font-display text-primary-shade4 text-3xl xl:text-[40px] font-extrabold leading-[1.45]">
                  سفر رویایی خود را
                  <br />
                  با بیلیتیکو آغاز کنید
                </h2>
                <p className="text-primary-shade3 text-sm xl:text-base font-medium mt-3 leading-relaxed">
                  مقایسه و پیدا کردن بهترین آفرهای پرواز، قطار، اتوبوس و هتل
                </p>

                <div className="grid grid-cols-3 divide-x divide-x-reverse divide-primary-shade4/15 mt-7 pt-5 border-t border-primary-shade4/10">
                  <div className="flex flex-col items-center gap-1.5 px-3">
                    <svg
                      className="w-5 h-5 text-primary-blue"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M13 2 3 14h7l-1 8 10-12h-7l1-8Z" />
                    </svg>
                    <span className="text-xs font-bold text-primary-shade4">
                      مقایسه سریع
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-1.5 px-3">
                    <HeadsetIcon className="w-5 h-5 text-primary-blue" />
                    <span className="text-xs font-bold text-primary-shade4">
                      پشتیبانی ۲۴/۷
                    </span>
                  </div>

                  <div className="flex flex-col items-center gap-1.5 px-3">
                    <ShieldIcon className="w-5 h-5 text-primary-blue" />
                    <span className="text-xs font-bold text-primary-shade4">
                      بهترین نرخ‌ها
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
