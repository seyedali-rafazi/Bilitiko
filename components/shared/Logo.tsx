import Link from 'next/link';
import BrandMark from '@/components/shared/BrandMark';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
}

const sizes = {
  sm: {
    height: 'h-9',
    mark: 36,
  },
  md: {
    height: 'h-11 lg:h-12',
    mark: 46,
  },
  lg: {
    height: 'h-16',
    mark: 56,
  },
};

/**
 * Bilitiko orbital logo: airplane orbiting around the Persian wordmark "بیلیتیکو".
 */
export default function Logo({ size = 'md', showText = true, className = '' }: LogoProps) {
  const s = sizes[size];

  if (!showText) {
    return (
      <Link href="/" className={`inline-flex items-center group ${className}`} aria-label="بیلیتیکو - صفحه اصلی">
        <BrandMark size={s.mark} className="transition-transform duration-300 group-hover:scale-105" />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className={`inline-flex items-center group select-none shrink-0 ${className}`}
      aria-label="بیلیتیکو - صفحه اصلی"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/bilitiko-logo.png"
        alt="بیلیتیکو"
        className={`${s.height} w-auto object-contain transition-transform duration-300 group-hover:scale-105`}
      />
    </Link>
  );
}
