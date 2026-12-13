import type { Metadata } from 'next';
import PageLayout from '@/components/layout/PageLayout';
import TransportHeroSearch from '@/components/transport/TransportHeroSearch';
import TransportDestinationCards from '@/components/transport/TransportDestinationCards';
import PopularTransportRoutes from '@/components/transport/PopularTransportRoutes';
import AdvantagesSection from '@/components/home/AdvantagesSection';
import FAQSection from '@/components/home/FAQSection';
import TrainSeoSection from '@/components/transport/TrainSeoSection';
import { TRAIN_FAQS } from '@/lib/constants';
import { constructMetadata } from '@/lib/seo/metadata';
import {
  getBreadcrumbSchema,
  getFAQPageSchema,
  getTravelServiceSchema,
} from '@/lib/seo/structured-data';
import StructuredData from '@/components/seo/StructuredData';

export const metadata: Metadata = constructMetadata({
  title: 'خرید بلیط قطار رجا، فدک و نورالرضا | رزرو آنلاین بلیط قطار در بیلیتیکو',
  description:
    'جستجو و مقایسه آنلاین بلیط قطار داخلی در بیلیتیکو. مشاهده ظرفیت لحظه‌ای و قیمت قطارهای ۵ ستاره فدک، رجا، نورالرضا و قطارهای اقتصادی تهران مشهد، شیراز، اصفهان و تبریز.',
  path: '/train',
  image: '/train.webp',
  keywords: [
    'خرید بلیط قطار',
    'رزرو بلیط قطار',
    'بلیط قطار رجا',
    'بلیط قطار فدک',
    'بلیط قطار نورالرضا',
    'بلیط قطار تهران مشهد',
    'بلیط قطار تهران شیراز',
    'بلیط قطار تهران تبریز',
    'پیش فروش بلیط قطار',
    'بلیط قطار ارزان',
  ],
});

export default function TrainPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: 'صفحه اصلی', item: '/' },
    { name: 'بلیط قطار', item: '/train' },
  ]);
  const trainServiceSchema = getTravelServiceSchema(
    'خرید آنلاین بلیط قطار داخلی',
    'جستجو و مقایسه لحظه‌ای بلیط قطار از تمامی شرکت‌های ریلی مانند رجا، فدک و نورالرضا در بیلیتیکو.',
    '/train'
  );
  const faqSchema = getFAQPageSchema(TRAIN_FAQS);

  return (
    <PageLayout mobileTitle="خرید بلیط قطار">
      <StructuredData data={breadcrumbs} />
      <StructuredData data={trainServiceSchema} />
      <StructuredData data={faqSchema} />
      <TransportHeroSearch mode="train" />
      <TransportDestinationCards mode="train" />
      <PopularTransportRoutes mode="train" />
      <AdvantagesSection />
      <FAQSection items={TRAIN_FAQS} title="سوالات متداول خرید بلیط قطار" />
      <TrainSeoSection />
    </PageLayout>
  );
}
