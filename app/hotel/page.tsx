import type { Metadata } from 'next';
import PageLayout from '@/components/layout/PageLayout';
import HotelHeroSearch from '@/components/hotel/HotelHeroSearch';
import HotelDestinationCards from '@/components/hotel/HotelDestinationCards';
import PopularHotelCities from '@/components/hotel/PopularHotelCities';
import AdvantagesSection from '@/components/home/AdvantagesSection';
import FAQSection from '@/components/home/FAQSection';
import HotelSeoSection from '@/components/hotel/HotelSeoSection';
import { HOTEL_FAQS } from '@/lib/constants';
import { constructMetadata } from '@/lib/seo/metadata';
import {
  getBreadcrumbSchema,
  getFAQPageSchema,
  getTravelServiceSchema,
} from '@/lib/seo/structured-data';
import StructuredData from '@/components/seo/StructuredData';

export const metadata: Metadata = constructMetadata({
  title: 'رزرو آنلاین هتل، ویلا و اقامتگاه در سراسر ایران | مقایسه قیمت در بیلیتیکو',
  description:
    'جستجو و مقایسه زنده قیمت هتل، هتل‌آپارتمان، ویلا و اقامتگاه بوم‌گردی در بیلیتیکو. رزرو ارزان هتل‌های مشهد، کیش، تهران، شیراز، اصفهان، رشت و شمال با امتیاز مهمانان.',
  path: '/hotel',
  image: '/kish.webp',
  keywords: [
    'رزرو هتل',
    'رزرو آنلاین هتل',
    'هتل ارزان',
    'رزرو هتل مشهد',
    'رزرو هتل کیش',
    'رزرو هتل تهران',
    'رزرو هتل شیراز',
    'رزرو هتل اصفهان',
    'اجاره ویلا شمال',
    'رزرو اقامتگاه بومگردی',
  ],
});

export default function HotelPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: 'صفحه اصلی', item: '/' },
    { name: 'رزرو هتل', item: '/hotel' },
  ]);
  const hotelServiceSchema = getTravelServiceSchema(
    'رزرو آنلاین هتل و اقامتگاه',
    'جستجو و مقایسه لحظه‌ای قیمت هتل‌ها، هتل‌آپارتمان‌ها، ویلاها و اقامتگاه‌های سراسر ایران در بیلیتیکو.',
    '/hotel'
  );
  const faqSchema = getFAQPageSchema(HOTEL_FAQS);

  return (
    <PageLayout mobileTitle="رزرو هتل">
      <StructuredData data={breadcrumbs} />
      <StructuredData data={hotelServiceSchema} />
      <StructuredData data={faqSchema} />
      <HotelHeroSearch />
      <HotelDestinationCards />
      <PopularHotelCities />
      <AdvantagesSection />
      <FAQSection items={HOTEL_FAQS} title="سوالات متداول رزرو هتل و اقامتگاه" />
      <HotelSeoSection />
    </PageLayout>
  );
}
