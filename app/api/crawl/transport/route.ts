import { NextRequest, NextResponse } from 'next/server';
import {
  crawlAlibabaBus,
  crawlAlibabaTrain,
  crawlFlyTodayTrain,
  crawlSnappTripBus,
  crawlSnappTripTrain,
  type CrawledTransportTrip,
} from '@/lib/crawler/providers';

export const dynamic = 'force-dynamic';

const CACHE_TTL_MS = 2 * 60 * 1000;
const transportCache = new Map<string, { data: CrawledTransportTrip[]; expiresAt: number }>();
const inFlight = new Map<string, Promise<CrawledTransportTrip[]>>();

async function fetchTransportForKey(
  cacheKey: string,
  params: {
    transportType: string;
    origin: string;
    destination: string;
    departureDate: string;
    passengers: number;
  },
): Promise<CrawledTransportTrip[]> {
  const now = Date.now();
  const cached = transportCache.get(cacheKey);
  if (cached && cached.expiresAt > now) {
    return cached.data;
  }

  const pending = inFlight.get(cacheKey);
  if (pending) return pending;

  const task = (async () => {
    const results =
      params.transportType === 'train'
        ? await Promise.allSettled([
            crawlAlibabaTrain({
              origin: params.origin,
              destination: params.destination,
              departureDate: params.departureDate,
              passengers: params.passengers,
            }),
            crawlSnappTripTrain({
              origin: params.origin,
              destination: params.destination,
              departureDate: params.departureDate,
              passengers: params.passengers,
            }),
            crawlFlyTodayTrain({
              origin: params.origin,
              destination: params.destination,
              departureDate: params.departureDate,
              passengers: params.passengers,
            }),
          ])
        : await Promise.allSettled([
            crawlAlibabaBus({
              origin: params.origin,
              destination: params.destination,
              departureDate: params.departureDate,
              passengers: params.passengers,
            }),
            crawlSnappTripBus({
              origin: params.origin,
              destination: params.destination,
              departureDate: params.departureDate,
            }),
          ]);

    const trips: CrawledTransportTrip[] = [];
    const seenIds = new Set<number>();
    for (const res of results) {
      if (res.status === 'fulfilled' && Array.isArray(res.value)) {
        for (const item of res.value) {
          let id = item._id;
          while (seenIds.has(id)) id += 1;
          seenIds.add(id);
          trips.push(id === item._id ? item : { ...item, _id: id });
        }
      }
    }

    trips.sort((a, b) => a.price - b.price);

    if (transportCache.size > 200) {
      const oldestKey = transportCache.keys().next().value;
      if (oldestKey) transportCache.delete(oldestKey);
    }
    transportCache.set(cacheKey, {
      data: trips,
      expiresAt: Date.now() + CACHE_TTL_MS,
    });
    return trips;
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
  const transportType = searchParams.get('transport_type') || 'bus';
  const origin = searchParams.get('origin')?.trim();
  const destination = searchParams.get('destination')?.trim();
  const departureDate = searchParams.get('departure_date') || searchParams.get('departureDate') || '';
  const passengers = Number(searchParams.get('passengers') || '1') || 1;
  const limit = Math.min(100, Math.max(1, Number(searchParams.get('limit') || '60') || 60));

  if (!origin || !destination) {
    return NextResponse.json(
      { detail: 'مبدا و مقصد الزامی است' },
      { status: 400 },
    );
  }

  let trips: CrawledTransportTrip[] = [];
  try {
    const cacheKey = `${transportType}|${origin}|${destination}|${departureDate}|${passengers}`;
    trips = await fetchTransportForKey(cacheKey, {
      transportType,
      origin,
      destination,
      departureDate,
      passengers,
    });
  } catch (err) {
    console.error('Transport crawl error:', err);
    return NextResponse.json(
      { detail: 'خطا در دریافت اطلاعات زنده از سایت‌های ارائه‌دهنده' },
      { status: 502 },
    );
  }

  return NextResponse.json(trips.slice(0, limit), {
    headers: { 'Cache-Control': 'no-store' },
  });
}
