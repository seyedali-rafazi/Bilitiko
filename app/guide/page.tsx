import type { Metadata } from 'next';
import Link from 'next/link';
import PageLayout from '@/components/layout/PageLayout';
import Hero from '@/components/layout/Hero';
import { BANNER_IMAGES } from '@/lib/constants';
import { constructMetadata } from '@/lib/seo/metadata';
import { getBreadcrumbSchema } from '@/lib/seo/structured-data';
import StructuredData from '@/components/seo/StructuredData';

export const metadata: Metadata = constructMetadata({
  title: 'راهنمای استفاده از بیلیتیکو | مقایسه و پیدا کردن بهترین آفرها از چند سایت',
  description:
    'بیلیتیکو به‌صورت هم‌زمان چندین سایت معتبر فروش بلیط هواپیما، قطار، اتوبوس و رزرو هتل را جستجو می‌کند و بهترین آفرها و کمترین قیمت‌ها را یکجا به شما نشان می‌دهد.',
  path: '/guide',
  image: BANNER_IMAGES.guide,
  keywords: [
    'راهنمای بیلیتیکو',
    'مقایسه قیمت بلیط',
    'بهترین آفر بلیط هواپیما',
    'جستجوگر بلیط',
  ],
});

const steps = [
  {
    number: '۰۱',
    title: 'جستجوی مسیر یا اقامتگاه',
    desc: 'مبدا، مقصد و تاریخ سفر خود را در بخش پرواز، قطار، اتوبوس یا هتل وارد کنید.',
  },
  {
    number: '۰۲',
    title: 'جستجوی هم‌زمان در چند سایت',
    desc: 'بیلیتیکو در همان لحظه چندین سایت معتبر گردشگری را بررسی می‌کند تا مجبور نباشید هر سایت را جداگانه چک کنید.',
  },
  {
    number: '۰۳',
    title: 'مقایسه و پیدا کردن بهترین آفر',
    desc: 'تمام نتایج به‌صورت شفاف کنار هم نمایش داده می‌شوند؛ می‌توانید بر اساس کمترین قیمت، ساعت حرکت یا امکانات فیلتر کنید.',
  },
  {
    number: '۰۴',
    title: 'انتقال برای تکمیل خرید',
    desc: 'پس از انتخاب مناسب‌ترین آفر، مستقیم به صفحه خرید در سایت ارائه‌دهنده هدایت می‌شوید تا رزرو را نهایی کنید.',
  },
];

const notes = [
  {
    title: 'بدون کارمزد اضافه',
    text: 'بیلیتیکو هیچ هزینه اضافه‌ای روی قیمت بلیط یا هتل اعمال نمی‌کند؛ قیمتی که می‌بینید مستقیم از سایت ارائه‌دهنده دریافت می‌شود.',
  },
  {
    title: 'به‌روزرسانی لحظه‌ای قیمت‌ها',
    text: 'نرخ‌ها و ظرفیت‌ها به‌صورت زنده از چند سایت استخراج می‌شوند، اما در زمان‌های پرتقاضا ممکن است قیمت تا لحظه پرداخت در سایت مقصد تغییر کند.',
  },
  {
    title: 'پشتیبانی و قوانین استرداد',
    text: 'از آنجا که خرید نهایی در سایت ارائه‌دهنده انجام می‌شود، قوانین کنسلی، تغییر تاریخ و پیگیری بلیط تابع شرایط همان سایت و ایرلاین یا شرکت حمل‌ونقل است.',
  },
  {
    title: 'پیدا کردن ارزان‌ترین زمان سفر',
    text: 'اگر تاریخ سفرتان انعطاف‌پذیر است، یک تا دو روز قبل و بعد را نیز جستجو کنید تا اختلاف نرخ‌ها در سایت‌های مختلف را بهتر ببینید.',
  },
];

