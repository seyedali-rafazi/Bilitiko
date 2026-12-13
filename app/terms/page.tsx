import type { Metadata } from 'next';
import Link from 'next/link';
import PageLayout from '@/components/layout/PageLayout';
import Hero from '@/components/layout/Hero';
import { BANNER_IMAGES } from '@/lib/constants';
import { constructMetadata } from '@/lib/seo/metadata';
import { getBreadcrumbSchema } from '@/lib/seo/structured-data';
import StructuredData from '@/components/seo/StructuredData';

export const metadata: Metadata = constructMetadata({
  title: 'قوانین و مقررات | شرایط استفاده از بیلیتیکو',
  description:
    'شرایط استفاده از موتور جستجو و مقایسه قیمت بیلیتیکو، نحوه نمایش آفرها از چند سایت، مسئولیت سایت‌های ارائه‌دهنده و سیاست حریم خصوصی کاربران.',
  path: '/terms',
  image: BANNER_IMAGES.terms,
  keywords: [
    'قوانین بیلیتیکو',
    'شرایط استفاده از بیلیتیکو',
    'مقایسه قیمت بلیط',
    'حریم خصوصی بیلیتیکو',
  ],
});

const sections = [
  {
    number: '۰۱',
    title: 'ماهیت خدمات بیلیتیکو',
    body: [
      'بیلیتیکو یک موتور جستجو و مقایسه قیمت خدمات سفر است که آفرهای بلیط هواپیما، قطار، اتوبوس و رزرو هتل را به‌صورت هم‌زمان از چندین سایت معتبر جمع‌آوری و در یک صفحه مقایسه می‌کند.',
      'بیلیتیکو فروشنده یا صادرکننده مستقیم بلیط و اقامتگاه نیست؛ پس از انتخاب آفر مورد نظر، کاربر برای تکمیل اطلاعات، پرداخت و دریافت بلیط به سایت ارائه‌دهنده هدایت می‌شود.',
    ],
  },
  {
    number: '۰۲',
    title: 'قیمت‌گذاری و موجودی لحظه‌ای',
    body: [
      'تمامی قیمت‌ها و ظرفیت‌های نمایش داده‌شده به‌صورت زنده از سایت‌های ارائه‌دهنده دریافت می‌شوند و بیلیتیکو هیچ کارمزد یا هزینه اضافه‌ای روی نرخ‌ها اعمال نمی‌کند.',
      'به دلیل تغییر لحظه‌ای ظرفیت در ایرلاین‌ها، شرکت‌های حمل‌ونقل و هتل‌ها، ممکن است قیمت یا موجودی تا زمان نهایی‌سازی خرید تغییر کند؛ ملاک قطعی، مبلغی است که پیش از پرداخت در سایت ارائه‌دهنده نمایش داده می‌شود.',
    ],
  },
  {
    number: '۰۳',
    title: 'قوانین رزرو، استرداد و پیگیری خرید',
    body: [
      'از آنجا که قرارداد خرید میان کاربر و سایت ارائه‌دهنده منعقد می‌شود، تمامی قوانین مربوط به کنسلی، استرداد وجه، تغییر تاریخ، جریمه‌ها و میزان بار مجاز تابع مقررات همان سایت و شرکت ارائه‌دهنده خدمت است.',
      'در صورت نیاز به پیگیری بلیط صادرشده، اصلاح مشخصات یا درخواست استرداد، لازم است مستقیماً با پشتیبانی سایت ارائه‌دهنده‌ای که خرید در آن انجام شده تماس بگیرید.',
    ],
  },
  {
    number: '۰۴',
    title: 'مسئولیت کاربر',
    list: [
      'بررسی دقیق جزئیات سفر شامل مبدا، مقصد، تاریخ، ساعت حرکت و قوانین نرخ پیش از پرداخت در سایت ارائه‌دهنده',
      'حفظ امنیت حساب کاربری و رمز عبور خود در بیلیتیکو',
      'عدم استفاده غیرمجاز، رباتیک یا تجاری بدون هماهنگی از داده‌ها و زیرساخت جستجوی بیلیتیکو',
    ],
  },
  {
    number: '۰۵',
    title: 'حریم خصوصی و امنیت اطلاعات',
    body: [
      'اطلاعات حساب کاربری و سابقه جستجوها در بیلیتیکو صرفاً برای ارائه خدمات بهتر نگهداری می‌شود و بدون اجازه کاربر در اختیار اشخاص ثالث قرار نمی‌گیرد.',
      'پس از انتقال به سایت ارائه‌دهنده برای تکمیل خرید، اطلاعات واردشده در آن سایت تابع سیاست حریم خصوصی و قوانین همان مجموعه خواهد بود.',
    ],
  },
  {
    number: '۰۶',
    title: 'به‌روزرسانی قوانین',
    body: [
      'بیلیتیکو این حق را دارد که در صورت نیاز و برای بهبود خدمات، مفاد این صفحه را به‌روزرسانی کند. ادامه استفاده از امکانات سایت به منزله پذیرش آخرین نسخه قوانین و مقررات است.',
    ],
  },
];

