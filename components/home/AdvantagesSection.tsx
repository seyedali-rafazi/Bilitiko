import {
  CreditCardIcon,
  GlobeIcon,
  HeadsetIcon,
  SmartphoneIcon,
} from '@/components/icons/BilitikoIcons';
import { ADVANTAGES } from '@/lib/constants';

const ICONS = [CreditCardIcon, GlobeIcon, HeadsetIcon, SmartphoneIcon];

export default function AdvantagesSection() {
  return (
    <section
      aria-label="مزایای بیلیتیکو"
      className="container mx-auto px-4 max-w-[1224px] mb-12"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-neutral-gray2 border border-neutral-gray2 rounded-2xl overflow-hidden">
        {ADVANTAGES.map((item, index) => {
          const Icon = ICONS[index] ?? GlobeIcon;
          return (
            <div
              key={item.title}
              className="bg-white px-5 py-5 lg:px-6 lg:py-6 flex items-start gap-3.5 text-right"
            >
              <Icon className="w-6 h-6 text-primary-blue shrink-0 mt-0.5" />
              <div className="min-w-0">
                <h3 className="text-sm lg:text-[15px] font-bold text-neutral-gray9 leading-snug mb-1">
                  {item.title}
                </h3>
                <p className="text-xs text-neutral-gray6 leading-5">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
