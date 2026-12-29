import type { Metadata } from 'next';
import { constructMetadata } from '@/lib/seo/metadata';

export const metadata: Metadata = constructMetadata({
  title: 'نتایج جستجوی هتل و اقامتگاه',
  description: 'مقایسه لحظه‌ای قیمت هتل‌ها و اقامتگاه‌ها در بیلیتیکو',
  path: '/hotel/results',
  noindex: true,
});

export default function HotelResultsLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return children;
}
