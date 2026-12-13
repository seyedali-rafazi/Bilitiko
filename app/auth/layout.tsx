import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = constructMetadata({
  title: 'احراز هویت',
  description: 'تکمیل فرآیند ورود به حساب کاربری بیلیتیکو',
  noindex: true,
});

export default function AuthLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
