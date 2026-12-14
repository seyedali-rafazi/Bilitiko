import { NextRequest, NextResponse } from 'next/server';
import {
  crawlJabamaStays,
  crawlSnappTripStays,
  type CrawledStay,
} from '@/lib/crawler/providers';

export const dynamic = 'force-dynamic';

interface StaysPageResult {
  items: CrawledStay[];
  page: number;
  hasMore: boolean;
}

const CACHE_TTL_MS = 2 * 60 * 1000;
const staysCache = new Map<string, { data: StaysPageResult; expiresAt: number }>();
const inFlight = new Map<string, Promise<StaysPageResult>>();

async function fetchStaysForKey(
  cacheKey: string,
  params: {
    city: string;
    limit: number;
    page: number;
    checkIn?: string;
    checkOut?: string;
    guests?: number;
  },
): Promise<StaysPageResult> {
  const now = Date.now();
  const cached = staysCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return cached.data;
  }

  const pending = inFlight.get(cacheKey);
  if (pending) return pending;

  const task = (async () => {
    const perProviderLimit = Math.max(6, Math.ceil(params.limit / 2));
    const [jabamaRes, snapptripRes] = await Promise.allSettled([
      crawlJabamaStays(params.city, perProviderLimit, {
        checkIn: params.checkIn,
        checkOut: params.checkOut,
        guests: params.guests,
        page: params.page,
      }),
      crawlSnappTripStays(params.city, perProviderLimit, {
        checkIn: params.checkIn,
        checkOut: params.checkOut,
        guests: params.guests,
        page: params.page,
      }),
    ]);

    const jabamaItems = jabamaRes.status === 'fulfilled' ? jabamaRes.value : [];
    const snappItems = snapptripRes.status === 'fulfilled' ? snapptripRes.value.items : [];
    const snappHasMore = snapptripRes.status === 'fulfilled' ? snapptripRes.value.hasMore : false;
    const jabamaHasMore = jabamaItems.length >= Math.min(perProviderLimit, 6);

    // Interleave Jabama and SnappTrip results so both providers are visible right away
    const combined: CrawledStay[] = [];
    const seenIds = new Set<string>();
    const maxLen = Math.max(jabamaItems.length, snappItems.length);
    for (let i = 0; i < maxLen; i++) {
      for (const candidate of [snappItems[i], jabamaItems[i]]) {
        if (!candidate || seenIds.has(candidate.id)) continue;
        seenIds.add(candidate.id);
        combined.push(candidate);
      }
    }

    const pageResult: StaysPageResult = {
      items: combined,
      page: params.page,
      hasMore: (snappHasMore || jabamaHasMore) && combined.length > 0,
    };

    if (staysCache.size > 160) {
      const oldestKey = staysCache.keys().next().value;
      if (oldestKey) staysCache.delete(oldestKey);
    }
    staysCache.set(cacheKey, {
      data: pageResult,
      expiresAt: Date.now() + CACHE_TTL_MS,
    });
    return pageResult;
  })();

  inFlight.set(cacheKey, task);
  try {
    return await task;
  } finally {
    inFlight.delete(cacheKey);
  }
}

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const city = searchParams.get('city')?.trim() || 'mashhad';
  const checkIn = searchParams.get('checkIn')?.trim() || undefined;
  const checkOut = searchParams.get('checkOut')?.trim() || undefined;
  const guests = Number(searchParams.get('guests') || '2') || 2;
  const page = Math.max(1, Number(searchParams.get('page') || '1') || 1);
  const limit = Math.min(40, Math.max(6, Number(searchParams.get('limit') || '20') || 20));
  const paginated = searchParams.get('paginated') === '1';

  const cacheKey = `${city.toLowerCase()}|p${page}|${limit}|${checkIn ?? ''}|${checkOut ?? ''}|${guests}`;

  try {
    const result = await fetchStaysForKey(cacheKey, {
      city,
      limit,
      page,
      checkIn,
      checkOut,
      guests,
    });
    return NextResponse.json(paginated ? result : result.items, {
      headers: { 'Cache-Control': 'no-store' },
    });
  } catch (err) {
    console.error('Stays crawl error:', err);
    return NextResponse.json(
      { detail: 'خطا در دریافت اطلاعات زنده هتل‌ها و اقامتگاه‌ها' },
      { status: 502 },
    );
  }
}
