/**
 * Live Iranian travel providers crawler (Alibaba.ir, MrBilit.com, Jabama.com).
 * Fetches real-time ticket availability and builds direct deep-link redirect URLs
 * so users are redirected to the source website when clicking a ticket.
 */

const REQUEST_HEADERS: Record<string, string> = {
  'User-Agent':
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/126.0.0.0 Safari/537.36',
  Accept: 'application/json',
  'Content-Type': 'application/json',
};

const DOMESTIC_AIRPORT_CODES = new Set([
  'THR',
  'MHD',
  'IFN',
  'SYZ',
  'TBZ',
  'KIH',
  'AWZ',
  'AZD',
  'BND',
  'RAS',
  'GSM',
  'KER',
  'KSH',
  'OMH',
  'ZAH',
  'SRY',
  'GBT',
  'ADU',
  'BUZ',
  'ABD',
]);

export const IATA_TO_PERSIAN: Record<string, string> = {
  THR: 'تهران',
  IKA: 'تهران',
  MHD: 'مشهد',
  IFN: 'اصفهان',
  SYZ: 'شیراز',
  TBZ: 'تبریز',
  KIH: 'کیش',
  AWZ: 'اهواز',
  AZD: 'یزد',
  BND: 'بندرعباس',
  RAS: 'رشت',
  DXB: 'دبی',
  SHJ: 'شارجه',
  IST: 'استانبول',
  SAW: 'استانبول',
  DOH: 'دوحه',
  NJF: 'نجف',
  EVN: 'ایروان',
  TBS: 'تفلیس',
  KUL: 'کوالالامپور',
  BKK: 'بانکوک',
  PAR: 'پاریس',
  FRA: 'فرانکفورت',
  AMS: 'آمستردام',
  MOW: 'مسکو',
  YVR: 'ونکوور',
  YTO: 'تورنتو',
  LAX: 'لس آنجلس',
};

export const BUS_CITY_CODES: Record<string, string> = {
  تهران: '11320000',
  مشهد: '31310000',
  اصفهان: '21310000',
  شیراز: '41310000',
  تبریز: '26310000',
  رشت: '54310000',
  اهواز: '36310000',
  همدان: '75310000',
  یزد: '95310000',
  قم: '14310000',
  کرمان: '45310000',
  بندرعباس: '64310000',
};

export const TRAIN_STATION_CODES: Record<string, number> = {
  تهران: 1,
  مشهد: 191,
  اصفهان: 21,
  شیراز: 255,
  تبریز: 55,
  یزد: 219,
  بندرعباس: 37,
  قم: 161,
  کرمان: 167,
  اهواز: 25,
};

export const JABAMA_CITY_SLUGS: Record<string, { slug: string; label: string }> = {
  mashhad: { slug: 'city-mashhad', label: 'مشهد' },
  kish: { slug: 'city-kish', label: 'کیش' },
  tehran: { slug: 'city-tehran', label: 'تهران' },
  shiraz: { slug: 'city-shiraz', label: 'شیراز' },
  isfahan: { slug: 'city-isfahan', label: 'اصفهان' },
  rasht: { slug: 'city-rasht', label: 'رشت' },
  tabriz: { slug: 'city-tabriz', label: 'تبریز' },
  qeshm: { slug: 'city-qeshm', label: 'قشم' },
  yazd: { slug: 'city-yazd', label: 'یزد' },
  ramsar: { slug: 'city-ramsar', label: 'رامسر' },
  chalus: { slug: 'city-chalus', label: 'چالوس' },
  sari: { slug: 'city-sari', label: 'ساری' },
  bandar_abbas: { slug: 'city-bandar_abbas', label: 'بندرعباس' },
  kerman: { slug: 'city-kerman', label: 'کرمان' },
};

export type ProviderSlug = 'alibaba' | 'mrbilit' | 'jabama';

export interface CrawledFlight {
  _id: number;
  airline: string;
  logo: string;
  flight_number: string;
  origin: string;
  destination: string;
  departure_time: string;
  arrival_time: string;
  duration: string;
  price: number; // Toman
  available_seats: number;
  stops: number;
  flight_class: 'economy' | 'business' | 'first';
  features: string[];
  provider_name: string;
  provider_slug: ProviderSlug;
  booking_url: string;
}

