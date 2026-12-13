import type { Metadata } from 'next';
import PageLayout from '@/components/layout/PageLayout';
import TransportHeroSearch from '@/components/transport/TransportHeroSearch';
import TransportDestinationCards from '@/components/transport/TransportDestinationCards';
import PopularTransportRoutes from '@/components/transport/PopularTransportRoutes';
import AdvantagesSection from '@/components/home/AdvantagesSection';
import FAQSection from '@/components/home/FAQSection';
import BusSeoSection from '@/components/transport/BusSeoSection';
import { BUS_FAQS } from '@/lib/constants';
import { constructMetadata } from '@/lib/seo/metadata';
import {
  getBreadcrumbSchema,
  getFAQPageSchema,
  getTravelServiceSchema,
} from '@/lib/seo/structured-data';
import StructuredData from '@/components/seo/StructuredData';

export const metadata: Metadata = constructMetadata({
  title: 'خرید بلیط اتوبوس بین شهری VIP و ارزان | مقایسه زنده قیمت در بیلیتیکو',
  description:
    'جستجو و خرید آنلاین بلیط اتوبوس بین شهری VIP و معمولی در بیلیتیکو. مقایسه لحظه‌ای قیمت رویال سفر، همسفر، سیروسفر و ایران‌پیما برای مسیرهای تهران مشهد، اصفهان، شیراز و رشت.',
  path: '/bus',
  image: '/bus.webp',
  keywords: [
    'خرید بلیط اتوبوس',
    'رزرو بلیط اتوبوس',
    'بلیط اتوبوس بین شهری',
    'بلیط اتوبوس VIP',
    'بلیط اتوبوس ارزان',
    'بلیط اتوبوس تهران مشهد',
    'بلیط اتوبوس تهران اصفهان',
    'بلیط اتوبوس تهران شیراز',
    'بلیط اتوبوس تهران رشت',
    'مقایسه قیمت بلیط اتوبوس',
  ],
});

export default function BusPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: 'صفحه اصلی', item: '/' },
    { name: 'بلیط اتوبوس', item: '/bus' },
  ]);
  const busServiceSchema = getTravelServiceSchema(
    'خرید آنلاین بلیط اتوبوس بین شهری',
    'جستجو و مقایسه لحظه‌ای بلیط اتوبوس VIP و معمولی تمامی تعاونی‌های کشور با بهترین قیمت در بیلیتیکو.',
    '/bus'
  );
  const faqSchema = getFAQPageSchema(BUS_FAQS);

  return (
    <PageLayout mobileTitle="بلیط اتوبوس">
      <StructuredData data={breadcrumbs} />
      <StructuredData data={busServiceSchema} />
      <StructuredData data={faqSchema} />
      <TransportHeroSearch mode="bus" />
      <TransportDestinationCards mode="bus" />
      <PopularTransportRoutes mode="bus" />
      <AdvantagesSection />
      <FAQSection items={BUS_FAQS} title="سوالات متداول خرید بلیط اتوبوس" />
      <BusSeoSection />
    </PageLayout>
  );
}
