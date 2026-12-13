import Link from 'next/link';
import {
  PlaneIcon,
  BusIcon,
  TrainIcon,
  HotelIcon,
  ArrowLeftIcon,
} from '@/components/icons/BilitikoIcons';
import { FOOTER_LINKS } from '@/lib/constants';
import Logo from '../shared/Logo';

const SERVICE_LINKS = [
  { label: 'بلیط هواپیما', href: '/', icon: PlaneIcon },
  { label: 'بلیط اتوبوس', href: '/bus', icon: BusIcon },
  { label: 'بلیط قطار', href: '/train', icon: TrainIcon },
  { label: 'رزرو هتل', href: '/hotel', icon: HotelIcon },
];

export default function Footer() {
  return (
    <footer className="bg-neutral-gray1 border-t border-neutral-gray2 mt-auto">
      <div className="container mx-auto px-4 max-w-[1224px] py-10 lg:py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 pb-10 border-b border-neutral-gray2">
          {/* Brand overview */}
          <div className="md:col-span-5 text-right space-y-4">
            <div className="flex items-center justify-start">
              <Logo />
            </div>
            <p className="text-sm lg:text-base text-neutral-gray7 leading-relaxed max-w-md">
              بیلیتیکو سامانه هوشمند جستجو و مقایسه آنلاین بلیط هواپیما، اتوبوس،
              قطار و رزرو هتل است تا سفرهای داخلی و خارجی خود را ساده‌تر و
              سریع‌تر برنامه‌ریزی کنید.
            </p>
            <div className="pt-1">
              <Link
                href="/contact"
                className="inline-flex items-center gap-2 text-sm font-semibold text-primary-blue hover:text-primary-shade1 transition-colors"
              >
                <span>ارتباط با پشتیبانی آنلاین</span>
                <ArrowLeftIcon className="w-4 h-4" />
              </Link>
            </div>
          </div>

          {/* Services */}
          <div className="md:col-span-4 text-right">
            <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-4">
              خدمات سفر
            </h3>
            <ul className="space-y-2.5">
              {SERVICE_LINKS.map(({ label, href, icon: Icon }) => (
                <li key={href}>
                  <Link
                    href={href}
                    className="inline-flex items-center gap-2.5 text-sm lg:text-base text-neutral-gray7 hover:text-primary-blue transition-colors"
                  >
                    <Icon className="w-4 h-4 text-primary-blue/80" />
                    <span>{label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Useful links */}
          <div className="md:col-span-3 text-right">
            <h3 className="text-base lg:text-lg font-bold text-neutral-gray9 mb-4">
              راهنما و اطلاعات
            </h3>
            <ul className="space-y-2.5">
              {FOOTER_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-sm lg:text-base text-neutral-gray7 hover:text-primary-blue transition-colors"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs lg:text-sm text-neutral-gray6">
          <p>© ۱۴۰۵ بیلیتیکو — تمامی حقوق محفوظ است</p>
          <div className="flex items-center gap-4">
            <Link href="/terms" className="hover:text-primary-blue transition-colors">
              قوانین و مقررات
            </Link>
            <span className="text-neutral-gray3">•</span>
            <Link href="/refund" className="hover:text-primary-blue transition-colors">
              استرداد بلیط
            </Link>
            <span className="text-neutral-gray3">•</span>
            <Link href="/guide" className="hover:text-primary-blue transition-colors">
              راهنمای خرید
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