export interface CrawledTransportTrip {
  _id: number;
  transport_type: 'bus' | 'train';
  company: string;
  logo: string;
  trip_number: string;
  origin: string;
  destination: string;
  departure_time: string;
  arrival_time: string;
  duration: string;
  price: number; // Toman
  available_seats: number;
  features: string[];
  provider_name: string;
  provider_slug: ProviderSlug;
  booking_url: string;
}

export interface CrawledStay {
  id: string;
  code: number;
  name: string;
  city: string;
  province: string;
  pricePerNight: number; // Toman
  rating: number;
  reviewsCount: number;
  image: string;
  type: string;
  typeLabel?: string;
  capacity: number;
  providerName: string;
  providerSlug: ProviderSlug;
  bookingUrl: string;
}

function stableNumericId(seed: string): number {
  let hash = 2166136261;
  for (let i = 0; i < seed.length; i++) {
    hash ^= seed.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return Math.abs(hash % 2_000_000_000) + 1;
}

function formatDurationMinutes(totalMinutes: number): string {
  if (!Number.isFinite(totalMinutes) || totalMinutes <= 0) return 'نامشخص';
  const h = Math.floor(totalMinutes / 60);
  const m = Math.round(totalMinutes % 60);
  if (h === 0) return `${m} دقیقه`;
  if (m === 0) return `${h} ساعت`;
  return `${h} ساعت و ${m} دقیقه`;
}

function diffIsoMinutes(startIso: string, endIso: string): number {
  const s = new Date(startIso).getTime();
  const e = new Date(endIso).getTime();
  if (Number.isNaN(s) || Number.isNaN(e)) return 0;
  let diff = (e - s) / 60000;
  if (diff < 0) diff += 24 * 60;
  return diff;
}

async function fetchJsonWithTimeout<T>(
  url: string,
  init: RequestInit = {},
  timeoutMs = 9000,
): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const res = await fetch(url, {
      ...init,
      headers: { ...REQUEST_HEADERS, ...(init.headers as Record<string, string>) },
      signal: controller.signal,
      cache: 'no-store',
    });
    if (!res.ok) {
      throw new Error(`HTTP ${res.status}`);
    }
    return (await res.json()) as T;
  } finally {
    clearTimeout(timer);
  }
}

function normalizeDate(dateStr?: string | null): string {
  if (dateStr && /^\d{4}-\d{2}-\d{2}$/.test(dateStr.trim())) {
    return dateStr.trim();
  }
  return new Date(Date.now() + 86400000).toISOString().slice(0, 10);
}

/** Converts Gregorian YYYY-MM-DD (e.g. 2026-12-13) to Jalali YYYY-MM-DD (e.g. 1405-09-22) for Alibaba.ir URLs. */
function toJalaliUrlDate(gregorianIso: string): string {
  const [y, m, d] = gregorianIso.split('-').map(Number);
  if (!y || !m || !d) return gregorianIso;
  const dt = new Date(Date.UTC(y, m - 1, d, 12, 0, 0));
  const parts = new Intl.DateTimeFormat('en-u-ca-persian', {
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
    timeZone: 'UTC',
  }).formatToParts(dt);
  const py = parts.find((p) => p.type === 'year')?.value;
  const pm = parts.find((p) => p.type === 'month')?.value;
  const pd = parts.find((p) => p.type === 'day')?.value;
  if (!py || !pm || !pd) return gregorianIso;
  return `${py}-${pm}-${pd}`;
}

function isDomesticRoute(origin: string, destination: string): boolean {
  return (
    DOMESTIC_AIRPORT_CODES.has(origin.toUpperCase()) &&
    DOMESTIC_AIRPORT_CODES.has(destination.toUpperCase())
  );
}

// ─── 1. Alibaba Flights (Domestic & International) ──────────────────────────

