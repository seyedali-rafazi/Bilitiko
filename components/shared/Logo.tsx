import Link from 'next/link';
import BrandMark from '@/components/shared/BrandMark';

interface LogoProps {
  size?: 'sm' | 'md' | 'lg';
  showText?: boolean;
}

const sizes = {
  sm: {
    height: 'h-10',
    mark: 36,
  },
  md: {
    height: 'h-14 lg:h-16',
    mark: 46,
  },
  lg: {
    height: 'h-20',
    mark: 56,
  },
};

/**
 * Bilitiko orbital logo: airplane orbiting around the Persian wordmark "بیلیتیکو".
 */
export default function Logo({ size = 'md', showText = true }: LogoProps) {
  const s = sizes[size];

  if (!showText) {
    return (
      <Link href="/" className="inline-flex items-center group" aria-label="بیلیتیکو - صفحه اصلی">
        <BrandMark size={s.mark} className="transition-transform duration-300 group-hover:scale-105" />
      </Link>
    );
  }

  return (
    <Link
      href="/"
      className="inline-flex items-center group select-none"
      aria-label="بیلیتیکو - صفحه اصلی"
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src="/bilitiko-logo.jpg"
        alt="بیلیتیکو"
        className={`${s.height} w-auto object-contain mix-blend-multiply transition-transform duration-300 group-hover:scale-105`}
      />
    </Link>
  );
}
