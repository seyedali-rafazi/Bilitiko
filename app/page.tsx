import type { Metadata } from 'next';
import PageLayout from '@/components/layout/PageLayout';
import FlightHeroSearch from '@/components/home/FlightHeroSearch';
import SearchHistory from '@/components/home/SearchHistory';
import DestinationCards from '@/components/home/DestinationCards';
import PopularFlights from '@/components/home/PopularFlights';
import AdvantagesSection from '@/components/home/AdvantagesSection';
import FAQSection from '@/components/home/FAQSection';
import HomeSeoSection from '@/components/home/HomeSeoSection';
import { FAQS } from '@/lib/constants';
import { constructMetadata } from '@/lib/seo/metadata';
import {
  getFAQPageSchema,
  getTravelServiceSchema,
} from '@/lib/seo/structured-data';
import StructuredData from '@/components/seo/StructuredData';

export const metadata: Metadata = constructMetadata({
  title: 'خرید بلیط هواپیما داخلی و خارجی، قطار، اتوبوس و رزرو هتل | بیلیتیکو',
  description:
    'جستجو و مقایسه آنلاین بلیط هواپیما داخلی و خارجی، بلیط قطار، اتوبوس و رزرو هتل در بیلیتیکو. خرید سریع پروازهای تهران مشهد، تهران کیش، استانبول و دبی با تقویم قیمتی.',
  path: '/',
  keywords: [
    'خرید بلیط هواپیما',
    'بلیط هواپیما داخلی',
    'بلیط هواپیما خارجی',
    'بلیط هواپیما تهران مشهد',
    'بلیط هواپیما تهران کیش',
    'بلیط هواپیما تهران استانبول',
    'بلیط هواپیما تهران دبی',
    'مقایسه قیمت بلیط هواپیما',
    'رزرو آنلاین پرواز',
  ],
});

export default function Home() {
  const faqSchema = getFAQPageSchema(FAQS);
  const flightServiceSchema = getTravelServiceSchema(
    'خرید آنلاین بلیط هواپیما داخلی و خارجی',
    'جستجو و مقایسه لحظه‌ای بلیط پروازهای داخلی و خارجی تمامی ایرلاین‌ها در بیلیتیکو',
    '/'
  );

  return (
    <PageLayout>
      <StructuredData data={faqSchema} />
      <StructuredData data={flightServiceSchema} />
      <FlightHeroSearch />
      <SearchHistory />
      <DestinationCards />
      <PopularFlights />
      <AdvantagesSection />
      <FAQSection />
      <HomeSeoSection />
    </PageLayout>
  );
}