export async function crawlAlibabaFlights(params: {
  origin: string;
  destination: string;
  departureDate: string;
  passengers?: number;
  flightClass?: string;
}): Promise<CrawledFlight[]> {
  const origin = params.origin.toUpperCase();
  const destination = params.destination.toUpperCase();
  const date = normalizeDate(params.departureDate);
  const adult = Math.max(1, params.passengers ?? 1);
  const domestic = isDomesticRoute(origin, destination);

  if (domestic) {
    const postRes = await fetchJsonWithTimeout<{ result?: { requestId?: string } }>(
      'https://ws.alibaba.ir/api/v1/flights/domestic/available',
      {
        method: 'POST',
        body: JSON.stringify({
          origin,
          destination,
          departureDate: date,
          adult,
          child: 0,
          infant: 0,
        }),
      },
    );
    const requestId = postRes?.result?.requestId;
    if (!requestId) return [];

    // Poll briefly until results populate (Alibaba streams results within ~1-2s)
    let departing: Array<Record<string, unknown>> = [];
    for (let attempt = 0; attempt < 3; attempt++) {
      await new Promise((r) => setTimeout(r, attempt === 0 ? 1100 : 800));
      const getRes = await fetchJsonWithTimeout<{
        result?: { departing?: Array<Record<string, unknown>>; isCompleted?: boolean };
      }>(`https://ws.alibaba.ir/api/v1/flights/domestic/available/${requestId}`);
      departing = getRes?.result?.departing ?? [];
      if (departing.length > 0 && getRes?.result?.isCompleted) break;
      if (departing.length >= 10) break;
    }

    const jalaliDate = toJalaliUrlDate(date);
    const bookingUrl = `https://www.alibaba.ir/flights/${origin}-${destination}?adult=${adult}&child=0&infant=0&departing=${jalaliDate}`;

    return departing
      .filter((f) => Number(f.priceAdult ?? 0) > 0 && Number(f.seat ?? 0) > 0)
      .slice(0, 35)
      .map((f, idx) => {
        const leave = String(f.leaveDateTime ?? '');
        const arrive = String(f.arrivalDateTime ?? '');
        const priceToman = Math.round(Number(f.priceAdult) / 10);
        const features: string[] = [];
        if (f.isCharter) features.push('چارتری');
        else features.push('سیستمی');
        if (f.classTypeName) features.push(String(f.classTypeName));
        if (f.maxAllowedBaggage) features.push(`بار مجاز ${f.maxAllowedBaggage} کیلو`);
        if (f.aircraft) features.push(String(f.aircraft));

        const flightNo = `${String(f.airlineCode ?? '')}-${String(f.flightNumber ?? '')}`.replace(
          /^-|-$/g,
          '',
        );

        return {
          _id: stableNumericId(
            `alibaba-dom-${String(f.uniqueKey ?? f.flightId ?? flightNo)}-${leave}-${priceToman}-${idx}`,
          ),
          airline: String(f.airlineName || f.airlineCode || 'ایرلاین داخلی'),
          logo: String(f.airlineLogo || ''),
          flight_number: flightNo || 'پرواز داخلی',
          origin: String(f.origin || origin),
          destination: String(f.destination || destination),
          departure_time: leave,
          arrival_time: arrive,
          duration: formatDurationMinutes(diffIsoMinutes(leave, arrive)),
          price: priceToman,
          available_seats: Number(f.seat ?? 1),
          stops: f.hasConnection ? 1 : 0,
          flight_class:
            String(f.classType).toUpperCase() === 'C'
              ? 'business'
              : String(f.classType).toUpperCase() === 'F'
                ? 'first'
                : 'economy',
          features,
          provider_name: 'علی‌بابا',
          provider_slug: 'alibaba' as const,
          booking_url: bookingUrl,
        };
      });
  }

  // International route on Alibaba (THR -> IKA for Tehran international)
  const intlOrigin = origin === 'THR' ? 'IKA' : origin;
  const intlDest = destination === 'THR' ? 'IKA' : destination;
  const postRes = await fetchJsonWithTimeout<{ result?: { requestId?: string } }>(
    'https://ws.alibaba.ir/api/v1/flights/international/proposal-requests',
    {
      method: 'POST',
      body: JSON.stringify({
        adult,
        child: 0,
        infant: 0,
        flightClass: params.flightClass || 'economy',
        origin: intlOrigin,
        destination: intlDest,
        departureDate: date,
      }),
    },
  );
  const requestId = postRes?.result?.requestId;
  if (!requestId) return [];

  let proposals: Array<Record<string, unknown>> = [];
  for (let attempt = 0; attempt < 3; attempt++) {
    await new Promise((r) => setTimeout(r, attempt === 0 ? 1800 : 1200));
    const getRes = await fetchJsonWithTimeout<{
      result?: { proposals?: Array<Record<string, unknown>>; isCompleted?: boolean };
    }>(`https://ws.alibaba.ir/api/v1/flights/international/proposal-requests/${requestId}`);
    proposals = getRes?.result?.proposals ?? [];
    if (proposals.length >= 8 || getRes?.result?.isCompleted) break;
  }

  const jalaliDate = toJalaliUrlDate(date);
  const bookingUrl = `https://www.alibaba.ir/international/${intlOrigin}-${intlDest}?adult=${adult}&child=0&infant=0&departing=${jalaliDate}`;

  return proposals
    .filter((p) => Number(p.total ?? 0) > 0)
    .slice(0, 25)
    .map((p, idx) => {
      const group = (p.leavingFlightGroup ?? {}) as Record<string, unknown>;
      const details = (group.flightDetails as Array<Record<string, unknown>> | undefined) ?? [];
      const firstLeg = details[0] ?? {};
      const lastLeg = details[details.length - 1] ?? firstLeg;
      const leave = String(firstLeg.departureDateTime ?? `${date}T00:00:00`);
      const arrive = String(lastLeg.arrivalDateTime ?? leave);
      const priceToman = Math.round(Number(p.total) / 10);
      const stops = Number(group.numberOfStop ?? Math.max(0, details.length - 1));
      const features: string[] = [
        p.isCharter ? 'چارتری' : 'سیستمی',
        stops === 0 ? 'پرواز مستقیم' : `${stops} توقف`,
      ];
      if (group.cabinTypeName) features.push(String(group.cabinTypeName));

      const flightNo = String(firstLeg.flightNumber ?? p.uniqueId ?? '').slice(0, 12);

      return {
        _id: stableNumericId(`alibaba-intl-${String(p.uniqueId ?? flightNo)}-${priceToman}-${idx}`),
        airline: String(group.airlineNamePersian || group.airlineName || 'ایرلاین بین‌المللی'),
        logo: '',
        flight_number: flightNo || 'پرواز خارجی',
        origin: String(group.origin || intlOrigin),
        destination: String(group.destination || intlDest),
        departure_time: leave,
        arrival_time: arrive,
        duration: formatDurationMinutes(
          Number(group.durationMin ?? p.totalDurationMinutes ?? diffIsoMinutes(leave, arrive)),
        ),
        price: priceToman,
        available_seats: Math.max(1, Number(p.seat ?? 4)),
        stops,
        flight_class: 'economy' as const,
        features,
        provider_name: 'علی‌بابا',
        provider_slug: 'alibaba' as const,
        booking_url: bookingUrl,
      };
    });
}

