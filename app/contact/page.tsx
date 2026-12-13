import type { Metadata } from 'next';
import ContactClient from './ContactClient';
import { constructMetadata } from '@/lib/seo/metadata';
import { getBreadcrumbSchema, getOrganizationSchema } from '@/lib/seo/structured-data';
import StructuredData from '@/components/seo/StructuredData';

export const metadata: Metadata = constructMetadata({
  title: 'تماس با ما | پشتیبانی آنلاین بیلیتیکو',
  description: 'ثبت تیکت پشتیبانی و ارتباط مستقیم با تیم پشتیبانی بیلیتیکو برای پاسخ به سوالات، پیشنهادات و گزارش مشکلات.',
  path: '/contact',
  keywords: ['تماس با بیلیتیکو', 'پشتیبانی بیلیتیکو', 'ثبت تیکت بیلیتیکو'],
});

export default function ContactPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: 'صفحه اصلی', item: '/' },
    { name: 'تماس با ما', item: '/contact' },
  ]);
  const organizationSchema = getOrganizationSchema();

  return (
    <>
      <StructuredData data={breadcrumbs} />
      <StructuredData data={organizationSchema} />
      <ContactClient />
    </>
  );
}
