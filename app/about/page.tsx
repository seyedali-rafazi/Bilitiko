import type { Metadata } from 'next';
import Link from 'next/link';
import PageLayout from '@/components/layout/PageLayout';
import Hero from '@/components/layout/Hero';
import Card from '@/components/ui/Card';
import FAQSection from '@/components/home/FAQSection';
import {
  PlaneIcon,
  BusIcon,
  TrainIcon,
  HotelIcon,
  ArrowLeftIcon,
  CreditCardIcon,
  HeadsetIcon,
  GlobeIcon,
  SmartphoneIcon,
} from '@/components/icons/BilitikoIcons';
import { BANNER_IMAGES } from '@/lib/constants';
import { constructMetadata } from '@/lib/seo/metadata';
import { siteConfig } from '@/lib/seo/site-config';
import {
  getBreadcrumbSchema,
  getFAQPageSchema,
  getOrganizationSchema,
} from '@/lib/seo/structured-data';
import StructuredData from '@/components/seo/StructuredData';
import type { FAQ } from '@/lib/types';

export const metadata: Metadata = constructMetadata({
  title: 'درباره بیلیتیکو | سامانه هوشمند جستجو و مقایسه بلیط هواپیما، قطار، اتوبوس و هتل',
  description:
    'آشنایی کامل با بیلیتیکو؛ موتور جستجو و مقایسه لحظه‌ای قیمت بلیط هواپیما داخلی و خارجی، بلیط قطار رجا و فدک، بلیط اتوبوس VIP و رزرو آنلاین هتل و اقامتگاه در سراسر ایران.',
  path: '/about',
  keywords: [
    'درباره بیلیتیکو',
    'بیلیتیکو چیست',
    'سامانه مقایسه قیمت بلیط',
    'خرید بلیط هواپیما بیلیتیکو',
    'رزرو آنلاین هتل بیلیتیکو',
    'بلیط قطار بیلیتیکو',
    'بلیط اتوبوس بیلیتیکو',
    'موتور جستجوی سفر ایران',
  ],
});

const ABOUT_FAQS: FAQ[] = [
  {
    question: 'بیلیتیکو چیست و چه خدماتی ارائه می‌دهد؟',
    answer:
      'بیلیتیکو یک سامانه هوشمند جستجو و مقایسه آنلاین خدمات سفر در ایران است که امکان بررسی لحظه‌ای قیمت و ظرفیت بلیط هواپیما داخلی و خارجی، بلیط اتوبوس بین‌شهری، بلیط قطار و رزرو هتل و اقامتگاه را به‌صورت یکپارچه در اختیار مسافران قرار می‌دهد.',
  },
  {
    question: 'قیمت‌های نمایش داده‌شده در بیلیتیکو چگونه به‌روزرسانی می‌شوند؟',
    answer:
      'تمامی قیمت‌ها، ظرفیت‌ها و ساعات حرکت در بیلیتیکو به‌صورت زنده (Real-Time) از مراجع و ارائه‌دهندگان معتبر گردشگری استخراج و مقایسه می‌شوند تا کاربران همیشه واقعی‌ترین و ارزان‌ترین نرخ لحظه را مشاهده کنند.',
  },
  {
    question: 'آیا استفاده از موتور جستجوی بیلیتیکو هزینه اضافی دارد؟',
    answer:
      'خیر؛ جستجو و مقایسه قیمت پروازها، قطارها، اتوبوس‌ها و هتل‌ها در بیلیتیکو کاملاً رایگان و بدون هیچ‌گونه کارمزد پنهان است و قیمت‌ها با شفافیت کامل نمایش داده می‌شوند.',
  },
  {
    question: 'چگونه می‌توانم با پشتیبانی بیلیتیکو در ارتباط باشم؟',
    answer:
      'تیم پشتیبانی بیلیتیکو همه‌روزه از طریق صفحه تماس با ما، ایمیل support@bilito.ir و شماره تماس ۰۲۱-۴۰۴۵ آماده راهنمایی و پاسخگویی به سوالات مسافران است.',
  },
];