// ─── 2. MrBilit Flights (Domestic & International) ──────────────────────────

export async function crawlMrBilitFlights(params: {
  origin: string;
  destination: string;
  departureDate: string;
  passengers?: number;
}): Promise<CrawledFlight[]> {
  const origin = params.origin.toUpperCase();
  const destination = params.destination.toUpperCase();
  const date = normalizeDate(params.departureDate);
  const adult = Math.max(1, params.passengers ?? 1);
  const domestic = isDomesticRoute(origin, destination);
  const reqOrigin = !domestic && origin === 'THR' ? 'IKA' : origin;
  const reqDest = !domestic && destination === 'THR' ? 'IKA' : destination;

  const res = await fetchJsonWithTimeout<{ Flights?: Array<Record<string, unknown>> }>(
    'https://flight.atighgasht.com/api/Flights',
    {
      method: 'POST',
      body: JSON.stringify({
        AdultCount: adult,
        ChildCount: 0,
        InfantCount: 0,
        CabinClass: 'All',
        Routes: [{ OriginCode: reqOrigin, DestinationCode: reqDest, DepartureDate: date }],
        BilitjaId: null,
      }),
    },
    10000,
  );

  const flights = res?.Flights ?? [];
  const bookingUrl = `https://mrbilit.com/flights/${reqOrigin}-${reqDest}?departureDate=${date}`;

  return flights
    .slice(0, 35)
    .map((f, idx): CrawledFlight | null => {
      const segments = (f.Segments as Array<Record<string, unknown>> | undefined) ?? [];
      const legs = (segments[0]?.Legs as Array<Record<string, unknown>> | undefined) ?? [];
      const firstLeg = legs[0];
      const lastLeg = legs[legs.length - 1] ?? firstLeg;
      if (!firstLeg) return null;

      const prices = (f.Prices as Array<Record<string, unknown>> | undefined) ?? [];
      const bestPrice = prices[0];
      const fares =
        (bestPrice?.PassengerFares as Array<Record<string, unknown>> | undefined) ?? [];
      const adlFare = fares.find((p) => p.PaxType === 'ADL') ?? fares[0];
      const totalRial = Number(adlFare?.TotalFare ?? 0);
      if (totalRial <= 0) return null;

      const priceToman = Math.round(totalRial / 10);
      const capacity = Number(bestPrice?.Capacity ?? 0);
      if (capacity <= 0) return null;

      const airlineObj = (firstLeg.Airline ?? {}) as Record<string, unknown>;
      const airlineName = String(
        airlineObj.PersianTitle || airlineObj.EnglishTitle || firstLeg.AirlineCode || 'ایرلاین',
      );
      const airlineLogo = String(airlineObj.Logo || '');
      const leave = String(firstLeg.DepartureTime ?? '');
      const arrive = String(lastLeg.ArrivalTime ?? leave);
      const flightNo = `${String(firstLeg.AirlineCode ?? '')}-${String(firstLeg.FlightNumber ?? '')}`.replace(
        /^-|-$/g,
        '',
      );
      const stops = Math.max(0, Number(firstLeg.Stops ?? legs.length - 1));

      const features: string[] = [];
      if (bestPrice?.BookingClass) features.push(`کلاس ${String(bestPrice.BookingClass)}`);
      features.push(stops === 0 ? 'پرواز مستقیم' : `${stops} توقف`);
      if (firstLeg.DepartureTerminal) features.push(`ترمینال ${String(firstLeg.DepartureTerminal)}`);

      return {
        _id: stableNumericId(
          `mrbilit-${String(bestPrice?.UniqueId ?? f.Id ?? flightNo)}-${leave}-${priceToman}-${idx}`,
        ),
        airline: airlineName,
        logo: airlineLogo,
        flight_number: flightNo || 'پرواز',
        origin: String(firstLeg.OriginCode || reqOrigin),
        destination: String(lastLeg.DestinationCode || reqDest),
        departure_time: leave,
        arrival_time: arrive,
        duration: formatDurationMinutes(diffIsoMinutes(leave, arrive)),
        price: priceToman,
        available_seats: capacity,
        stops,
        flight_class: 'economy',
        features,
        provider_name: 'مستر بلیط',
        provider_slug: 'mrbilit',
        booking_url: bookingUrl,
      };
    })
    .filter((x): x is CrawledFlight => x !== null);
}