export default function TermsPage() {
  const breadcrumbs = getBreadcrumbSchema([
    { name: 'صفحه اصلی', item: '/' },
    { name: 'قوانین و مقررات', item: '/terms' },
  ]);

  return (
    <PageLayout mobileTitle="قوانین و مقررات">
      <StructuredData data={breadcrumbs} />
      <Hero
        title="قوانین و مقررات"
        subtitle="شرایط استفاده از خدمات جستجو و مقایسه قیمت در بیلیتیکو"
        backgroundImage={BANNER_IMAGES.terms}
        height="h-[190px] lg:h-[310px]"
        variant="illustrated"
      />

      <div className="container mx-auto px-4 py-10 lg:py-14 max-w-[1224px] space-y-8">
        <div className="bg-white border border-neutral-gray2 rounded-2xl divide-y divide-neutral-gray2">
          {sections.map((section) => (
            <section key={section.number} className="p-6 lg:p-8">
              <div className="flex items-baseline gap-3 mb-3">
                <span className="text-sm font-extrabold text-primary-blue">
                  {section.number}
                </span>
                <h2 className="text-base lg:text-lg font-bold text-neutral-gray9">
                  {section.title}
                </h2>
              </div>

              {section.body && (
                <div className="space-y-3 text-sm text-neutral-gray7 leading-8 pr-7">
                  {section.body.map((paragraph, idx) => (
                    <p key={idx}>{paragraph}</p>
                  ))}
                </div>
              )}

              {section.list && (
                <ul className="list-disc list-inside space-y-2 text-sm text-neutral-gray7 leading-8 pr-7">
                  {section.list.map((item, idx) => (
                    <li key={idx}>{item}</li>
                  ))}
                </ul>
              )}
            </section>
          ))}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-neutral-gray2 pt-6 text-sm text-neutral-gray7">
          <p>
            سوالی درباره نحوه کار بیلیتیکو دارید؟ می‌توانید صفحه راهنما را ببینید یا با ما در تماس باشید.
          </p>
          <div className="flex items-center gap-3">
            <Link
              href="/guide"
              className="px-4 py-2 text-xs lg:text-sm font-medium text-neutral-gray8 bg-white border border-neutral-gray3 rounded-xl hover:border-primary-blue hover:text-primary-blue transition-colors"
            >
              راهنمای استفاده
            </Link>
            <Link
              href="/contact"
              className="px-4 py-2 text-xs lg:text-sm font-medium text-primary-blue bg-white border border-primary-blue/40 rounded-xl hover:border-primary-blue transition-colors"
            >
              تماس با ما
            </Link>
          </div>
        </div>
      </div>
    </PageLayout>
  );
}
