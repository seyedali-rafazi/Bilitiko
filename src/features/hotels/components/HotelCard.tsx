import { ExternalLink, MapPin, Star, Users } from 'lucide-react';
import ProviderBadge from '@/components/shared/ProviderBadge';
import { toPersianNum } from '@/lib/utils';
import type { CrawledStay } from '@/lib/crawler/providers';

interface HotelCardProps {
  stay: CrawledStay;
  nights: number;
}

export default function HotelCard({ stay, nights }: HotelCardProps) {
  return (
    <article className="bg-white border border-neutral-gray2 rounded-2xl overflow-hidden hover:shadow-lg transition-all flex flex-col">
      <div className="relative h-48 bg-neutral-gray1 overflow-hidden">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={stay.image}
          alt={stay.name}
          className="w-full h-full object-cover"
          loading="lazy"
        />
        <div className="absolute top-3 right-3 flex items-center gap-2">
          <ProviderBadge
            name={stay.providerName}
            slug={stay.providerSlug}
            className="bg-white/95 backdrop-blur-sm"
          />
          {stay.typeLabel && (
            <span className="px-2.5 py-1 rounded-md bg-slate-900/70 backdrop-blur-sm text-white text-[11px] font-medium">
              {stay.typeLabel}
            </span>
          )}
        </div>
        {stay.rating > 0 && (
          <div className="absolute bottom-3 left-3 bg-black/75 text-white text-xs px-2.5 py-1 rounded-lg flex items-center gap-1">
            <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
            <span>{stay.rating.toLocaleString('fa-IR')}</span>
            {stay.reviewsCount > 0 && (
              <span className="text-white/75 text-[11px]">
                ({stay.reviewsCount.toLocaleString('fa-IR')} نظر)
              </span>
            )}
          </div>
        )}
      </div>

      <div className="p-4 flex flex-col flex-1">
        <h2 className="font-bold text-neutral-gray9 text-base line-clamp-1 mb-2">
          {stay.name}
        </h2>

        <div className="flex items-center justify-between text-xs text-neutral-gray6 mb-4">
          <span className="inline-flex items-center gap-1">
            <MapPin className="w-3.5 h-3.5 text-primary-blue" />
            {stay.city}
            {stay.province ? `، ${stay.province}` : ''}
          </span>
          <span className="inline-flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-status-success" />
            ظرفیت {toPersianNum(stay.capacity)} نفر
          </span>
        </div>

        <div className="mt-auto pt-3 border-t border-neutral-gray2 flex items-center justify-between gap-3">
          <div>
            <p className="text-[11px] text-neutral-gray6">هر شب از</p>
            <p className="text-lg font-bold text-primary-blue">
              {stay.pricePerNight.toLocaleString('fa-IR')}{' '}
              <span className="text-xs font-normal text-neutral-gray6">
                تومان
              </span>
            </p>
            {nights > 1 && (
              <p className="text-[11px] text-neutral-gray5">
                جمع {toPersianNum(nights)} شب:{' '}
                {(stay.pricePerNight * nights).toLocaleString('fa-IR')} تومان
              </p>
            )}
          </div>

          <a
            href={stay.bookingUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 bg-primary-blue hover:bg-primary-shade1 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors shrink-0"
          >
            <span>مشاهده و رزرو</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      </div>
    </article>
  );
}