// ─── 3. Alibaba Bus Crawler ─────────────────────────────────────────────────

export async function crawlAlibabaBus(params: {
  origin: string;
  destination: string;
  departureDate: string;
  passengers?: number;
}): Promise<CrawledTransportTrip[]> {
  const originCode = BUS_CITY_CODES[params.origin.trim()];
  const destCode = BUS_CITY_CODES[params.destination.trim()];
  if (!originCode || !destCode) return [];

  const date = normalizeDate(params.departureDate);
  const count = Math.max(1, params.passengers ?? 1);

  const url = `https://ws.alibaba.ir/api/v2/bus/available?orginCityCode=${originCode}&destinationCityCode=${destCode}&requestDate=${date}&passengerCount=${count}`;
  const res = await fetchJsonWithTimeout<{
    result?: { availableList?: Array<Record<string, unknown>> };
  }>(url);

  const list = res?.result?.availableList ?? [];
  const jalaliDate = toJalaliUrlDate(date);
  const bookingUrl = `https://www.alibaba.ir/bus/${originCode}-${destCode}?departing=${jalaliDate}`;

  return list
    .filter((b) => Number(b.price ?? 0) > 0 && Number(b.availableSeats ?? 0) > 0)
    .slice(0, 40)
    .map((b, idx) => {
      const priceToman = Math.round(Number(b.price) / 10);
      const departureIso = String(b.departureDateTime ?? `${date}T${b.departureTime ?? '00:00'}:00`);
      const features: string[] = [];
      if (b.busType) features.push(String(b.busType).trim());
      if (b.orginTerminal) features.push(`مبدا: ${String(b.orginTerminal)}`);
      if (b.destinationTerminal) features.push(`مقصد: ${String(b.destinationTerminal)}`);
      if (b.isRefundable) features.push('قابل استرداد');

      return {
        _id: stableNumericId(
          `alibaba-bus-${String(b.uniqueServiceToken ?? b.companyCode)}-${departureIso}-${priceToman}-${idx}`,
        ),
        transport_type: 'bus' as const,
        company: String(b.companyName || 'تعاونی اتوبوسرانی').replace(/\s+/g, ' ').trim(),
        logo: String(b.logoPath || ''),
        trip_number: String(b.companyCode || 'BUS'),
        origin: String(b.orginCityName || params.origin),
        destination: String(b.destinationCityName || params.destination),
        departure_time: departureIso,
        arrival_time: String(b.departureTime || ''),
        duration: 'مسیر جاده‌ای',
        price: priceToman,
        available_seats: Number(b.availableSeats ?? 1),
        features: features.slice(0, 4),
        provider_name: 'علی‌بابا',
        provider_slug: 'alibaba' as const,
        booking_url: bookingUrl,
      };
    });
}