const CORE_SERVICES = [
  {
    title: 'بلیط هواپیما داخلی و خارجی',
    desc: 'مقایسه لحظه‌ای پروازهای سیستمی و چارتری تمامی ایرلاین‌های داخلی و بین‌المللی با تقویم قیمتی روزانه و فیلتر ساعت و ایرلاین.',
    href: '/',
    cta: 'جستجوی پرواز',
    icon: PlaneIcon,
    accent: 'text-primary-blue bg-primary-tint1',
  },
  {
    title: 'بلیط اتوبوس بین‌شهری VIP',
    desc: 'بررسی زنده سرویس‌های اتوبوس VIP تخت‌شو و معمولی از تعاونی‌های معتبر رویال سفر، همسفر، سیروسفر و ایران‌پیما.',
    href: '/bus',
    cta: 'جستجوی اتوبوس',
    icon: BusIcon,
    accent: 'text-emerald-600 bg-emerald-50',
  },
  {
    title: 'بلیط قطار رجا، فدک و نورالرضا',
    desc: 'مشاهده ظرفیت زنده قطارهای ۵ ستاره فدک، رجا، نورالرضا و قطارهای اقتصادی در پرترددترین خطوط ریلی کشور.',
    href: '/train',
    cta: 'جستجوی قطار',
    icon: TrainIcon,
    accent: 'text-amber-600 bg-amber-50',
  },
  {
    title: 'رزرو آنلاین هتل، ویلا و بوم‌گردی',
    desc: 'مقایسه قیمت لحظه‌ای هتل‌های ۵ ستاره، هتل‌آپارتمان‌ها، ویلاهای شمال و اقامتگاه‌های سنتی با امتیاز واقعی مهمانان.',
    href: '/hotel',
    cta: 'جستجوی هتل',
    icon: HotelIcon,
    accent: 'text-sky-600 bg-sky-50',
  },
];

const BRAND_VALUES = [
  {
    title: 'شفافیت کامل و کمترین نرخ',
    desc: 'مقایسه زنده قیمت‌ها از منابع معتبر بدون هیچ هزینه پنهان، تا همیشه اقتصادی‌ترین گزینه سفر را انتخاب کنید.',
    icon: CreditCardIcon,
  },
  {
    title: 'پوشش جامع داخلی و خارجی',
    desc: 'از پروازهای پرتردد تهران مشهد و استانبول تا مسیرهای ریلی، جاده‌ای و صدها هتل در سراسر ایران.',
    icon: GlobeIcon,
  },
  {
    title: 'تجربه سریع و یکپارچه',
    desc: 'طراحی سبک، ریسپانسیو و ساده در موبایل و دسکتاپ با تقویم قیمتی و فیلترهای دقیق برای تصمیم‌گیری سریع.',
    icon: SmartphoneIcon,
  },
  {
    title: 'همراهی و پاسخگویی ۲۴ ساعته',
    desc: 'ارائه راهنمای کامل خرید، قوانین شفاف استرداد و پشتیبانی همیشگی برای آسودگی خیال در تمام مراحل سفر.',
    icon: HeadsetIcon,
  },
];

const STATS = [
  { value: '۴ خدمت جامع', label: 'هواپیما، اتوبوس، قطار و هتل در یک پلتفرم' },
  { value: 'مقایسه زنده', label: 'استخراج لحظه‌ای قیمت و ظرفیت واقعی' },
  { value: '۱۰۰٪ شفاف', label: 'بدون هزینه پنهان و با تقویم قیمتی' },
  { value: '۲۴ ساعته', label: 'دسترسی آنلاین در ۷ روز هفته' },
];

