import { format as formatJalali } from 'date-fns-jalali';
import { toPersianNum } from '@/lib/utils';
import type { HotelSortOption } from '@/components/hotel/HotelToolbar';
import type { CrawledStay } from '@/lib/crawler/providers';

export function sortStays(
  items: CrawledStay[],
  sortOption: HotelSortOption,
): CrawledStay[] {
  const list = [...items];
  if (sortOption === 'cheapest') {
    list.sort((a, b) => a.pricePerNight - b.pricePerNight);
  } else if (sortOption === 'expensive') {
    list.sort((a, b) => b.pricePerNight - a.pricePerNight);
  } else if (sortOption === 'rating') {
    list.sort((a, b) => b.rating - a.rating);
  } else if (sortOption === 'reviews') {
    list.sort((a, b) => b.reviewsCount - a.reviewsCount);
  }
  return list;
}

export function calcNights(
  checkIn: string | null,
  checkOut: string | null,
): number {
  if (!checkIn || !checkOut) return 1;
  const start = new Date(checkIn).getTime();
  const end = new Date(checkOut).getTime();
  if (Number.isNaN(start) || Number.isNaN(end) || end <= start) return 1;
  return Math.max(1, Math.round((end - start) / 86400000));
}

export function formatHotelDateFa(iso: string | null): string {
  if (!iso) return '—';
  const dt = new Date(iso);
  if (Number.isNaN(dt.getTime())) return '—';
  return toPersianNum(formatJalali(dt, 'yyyy/MM/dd'));
}

export function getStayPriceBounds(stays: CrawledStay[]): {
  min: number;
  max: number;
} {
  if (stays.length === 0) return { min: 0, max: 0 };
  const prices = stays.map((s) => s.pricePerNight);
  return { min: Math.min(...prices), max: Math.max(...prices) };
}

export function getAvailableStayTypes(
  stays: CrawledStay[],
): Array<{ label: string; count: number }> {
  const map = new Map<string, number>();
  for (const s of stays) {
    const label = s.typeLabel || 'اقامتگاه';
    map.set(label, (map.get(label) ?? 0) + 1);
  }
  return Array.from(map.entries()).map(([label, count]) => ({ label, count }));
}

export function getAvailableStayProviders(
  stays: CrawledStay[],
): Array<{ slug: string; name: string; count: number }> {
  const map = new Map<string, { slug: string; name: string; count: number }>();
  for (const s of stays) {
    const existing = map.get(s.providerSlug);
    if (existing) {
      existing.count += 1;
    } else {
      map.set(s.providerSlug, {
        slug: s.providerSlug,
        name: s.providerName,
        count: 1,
      });
    }
  }
  return Array.from(map.values());
}

export interface StayFilterCriteria {
  stayTypeParam: string;
  selectedTypes: string[];
  selectedProviders: string[];
  minRating: number;
  maxPrice: number;
}

export function filterStays(
  stays: CrawledStay[],
  criteria: StayFilterCriteria,
): CrawledStay[] {
  let list = [...stays];

  if (criteria.stayTypeParam === 'villa' && criteria.selectedTypes.length === 0) {
    const villaOnly = list.filter((s) =>
      ['villa', 'cottage', 'ecotourism'].includes(s.type.toLowerCase()),
    );
    if (villaOnly.length > 0) list = villaOnly;
  }

  if (criteria.selectedTypes.length > 0) {
    list = list.filter((s) =>
      criteria.selectedTypes.includes(s.typeLabel || 'اقامتگاه'),
    );
  }

  if (criteria.selectedProviders.length > 0) {
    list = list.filter((s) =>
      criteria.selectedProviders.includes(s.providerSlug),
    );
  }

  if (criteria.minRating > 0) {
    list = list.filter((s) => s.rating >= criteria.minRating);
  }

  if (criteria.maxPrice < Infinity) {
    list = list.filter((s) => s.pricePerNight <= criteria.maxPrice);
  }

  return list;
}
