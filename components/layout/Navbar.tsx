'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  UserIcon,
  PlaneIcon,
  BusIcon,
  TrainIcon,
  HotelIcon,
  HeadsetIcon,
  QuestionCircleIcon,
  ShieldIcon,
  type BilitikoIcon,
} from '@/components/icons/BilitikoIcons';
import clsx from 'clsx';
import Logo from '@/components/shared/Logo';
import Button from '@/components/ui/Button';
import { NAV_LINKS } from '@/lib/constants';
import { useAuth } from '@/hooks/useAuth';
import { getUserDisplayName } from '@/lib/session';

const NAV_ICONS: Record<string, BilitikoIcon> = {
  '/': PlaneIcon,
  '/bus': BusIcon,
  '/train': TrainIcon,
  '/hotel': HotelIcon,
  '/about': QuestionCircleIcon,
};

export default function Navbar() {
  const pathname = usePathname();
  const { ready, isLoggedIn, isAdmin, user } = useAuth();

  const isActive = (href: string) => {
    if (href === '/') return pathname === '/' || pathname.startsWith('/flights');
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="bg-white/95 backdrop-blur-md border-b border-neutral-gray2/80 sticky top-0 z-50 shadow-[0_1px_10px_rgba(15,23,42,0.04)]">
      <div className="container mx-auto px-4 max-w-[1224px]">
        <div className="flex items-center justify-between h-16 lg:h-[68px] gap-4">
          {/* Brand + Primary Navigation */}
          <div className="flex items-center gap-6 lg:gap-8 min-w-0">
            <Logo size="md" />

            <span className="hidden lg:block h-6 w-px bg-neutral-gray2" aria-hidden="true" />

            <nav aria-label="منوی اصلی" className="hidden lg:flex items-center gap-2">
              {NAV_LINKS.map((link) => {
                const active = isActive(link.href);
                const Icon = NAV_ICONS[link.href];
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={clsx(
                      'group relative inline-flex items-center gap-2 px-3 py-2.5 text-sm transition-colors whitespace-nowrap',
                      active
                        ? 'text-primary-blue font-bold'
                        : 'text-neutral-gray7 font-medium hover:text-primary-blue'
                    )}
                  >
                    {Icon && (
                      <Icon
                        className={clsx(
                          'w-4 h-4 shrink-0 transition-colors',
                          active ? 'text-primary-blue' : 'text-neutral-gray5 group-hover:text-primary-blue'
                        )}
                      />
                    )}
                    <span>{link.label}</span>
                    <span
                      aria-hidden="true"
                      className={clsx(
                        'absolute bottom-0 inset-x-2 h-[2.5px] rounded-full bg-primary-blue transition-all duration-200',
                        active
                          ? 'opacity-100 scale-x-100'
                          : 'opacity-0 scale-x-0 group-hover:opacity-60 group-hover:scale-x-100'
                      )}
                    />
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* Actions: Support + Auth */}
          <div className="flex items-center gap-2.5 lg:gap-3 shrink-0">
            <Link
              href="/contact"
              className={clsx(
                'group relative hidden xl:inline-flex items-center gap-1.5 px-2.5 py-2 text-xs font-medium transition-colors',
                pathname === '/contact'
                  ? 'text-primary-blue font-semibold'
                  : 'text-neutral-gray7 hover:text-primary-blue'
              )}
            >
              <HeadsetIcon className="w-4 h-4 text-primary-blue/80" />
              <span>پشتیبانی</span>
              <span
                aria-hidden="true"
                className={clsx(
                  'absolute bottom-0 inset-x-2 h-[2px] rounded-full bg-primary-blue transition-all duration-200',
                  pathname === '/contact'
                    ? 'opacity-100 scale-x-100'
                    : 'opacity-0 scale-x-0 group-hover:opacity-60 group-hover:scale-x-100'
                )}
              />
            </Link>

            {ready && isLoggedIn && isAdmin && (
              <Link href="/admin">
                <Button
                  size="sm"
                  variant="outline"
                  className="h-9 lg:h-10 px-3 rounded-xl gap-1.5 text-xs lg:text-sm border-[#B68D4C]/40 text-[#8F6A2E] bg-[#FDF9F0] hover:bg-[#F7EFE0]"
                >
                  <ShieldIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">پنل مدیریت</span>
                </Button>
              </Link>
            )}

            {ready && isLoggedIn ? (
              <Link href="/profile">
                <Button
                  size="sm"
                  variant="outline"
                  className="h-9 lg:h-10 px-3.5 rounded-xl gap-2 text-xs lg:text-sm"
                >
                  <UserIcon className="w-4 h-4" />
                  <span className="hidden sm:inline max-w-[120px] truncate">
                    {getUserDisplayName(user)}
                  </span>
                  <span className="sm:hidden">پروفایل</span>
                </Button>
              </Link>
            ) : (
              <Link href="/login">
                <Button
                  size="sm"
                  className="h-9 lg:h-10 px-4 rounded-xl gap-2 text-xs lg:text-sm shadow-sm"
                >
                  <UserIcon className="w-4 h-4" />
                  <span className="hidden sm:inline">ورود / ثبت نام</span>
                  <span className="sm:hidden">ورود</span>
                </Button>
              </Link>
            )}
          </div>
        </div>
      </div>
    </header>
  );
}