export default function AboutPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: 'صفحه اصلی', item: '/' },
    { name: 'درباره ما', item: '/about' },
  ]);
  const organizationSchema = getOrganizationSchema();
  const faqSchema = getFAQPageSchema(ABOUT_FAQS);
  const aboutPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'AboutPage',
    name: 'درباره بیلیتیکو',
    url: `${siteConfig.domain}/about`,
    description:
      'آشنایی با بیلیتیکو، سامانه هوشمند جستجو و مقایسه آنلاین بلیط هواپیما، اتوبوس، قطار و رزرو هتل در ایران.',
    inLanguage: 'fa-IR',
    mainEntity: {
      '@id': `${siteConfig.domain}/#organization`,
    },
  };

  return (
    <PageLayout mobileTitle="درباره ما">
      <StructuredData data={breadcrumbs} />
      <StructuredData data={organizationSchema} />
      <StructuredData data={aboutPageSchema} />
      <StructuredData data={faqSchema} />

      <Hero
        title="درباره بیلیتیکو؛ سامانه هوشمند مقایسه و رزرو سفر"
        subtitle="جستجوی لحظه‌ای بلیط هواپیما، اتوبوس، قطار و رزرو هتل با شفاف‌ترین قیمت در سراسر ایران"
        backgroundImage={BANNER_IMAGES.flightDomestic}
        height="h-[190px] lg:h-[310px]"
        variant="illustrated"
      />

      <div className="container mx-auto px-4 py-10 lg:py-14 max-w-[1224px] space-y-14">
        {/* Trust Metrics */}
        <section aria-label="آمار و ویژگی‌های کلیدی بیلیتیکو">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 lg:gap-6">
            {STATS.map((stat) => (
              <div
                key={stat.value}
                className="bg-white border border-neutral-gray2 rounded-2xl p-5 lg:p-6 text-center shadow-[0_2px_10px_rgba(15,23,42,0.03)]"
              >
                <div className="text-lg lg:text-2xl font-bold text-primary-blue mb-1.5">
                  {stat.value}
                </div>
                <p className="text-xs lg:text-sm text-neutral-gray6 leading-relaxed">
                  {stat.label}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Core Services */}
        <section aria-labelledby="about-services-heading">
          <div className="mb-6 lg:mb-8">
            <h2
              id="about-services-heading"
              className="text-xl lg:text-2xl font-bold text-neutral-gray9"
            >
              خدمات آنلاین سفر در بیلیتیکو
            </h2>
            <p className="text-sm text-neutral-gray6 mt-1.5">
              تمام نیازهای برنامه‌ریزی سفر داخلی و خارجی شما در یک سامانه سریع و یکپارچه
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 lg:gap-6">
            {CORE_SERVICES.map((service) => (
              <Link key={service.href} href={service.href} className="group block">
                <Card hover padding="lg" className="h-full flex flex-col justify-between">
                  <div>
                    <div
                      className={`w-12 h-12 rounded-2xl ${service.accent} flex items-center justify-center mb-4`}
                    >
                      <service.icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-lg font-bold text-neutral-gray9 mb-2 group-hover:text-primary-blue transition-colors">
                      {service.title}
                    </h3>
                    <p className="text-sm text-neutral-gray6 leading-7">
                      {service.desc}
                    </p>
                  </div>
                  <div className="mt-5 pt-3 border-t border-neutral-gray2 flex items-center justify-between text-xs lg:text-sm font-semibold text-primary-blue">
                    <span>{service.cta}</span>
                    <ArrowLeftIcon className="w-4 h-4 transition-transform group-hover:-translate-x-1" />
                  </div>
                </Card>
              </Link>
            ))}
          </div>
        </section>

        {/* Brand Values */}
        <section aria-labelledby="about-values-heading">
          <div className="mb-6 lg:mb-8">
            <h2
              id="about-values-heading"
              className="text-xl lg:text-2xl font-bold text-neutral-gray9"
            >
              چرا مسافران بیلیتیکو را انتخاب می‌کنند؟
            </h2>
            <p className="text-sm text-neutral-gray6 mt-1.5">
              ارزش‌هایی که تجربه خرید آنلاین بلیط و رزرو هتل را ساده‌تر و مطمئن‌تر می‌کنند
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {BRAND_VALUES.map((item) => (
              <div
                key={item.title}
                className="bg-primary-tint1/60 border border-primary-tint5/40 rounded-2xl p-5 text-right"
              >
                <div className="w-11 h-11 rounded-xl bg-white border border-primary-tint5/60 text-primary-blue flex items-center justify-center mb-4 shadow-sm">
                  <item.icon className="w-5 h-5" />
                </div>
                <h3 className="text-base font-bold text-primary-shade4 mb-2">
                  {item.title}
                </h3>
                <p className="text-xs lg:text-sm text-neutral-gray7 leading-7">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Comprehensive SEO Editorial Article */}
        <section
          aria-labelledby="about-story-heading"
          className="bg-white border border-neutral-gray2 rounded-2xl p-6 lg:p-8 shadow-[0_2px_12px_rgba(15,23,42,0.03)]"
        >
          <article className="space-y-6 text-right text-sm lg:text-[15px] leading-8 text-neutral-gray7">
            <div>
              <h2
                id="about-story-heading"
                className="text-lg lg:text-2xl font-bold text-neutral-gray9 mb-3"
              >
                داستان و ماموریت بیلیتیکو (Bilitiko) در صنعت گردشگری آنلاین
              </h2>
              <p>
                <strong>بیلیتیکو</strong> با هدف حل یکی از مهم‌ترین دغدغه‌های مسافران
                ایرانی شکل گرفت: صرفه‌جویی در زمان و هزینه هنگام جستجو و مقایسه قیمت
                سفر. به جای بررسی ده‌ها سایت مختلف برای یافتن ارزان‌ترین نرخ، در
                بیلیتیکو می‌توانید تنها با یک جستجو، قیمت و ظرفیت واقعی{' '}
                <Link href="/" className="text-primary-blue font-medium hover:underline">
                  بلیط هواپیما داخلی و خارجی
                </Link>
                ،{' '}
                <Link
                  href="/bus"
                  className="text-primary-blue font-medium hover:underline"
                >
                  بلیط اتوبوس بین‌شهری
                </Link>
                ،{' '}
                <Link
                  href="/train"
                  className="text-primary-blue font-medium hover:underline"
                >
                  بلیط قطار
                </Link>{' '}
                و{' '}
                <Link
                  href="/hotel"
                  className="text-primary-blue font-medium hover:underline"
                >
                  رزرو آنلاین هتل و اقامتگاه
                </Link>{' '}
                را به‌صورت لحظه‌ای در یک صفحه شفاف مقایسه کنید.
              </p>
            </div>

            <div>
              <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-2">
                مقایسه هوشمند و لحظه‌ای برای تمام مسیرهای پرطرفدار
              </h3>
              <p>
                موتور جستجوی زنده بیلیتیکو با اتصال مستقیم به سامانه‌های معتبر گردشگری،
                امکان مشاهده جدیدترین نرخ‌ها را در پرترددترین مسیرهای داخلی مانند{' '}
                <strong>تهران مشهد</strong>، <strong>تهران کیش</strong>،{' '}
                <strong>تهران شیراز</strong>، <strong>تهران اصفهان</strong> و{' '}
                <strong>تهران تبریز</strong> و همچنین مسیرهای بین‌المللی مانند{' '}
                <strong>استانبول</strong>، <strong>دبی</strong>،{' '}
                <strong>نجف</strong> و <strong>تفلیس</strong> فراهم می‌کند. وجود
                تقویم قیمتی روزانه و فیلترهای پیشرفته بر اساس ساعت حرکت، شرکت
                ارائه‌دهنده، بازه قیمت و امتیاز مسافران باعث می‌شود بهترین تصمیم را
                متناسب با بودجه و زمان خود بگیرید.
              </p>
            </div>

            <div>
              <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-2">
                شفافیت، اعتماد و دسترسی به راهنمای جامع سفر
              </h3>
              <p>
                در بیلیتیکو شفافیت در اطلاع‌رسانی اولویت اصلی ماست. پیش از نهایی کردن
                رزرو، تمامی جزئیات شامل نوع سرویس، کلاس پروازی، ظرفیت باقی‌مانده و
                امتیاز مسافران قبلی به‌روشنی نمایش داده می‌شود. همچنین برای آشنایی
                دقیق‌تر با مراحل خرید، قوانین کنسلی و حقوق مسافر، صفحات{' '}
                <Link
                  href="/guide"
                  className="text-primary-blue font-medium hover:underline"
                >
                  راهنمای خرید بلیط
                </Link>
                ،{' '}
                <Link
                  href="/refund"
                  className="text-primary-blue font-medium hover:underline"
                >
                  قوانین استرداد بلیط
                </Link>{' '}
                و{' '}
                <Link
                  href="/terms"
                  className="text-primary-blue font-medium hover:underline"
                >
                  قوانین و مقررات
                </Link>{' '}
                همواره در دسترس شما قرار دارند.
              </p>
            </div>
          </article>
        </section>

        {/* Contact & E-E-A-T Box */}
        <section className="bg-primary-tint1 border border-primary-tint5/60 rounded-2xl p-6 lg:p-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-2 text-right">
            <h2 className="text-lg lg:text-xl font-bold text-primary-shade4">
              سوالی دارید یا نیاز به راهنمایی دارید؟
            </h2>
            <p className="text-sm text-neutral-gray7 leading-relaxed">
              تیم پشتیبانی بیلیتیکو آماده پاسخگویی به سوالات شما درباره خرید بلیط،
              مقایسه قیمت‌ها و رزرو هتل است.
            </p>
            <div className="flex flex-wrap gap-4 pt-1 text-xs lg:text-sm text-primary-shade3 font-medium">
              <span>تلفن پشتیبانی: {siteConfig.contact.phone}</span>
              <span>•</span>
              <span>ایمیل: {siteConfig.contact.email}</span>
              <span>•</span>
              <span>نشانی: {siteConfig.contact.address}</span>
            </div>
          </div>
          <Link
            href="/contact"
            className="inline-flex items-center gap-2 bg-primary-blue hover:bg-primary-shade1 text-white text-sm font-semibold px-6 py-3 rounded-xl transition-colors shrink-0"
          >
            <span>تماس با ما</span>
            <ArrowLeftIcon className="w-4 h-4" />
          </Link>
        </section>
      </div>

      <FAQSection items={ABOUT_FAQS} title="سوالات متداول درباره بیلیتیکو" />
    </PageLayout>
  );
}
