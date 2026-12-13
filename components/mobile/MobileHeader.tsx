'use client';

import { useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { MenuIcon, UserIcon } from '@/components/icons/BilitikoIcons';
import clsx from 'clsx';
import Logo from '@/components/shared/Logo';
import MobileMenu from './MobileMenu';
import { useAuth } from '@/hooks/useAuth';

interface MobileHeaderProps {
  isLoggedIn?: boolean;
  showBack?: boolean;
  title?: string;
}

export default function MobileHeader({ isLoggedIn, title }: MobileHeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const { ready, isLoggedIn: authLoggedIn, isAdmin } = useAuth();
  const loggedIn = isLoggedIn ?? (ready && authLoggedIn);
  const isAuthPage = pathname === '/login' || pathname === '/register';
  const isProfilePage = pathname.startsWith('/profile') || pathname.startsWith('/account') || pathname.startsWith('/admin');

  return (
    <>
      <header className="lg:hidden sticky top-0 z-50 bg-white border-b border-neutral-gray2">
        <div className="flex items-center justify-between gap-2 h-14 px-3.5">
          <button
            onClick={() => setMenuOpen(true)}
            aria-label="منو"
            className="w-10 h-10 flex items-center justify-center rounded-xl hover:bg-neutral-gray1 transition-colors shrink-0"
          >
            <MenuIcon className="text-neutral-gray8 w-5 h-5" />
          </button>

          <div className="min-w-0 flex-1 flex justify-center">
            {title ? (
              <span className="font-bold text-neutral-gray8 text-sm truncate">
                {title}
              </span>
            ) : (
              <Logo size="sm" />
            )}
          </div>

          <div className="shrink-0 flex items-center justify-end">
            {loggedIn ? (
              <Link
                href={isAdmin ? '/admin' : '/profile'}
                aria-label={isAdmin ? 'پنل مدیریت' : 'پروفایل کاربری'}
                className={clsx(
                  'relative w-9 h-9 rounded-full flex items-center justify-center border transition-all',
                  isProfilePage
                    ? 'bg-primary-blue text-white border-primary-blue shadow-sm'
                    : 'bg-primary-tint1 text-primary-blue border-primary-blue/30 hover:bg-primary-blue hover:text-white'
                )}
              >
                <UserIcon className="w-[18px] h-[18px]" />
                <span
                  className="absolute -bottom-0.5 -right-0.5 w-2.5 h-2.5 rounded-full bg-emerald-500 ring-2 ring-white"
                  aria-hidden="true"
                />
              </Link>
            ) : (
              <Link
                href="/login"
                className={clsx(
                  'inline-flex items-center gap-1 px-2.5 py-1.5 rounded-xl text-[11px] font-bold border whitespace-nowrap transition-colors',
                  isAuthPage
                    ? 'bg-primary-blue text-white border-primary-blue'
                    : 'bg-primary-tint1/60 text-primary-blue border-primary-blue/25 hover:bg-primary-tint1'
                )}
              >
                <span>ورود</span>
                <span className="opacity-50">|</span>
                <span>ثبت‌نام</span>
              </Link>
            )}
          </div>
        </div>
      </header>

      <MobileMenu open={menuOpen} onClose={() => setMenuOpen(false)} isLoggedIn={loggedIn} />
    </>
  );
}
