'use client';

import { ReactNode, useEffect } from 'react';
import { CloseIcon } from '@/components/icons/BilitikoIcons';
import { cn } from '@/lib/utils';

const OPEN_MS = 340;
const CLOSE_MS = 280;

interface BottomSheetProps {
  open: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
}

export default function BottomSheet({ open, onClose, title, children }: BottomSheetProps) {
  useEffect(() => {
    if (!open) return;
    const isDesktop = window.matchMedia('(min-width: 1024px)').matches;
    if (!isDesktop) {
      document.body.style.overflow = 'hidden';
    }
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
        'fixed inset-0 z-[100] lg:hidden transition-[visibility]',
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
          'absolute bottom-0 left-0 right-0 bg-white rounded-t-2xl max-h-[90vh] flex flex-col will-change-transform',
          open ? 'translate-y-0' : 'translate-y-full'
        )}
        style={{
          transition: `transform ${open ? OPEN_MS : CLOSE_MS}ms ${
            open ? 'cubic-bezier(0.22, 1, 0.36, 1)' : 'cubic-bezier(0.4, 0, 0.2, 1)'
          }`,
        }}
      >
        <div className="flex justify-center pt-3 pb-2 shrink-0">
          <div className="w-10 h-1 bg-neutral-gray3 rounded-full" />
        </div>
        {title && (
          <div className="flex items-center justify-between px-4 pb-3 border-b border-neutral-gray2 shrink-0">
            <h3 className="font-bold text-neutral-gray8">{title}</h3>
            <button
              type="button"
              onClick={onClose}
              aria-label="بستن"
              className="p-1.5 -m-1.5 rounded-lg text-neutral-gray6 hover:text-neutral-gray8 hover:bg-neutral-gray1 transition-colors"
            >
              <CloseIcon className="w-5 h-5" />
            </button>
          </div>
        )}
        <div className="p-4 overflow-y-auto flex-1">{children}</div>
      </div>
    </div>
  );
}
