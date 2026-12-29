import { NextRequest, NextResponse } from 'next/server';
import {
  crawlAlibabaFlights,
  crawlFlyTodayFlights,
  crawlMrBilitFlights,
  crawlSnappTripFlights,
  type CrawledFlight,
} from '@/lib/crawler/providers';
import { TtlDedupCache } from '@/lib/server/ttl-cache';

export const dynamic = 'force-dynamic';

const flightCache = new TtlDedupCache<CrawledFlight[]>(2 * 60 * 1000, 200);

async function fetchFlightsForKey(
  cacheKey: string,
  params: {
    origin: string;
    destination: string;
    departureDate: string;
    passengers: number;
    flightClass: string;
  },
): Promise<CrawledFlight[]> {
  return flightCache.getOrFetch(cacheKey, async () => {
    const results = await Promise.allSettled([
      crawlAlibabaFlights(params),
      crawlMrBilitFlights({
        origin: params.origin,
        destination: params.destination,
        departureDate: params.departureDate,
        passengers: params.passengers,
      }),
      crawlSnappTripFlights(params),
      crawlFlyTodayFlights(params),
    ]);

    const combined: CrawledFlight[] = [];
    const seenIds = new Set<number>();
    for (const res of results) {
      if (res.status === 'fulfilled' && Array.isArray(res.value)) {
        for (const item of res.value) {
          let id = item._id;
          while (seenIds.has(id)) id += 1;
          seenIds.add(id);
          combined.push(id === item._id ? item : { ...item, _id: id });
        }
      }
    }

    combined.sort((a, b) => a.price - b.price);
    return combined;
  });
}

export async function GET(req: NextRequest) {
  const { searchParams } = req.nextUrl;
  const origin = searchParams.get('origin')?.trim();
  const destination = searchParams.get('destination')?.trim();
  const departureDate = searchParams.get('departure_date') || searchParams.get('departureDate') || '';
  const flightClass = searchParams.get('flight_class') || searchParams.get('flightClass') || 'economy';
  const passengers = Number(searchParams.get('passengers') || '1') || 1;
  const limit = Math.min(120, Math.max(1, Number(searchParams.get('limit') || '80') || 80));

  if (!origin || !destination) {
    return NextResponse.json(
      { detail: 'مبدا و مقصد الزامی است' },
      { status: 400 },
    );
  }

  const cacheKey = `${origin.toUpperCase()}|${destination.toUpperCase()}|${departureDate}|${flightClass}|${passengers}`;
  const combined = await fetchFlightsForKey(cacheKey, {
    origin,
    destination,
    departureDate,
    passengers,
    flightClass,
  });

  return NextResponse.json(combined.slice(0, limit), {
    headers: { 'Cache-Control': 'no-store' },
  });
}