// ─── 4. Alibaba Train Crawler ───────────────────────────────────────────────

export async function crawlAlibabaTrain(params: {
  origin: string;
  destination: string;
  departureDate: string;
  passengers?: number;
}): Promise<CrawledTransportTrip[]> {
  const originCode = TRAIN_STATION_CODES[params.origin.trim()];
  const destCode = TRAIN_STATION_CODES[params.destination.trim()];
  if (!originCode || !destCode) return [];

  const date = normalizeDate(params.departureDate);
  const count = Math.max(1, params.passengers ?? 1);

  const postRes = await fetchJsonWithTimeout<{ result?: { requestId?: string } }>(
    'https://ws.alibaba.ir/api/v2/train/available',
    {
      method: 'POST',
      body: JSON.stringify({
        origin: originCode,
        destination: destCode,
        departureDate: date,
        passengerCount: count,
        ticketType: 'Family',
        isExclusiveCompartment: false,
      }),
    },
  );
  const requestId = postRes?.result?.requestId;
  if (!requestId) return [];

  let departing: Array<Record<string, unknown>> = [];
  for (let attempt = 0; attempt < 3; attempt++) {
    await new Promise((r) => setTimeout(r, attempt === 0 ? 1400 : 900));
    const getRes = await fetchJsonWithTimeout<{
      result?: { departing?: Array<Record<string, unknown>>; isCompleted?: boolean };
    }>(`https://ws.alibaba.ir/api/v2/train/available/${requestId}`);
    departing = getRes?.result?.departing ?? [];
    if (departing.length > 0 && getRes?.result?.isCompleted) break;
    if (departing.length >= 10) break;
  }

  const jalaliDate = toJalaliUrlDate(date);
  const bookingUrl = `https://www.alibaba.ir/train/${originCode}-${destCode}?adult=${count}&child=0&infant=0&departing=${jalaliDate}&ticketType=Family&isExclusive=false`;

  return departing
    .filter((t) => Number(t.cost ?? t.fullPrice ?? 0) > 0)
    .slice(0, 35)
    .map((t, idx) => {
      const priceToman = Math.round(Number(t.cost ?? t.fullPrice) / 10);
      const departureIso = String(t.departureDateTime ?? `${date}T00:00:00`);
      const arrivalTimeRaw = String(t.timeOfArrival ?? '');
      const arrivalDisplay = arrivalTimeRaw ? arrivalTimeRaw.slice(0, 5) : '';

      const features: string[] = [];
      if (t.wagonName) features.push(String(t.wagonName).trim());
      if (t.isCompartment && t.compartmentCapacity) {
        features.push(`کوپه ${t.compartmentCapacity} نفره`);
      }
      if (t.hasAirCondition) features.push('تهویه مطبوع');
      if (t.hasMedia) features.push('سیستم صوتی و تصویری');

      const seats = Number(t.seat ?? 0);

      return {
        _id: stableNumericId(
          `alibaba-train-${String(t.proposalId ?? t.trainNumber)}-${departureIso}-${priceToman}-${idx}`,
        ),
        transport_type: 'train' as const,
        company: String(t.companyName || 'قطار مسافری'),
        logo: '',
        trip_number: `قطار ${String(t.trainNumber ?? '')}`.trim(),
        origin: params.origin,
        destination: params.destination,
        departure_time: departureIso,
        arrival_time: arrivalDisplay || departureIso,
        duration: 'مسیر ریلی',
        price: priceToman,
        available_seats: seats,
        features: features.slice(0, 4),
        provider_name: 'علی‌بابا',
        provider_slug: 'alibaba' as const,
        booking_url: bookingUrl,
      };
    });
}

