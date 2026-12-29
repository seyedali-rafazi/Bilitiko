'use client';

import { useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { CloseIcon, SignOutIcon } from '@/components/icons/BilitikoIcons';
import Logo from '@/components/shared/Logo';
import { MOBILE_MENU_LOGGED_OUT, MOBILE_MENU_LOGGED_IN } from '@/lib/mobile-nav';
import { useAuth } from '@/hooks/useAuth';
import { cn } from '@/lib/utils';

const OPEN_MS = 340;
const CLOSE_MS = 280;

interface MobileMenuProps {
  open: boolean;
  onClose: () => void;
  isLoggedIn?: boolean;
}

export default function MobileMenu({ open, onClose, isLoggedIn = false }: MobileMenuProps) {
  const pathname = usePathname();
  const { isAdmin, logout } = useAuth();
  const links = isLoggedIn ? MOBILE_MENU_LOGGED_IN : MOBILE_MENU_LOGGED_OUT;

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [open, onClose]);

  return (
    <div
      className={cn(
        'fixed inset-0 z-[90] lg:hidden transition-[visibility]',
        open ? 'visible pointer-events-auto' : 'invisible pointer-events-none'
      )}
      style={{
        transitionDelay: open ? '0ms' : `${CLOSE_MS}ms`,
      }}
      aria-hidden={!open}
    >
      <div
        className={cn(
          'absolute inset-0 bg-black/40 transition-opacity ease-out will-change-[opacity]',
          open ? 'opacity-100' : 'opacity-0'
        )}
        style={{
          transitionDuration: open ? `${OPEN_MS}ms` : `${CLOSE_MS}ms`,
        }}
        onClick={onClose}
      />
      <div
        className={cn(
          'absolute top-0 right-0 h-full w-[280px] max-w-[85vw] bg-white shadow-xl flex flex-col will-change-transform',
          open ? 'translate-x-0' : 'translate-x-full'
        )}
        style={{
          transition: `transform ${open ? OPEN_MS : CLOSE_MS}ms ${
            open ? 'cubic-bezier(0.22, 1, 0.36, 1)' : 'cubic-bezier(0.4, 0, 0.2, 1)'
          }`,
        }}
      >
        <div className="flex items-center justify-between p-4 border-b border-neutral-gray2 shrink-0">
          <button onClick={onClose} aria-label="بستن">
            <CloseIcon className="text-neutral-gray7 w-5 h-5" />
          </button>
          <Logo size="sm" />
        </div>

        <nav className="p-4 space-y-1 flex-1 overflow-y-auto">
          {isLoggedIn && isAdmin && (
            <Link
              href="/admin"
              onClick={onClose}
              className={cn(
                'block px-4 py-3 rounded-lg text-base font-bold transition-colors',
                pathname.startsWith('/admin')
                  ? 'bg-[#F7EFE0] text-[#8F6A2E]'
                  : 'bg-[#FDF9F0] text-[#8F6A2E] hover:bg-[#F7EFE0]'
              )}
            >
              پنل مدیریت
            </Link>
          )}
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={onClose}
              className={cn(
                'block px-4 py-3 rounded-lg text-base transition-colors',
                pathname === link.href
                  ? 'bg-primary-tint1 text-primary-blue font-bold'
                  : 'text-neutral-gray8 hover:bg-neutral-gray1'
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {isLoggedIn && (
          <div className="p-4 border-t border-neutral-gray2 shrink-0">
            <button
              type="button"
              onClick={() => {
                onClose();
                void logout();
              }}
              className="w-full flex items-center gap-2 text-status-error px-4 py-3 rounded-lg hover:bg-red-50 transition-colors"
            >
              <SignOutIcon className="w-4 h-4" />
              <span>خروج از حساب</span>
            </button>
          </div>
        )}

      </div>
    </div>
  );
}
