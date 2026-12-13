import { NextRequest, NextResponse } from 'next/server';
import { crawlJabamaStays, type CrawledStay } from '@/lib/crawler/providers';

export const dynamic = 'force-dynamic';

const CACHE_TTL_MS = 2 * 60 * 1000;
const staysCache = new Map<string, { data: CrawledStay[]; expiresAt: number }>();
const inFlight = new Map<string, Promise<CrawledStay[]>>();

async function fetchStaysForKey(
  cacheKey: string,
  params: {
    city: string;
    limit: number;
    checkIn?: string;
    checkOut?: string;
    guests?: number;
  },
): Promise<CrawledStay[]> {
  const now = Date.now();
  const cached = staysCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return cached.data;
  }

  const pending = inFlight.get(cacheKey);
  if (pending) return pending;

  const task = (async () => {
    const stays = await crawlJabamaStays(params.city, params.limit, {
      checkIn: params.checkIn,
      checkOut: params.checkOut,
      guests: params.guests,
    });

    if (staysCache.size > 120) {
      const oldestKey = staysCache.keys().next().value;
      if (oldestKey) staysCache.delete(oldestKey);
    }
    staysCache.set(cacheKey, {
      data: stays,
      expiresAt: Date.now() + CACHE_TTL_MS,
    });
    return stays;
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
  const limit = Math.min(36, Math.max(1, Number(searchParams.get('limit') || '24') || 24));

  const cacheKey = `${city.toLowerCase()}|${limit}|${checkIn ?? ''}|${checkOut ?? ''}|${guests}`;

  try {
    const stays = await fetchStaysForKey(cacheKey, {
      city,
      limit,
      checkIn,
      checkOut,
      guests,
    });
    return NextResponse.json(stays, {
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