// ─── 5. Jabama Stays / Hotels Crawler ───────────────────────────────────────

const STAY_TYPE_LABELS: Record<string, string> = {
  hotel: 'هتل',
  boutiquehotel: 'بوتیک هتل',
  apartmenthotel: 'هتل آپارتمان',
  villa: 'ویلا',
  apartment: 'آپارتمان',
  suite: 'سوئیت',
  ecotourism: 'اقامتگاه بوم‌گردی',
  cottage: 'کلبه',
  hostel: 'هاستل',
  complex: 'مجتمع اقامتی',
  stay: 'اقامتگاه',
};

function resolveJabamaCityKey(cityInput: string): string {
  const normalized = cityInput.trim().toLowerCase();
  if (JABAMA_CITY_SLUGS[normalized]) return normalized;
  for (const [key, info] of Object.entries(JABAMA_CITY_SLUGS)) {
    if (info.label === cityInput.trim()) return key;
  }
  return 'mashhad';
}

export async function crawlJabamaStays(
  cityKey = 'mashhad',
  limit = 18,
  options?: { checkIn?: string; checkOut?: string; guests?: number },
): Promise<CrawledStay[]> {
  const resolvedKey = resolveJabamaCityKey(cityKey);
  const cityInfo = JABAMA_CITY_SLUGS[resolvedKey] ?? JABAMA_CITY_SLUGS.mashhad;
  const url = `https://gw.jabama.com/api/v4/keyword/${cityInfo.slug}?page-number=1&page-size=${limit}`;

  const res = await fetchJsonWithTimeout<{
    result?: { items?: Array<Record<string, unknown>> };
  }>(url, {
    method: 'POST',
    body: JSON.stringify({ 'page-size': limit, 'page-number': 1 }),
  });

  const items = res?.result?.items ?? [];

  const qs = new URLSearchParams();
  if (options?.checkIn && /^\d{4}-\d{2}-\d{2}$/.test(options.checkIn)) {
    qs.set('checkIn', options.checkIn);
  }
  if (options?.checkOut && /^\d{4}-\d{2}-\d{2}$/.test(options.checkOut)) {
    qs.set('checkOut', options.checkOut);
  }
  if (options?.guests && options.guests > 0) {
    qs.set('capacity', String(options.guests));
  }
  const querySuffix = qs.toString() ? `?${qs.toString()}` : '';

  return items
    .map((item): CrawledStay | null => {
      const code = Number(item.code ?? 0);
      if (!code) return null;
      const priceObj = (item.price ?? {}) as Record<string, unknown>;
      const rial = Number(priceObj.discountedPrice ?? priceObj.perNight ?? priceObj.mainPrice ?? 0);
      if (rial <= 0) return null;

      const loc = (item.location ?? {}) as Record<string, unknown>;
      const rate = (item.rate_review ?? {}) as Record<string, unknown>;
      const images = (item.images as string[] | undefined) ?? [];
      const cap = (item.capacity ?? {}) as Record<string, unknown>;
      const stayType = String(item.type || 'stay');
      const normalizedType = stayType.toLowerCase().replace(/[-_\s]/g, '');

      return {
        id: String(item.id ?? code),
        code,
        name: String(item.name || 'اقامتگاه'),
        city: String(loc.city || cityInfo.label),
        province: String(loc.province || ''),
        pricePerNight: Math.round(rial / 10),
        rating: Number(rate.score ?? 0),
        reviewsCount: Number(rate.count ?? 0),
        image: images[0] || '/kish.webp',
        type: stayType,
        typeLabel: STAY_TYPE_LABELS[normalizedType] || 'هتل و اقامتگاه',
        capacity: Number(cap.base ?? 2),
        providerName: 'جاباما',
        providerSlug: 'jabama',
        bookingUrl: `https://www.jabama.com/stay/${stayType}-${code}${querySuffix}`,
      };
    })
    .filter((x): x is CrawledStay => x !== null);
}