const quickLinks = [
  { label: 'جستجوی بلیط هواپیما', href: '/' },
  { label: 'جستجوی بلیط قطار', href: '/train' },
  { label: 'جستجوی بلیط اتوبوس', href: '/bus' },
  { label: 'مقایسه قیمت هتل', href: '/hotel' },
];

export default function GuidePage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: 'صفحه اصلی', item: '/' },
    { name: 'راهنمای استفاده', item: '/guide' },
  ]);

  return (
    <PageLayout mobileTitle="راهنمای استفاده">
      <StructuredData data={breadcrumbs} />
      <Hero
        title="راهنمای استفاده از بیلیتیکو"
        subtitle="چطور بهترین آفرهای سفر را از میان چند سایت معتبر پیدا می‌کنیم"
        backgroundImage={BANNER_IMAGES.guide}
        height="h-[190px] lg:h-[310px]"
        variant="illustrated"
      />

      <div className="container mx-auto px-4 py-10 lg:py-14 max-w-[1224px] space-y-10 lg:space-y-12">
        {/* Intro */}
        <section className="bg-white border border-neutral-gray2 rounded-2xl p-6 lg:p-8">
          <h2 className="text-lg lg:text-xl font-bold text-neutral-gray9 mb-3">
            بیلیتیکو چطور کار می‌کند؟
          </h2>
          <p className="text-sm lg:text-base text-neutral-gray7 leading-8 max-w-4xl">
            به‌جای اینکه برای پیدا کردن ارزان‌ترین بلیط یا هتل، چندین سایت مختلف را
            جداگانه باز کنید و قیمت‌ها را یکی‌یکی مقایسه کنید، بیلیتیکو این کار را به‌صورت
            خودکار برای شما انجام می‌دهد. کافی است یک بار جستجو کنید تا موتور جستجوی
            بیلیتیکو در لحظه پیشنهادهای چندین سایت معتبر را بررسی کرده و بهترین آفرها را
            یکجا، شفاف و قابل مقایسه در اختیارتان قرار دهد.
          </p>
        </section>

        {/* Steps */}
        <section>
          <h2 className="text-lg lg:text-xl font-bold text-neutral-gray9 mb-5">
            مراحل پیدا کردن بهترین آفر
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-gray2 border border-neutral-gray2 rounded-2xl overflow-hidden">
            {steps.map((item) => (
              <div key={item.number} className="bg-white p-6 flex flex-col">
                <span className="text-2xl font-extrabold text-primary-blue/80 tracking-tight mb-3">
                  {item.number}
                </span>
                <h3 className="text-[15px] font-bold text-neutral-gray9 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs lg:text-sm text-neutral-gray6 leading-6">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Important Notes */}
        <section className="bg-white border border-neutral-gray2 rounded-2xl p-6 lg:p-8">
          <h2 className="text-lg lg:text-xl font-bold text-neutral-gray9 mb-5">
            نکاتی که بهتر است بدانید
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {notes.map((note) => (
              <div
                key={note.title}
                className="border-r-2 border-primary-blue/60 pr-4"
              >
                <h3 className="text-sm lg:text-[15px] font-bold text-neutral-gray9 mb-1.5">
                  {note.title}
                </h3>
                <p className="text-xs lg:text-sm text-neutral-gray6 leading-6">
                  {note.text}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Quick links */}
        <section className="flex flex-wrap items-center justify-between gap-4 border-t border-neutral-gray2 pt-8">
          <p className="text-sm font-medium text-neutral-gray7">
            آماده مقایسه قیمت‌ها هستید؟
          </p>
          <div className="flex flex-wrap items-center gap-2.5">
            {quickLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="px-4 py-2 text-xs lg:text-sm font-medium text-neutral-gray8 bg-white border border-neutral-gray3 rounded-xl hover:border-primary-blue hover:text-primary-blue transition-colors"
              >
                {link.label}
              </Link>
            ))}
          </div>
        </section>
      </div>
    </PageLayout>
  );
}
