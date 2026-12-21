/**
 * Live Iranian travel providers crawler
 * (Alibaba.ir, MrBilit.com, Jabama.com, SnappTrip.com, FlyToday.ir).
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
  'THR', 'MHD', 'IFN', 'SYZ', 'TBZ', 'KIH', 'AWZ', 'AZD', 'BND', 'RAS',
  'GSM', 'KER', 'KSH', 'OMH', 'ZAH', 'SRY', 'GBT', 'ADU', 'BUZ', 'ABD',
  'AKW', 'AEU', 'AJK', 'OMI', 'IHR', 'IIL', 'BJB', 'BXR', 'BDH', 'IAQ',
  'XBJ', 'PFQ', 'JSK', 'JAR', 'JYR', 'ZBR', 'KHK', 'KHD', 'KHY', 'DEF',
  'RZR', 'RJN', 'ACZ', 'JWN', 'AFZ', 'SAR', 'TQZ', 'SNX', 'SDG', 'SYJ',
  'RUD', 'CQD', 'TCX', 'PGU', 'KKS', 'PYK', 'KLM', 'GCH', 'GND', 'MDN',
  'LRR', 'LFM', 'IMQ', 'MRX', 'ACP', 'NSH', 'HDM', 'YES',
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
  کرج: '15310000',
  ارومیه: '57310000',
  اردبیل: '97310000',
  کاشان: '21320000',
  ایلام: '77310000',
  بوشهر: '91310000',
  شهرکرد: '81310000',
  بیرجند: '33310000',
  بجنورد: '32310000',
  آبادان: '36320000',
  دزفول: '36330000',
  زنجان: '67310000',
  سمنان: '85310000',
  شاهرود: '85320000',
  زاهدان: '61310000',
  قزوین: '18310000',
  سنندج: '51310000',
  کرمانشاه: '71310000',
  یاسوج: '93310000',
  گرگان: '97310000',
  خرم‌آباد: '83310000',
  ساری: '16310000',
  اراک: '73310000',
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

export type ProviderSlug = 'alibaba' | 'mrbilit' | 'jabama' | 'snapptrip' | 'flytoday';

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
  options?: { checkIn?: string; checkOut?: string; guests?: number; page?: number },
): Promise<CrawledStay[]> {
  const resolvedKey = resolveJabamaCityKey(cityKey);
  const cityInfo = JABAMA_CITY_SLUGS[resolvedKey] ?? JABAMA_CITY_SLUGS.mashhad;
  const page = Math.max(1, options?.page ?? 1);
  const url = `https://gw.jabama.com/api/v4/keyword/${cityInfo.slug}?page-number=${page}&page-size=${limit}`;

  const res = await fetchJsonWithTimeout<{
    result?: { items?: Array<Record<string, unknown>> };
  }>(url, {
    method: 'POST',
    body: JSON.stringify({ 'page-size': limit, 'page-number': page }),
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


// ─── 6. SnappTrip Flights (Domestic & International) ────────────────────────

const SNAPPTRIP_HEADERS: Record<string, string> = {
  'Accept-Language': 'fa',
  channel: 'website',
  Origin: 'https://www.snapptrip.com',
  Referer: 'https://www.snapptrip.com/',
};

export async function crawlSnappTripFlights(params: {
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
  const reqOrigin = !domestic && origin === 'THR' ? 'IKA' : origin;
  const reqDest = !domestic && destination === 'THR' ? 'IKA' : destination;

  const cabinMap: Record<string, string> = {
    economy: 'ECONOMY',
    business: 'BUSINESS',
    first: 'FIRST',
  };
  const cabinType = cabinMap[(params.flightClass || 'economy').toLowerCase()] || 'ECONOMY';

  const endpoint = domestic
    ? 'https://flight.snapptrip.com/dom-flights/v1/one-way/search'
    : 'https://ift.snapptrip.com/api/listing/v1/one-way/search';

  const payload = domestic
    ? {
        origin: reqOrigin,
        destination: reqDest,
        departureDate: date,
        adultCount: adult,
        childCount: 0,
        infantCount: 0,
      }
    : {
        origin: reqOrigin,
        destination: reqDest,
        originIsCity: false,
        destinationIsCity: true,
        adultCount: adult,
        childCount: 0,
        infantCount: 0,
        departureDate: date,
        cabinType,
      };

  const res = await fetchJsonWithTimeout<{
    airfares?: Array<Record<string, unknown>>;
  }>(
    endpoint,
    {
      method: 'POST',
      headers: SNAPPTRIP_HEADERS,
      body: JSON.stringify(payload),
    },
    10000,
  );

  const airfares = res?.airfares ?? [];
  const bookingUrl = domestic
    ? `https://www.snapptrip.com/flights/${reqOrigin}_city/${reqDest}_city?departDate=${date}&adults=${adult}&children=0&infants=0`
    : `https://www.snapptrip.com/inter-flights/${reqOrigin}/${reqDest}?departDate=${date}&adults=${adult}&children=0&infants=0`;

  return airfares
    .slice(0, 35)
    .map((af, idx): CrawledFlight | null => {
      const routes = (af.routes as Array<Record<string, unknown>> | undefined) ?? [];
      const firstRoute = routes[0];
      const segments = (firstRoute?.segments as Array<Record<string, unknown>> | undefined) ?? [];
      const firstSeg = segments[0];
      const lastSeg = segments[segments.length - 1] ?? firstSeg;
      if (!firstSeg) return null;

      const pricing = (af.pricing ?? {}) as Record<string, unknown>;
      const pricingDetails =
        (pricing.pricingDetails as Array<Record<string, unknown>> | undefined) ?? [];
      const adlDetail = pricingDetails.find((p) => p.passengerType === 'ADULT');
      const adultRial = Number(
        adlDetail?.payablePrice ??
          adlDetail?.basePrice ??
          pricing.totalPayablePrice ??
          pricing.totalBasePrice ??
          0,
      );
      if (adultRial <= 0) return null;

      const priceToman = Math.round(adultRial / 10);
      const seats = Number(firstSeg.seatsRemaining ?? 4);
      if (seats <= 0) return null;

      const airlineInfo = (firstSeg.carrierAirlineInfo ?? {}) as Record<string, unknown>;
      const airlineCode = String(
        airlineInfo.airlineCode || firstSeg.carrierAirlineCode || af.airlineCode || '',
      );
      const airlineName = String(airlineInfo.airlineName || airlineCode || 'ایرلاین');
      const leave = String(firstSeg.departureDateTime ?? `${date}T00:00:00`);
      const arrive = String(lastSeg.arrivalDateTime ?? leave);
      const durationMin = Number(
        firstRoute?.totalJourneyDuration ?? firstSeg.journeyDuration ?? diffIsoMinutes(leave, arrive),
      );
      const stops = Math.max(0, segments.length - 1);
      const flightNo = `${airlineCode}-${String(firstSeg.flightNumber ?? '')}`.replace(/^-|-$/g, '');

      const features: string[] = [];
      features.push(firstSeg.isCharter ? 'چارتری' : 'سیستمی');
      features.push(stops === 0 ? 'پرواز مستقیم' : `${stops} توقف`);
      if (firstSeg.equipment) features.push(String(firstSeg.equipment));
      if (firstSeg.fareClass) features.push(`کلاس ${String(firstSeg.fareClass)}`);

      const segCabin = String(firstSeg.cabinType || '').toUpperCase();
      const flightClass: CrawledFlight['flight_class'] =
        segCabin === 'BUSINESS' ? 'business' : segCabin === 'FIRST' ? 'first' : 'economy';

      return {
        _id: stableNumericId(
          `snapptrip-flight-${String(af.id ?? flightNo)}-${leave}-${priceToman}-${idx}`,
        ),
        airline: airlineName,
        logo: airlineCode
          ? `https://fs.snapptrip.com/assets/airlines/48x48/${airlineCode}.png`
          : '',
        flight_number: flightNo || 'پرواز',
        origin: String(firstRoute?.originAirportCode || reqOrigin),
        destination: String(firstRoute?.destinationAirportCode || reqDest),
        departure_time: leave,
        arrival_time: arrive,
        duration: formatDurationMinutes(durationMin),
        price: priceToman,
        available_seats: seats,
        stops,
        flight_class: flightClass,
        features: features.slice(0, 4),
        provider_name: 'اسنپ‌تریپ',
        provider_slug: 'snapptrip',
        booking_url: bookingUrl,
      };
    })
    .filter((x): x is CrawledFlight => x !== null);
}

// ─── 7. SnappTrip Bus Crawler ───────────────────────────────────────────────

export const SNAPPTRIP_BUS_CITIES: Record<string, string> = {
  تهران: 'Tehran',
  مشهد: 'Mashhad',
  اصفهان: 'Esfahan',
  شیراز: 'Shiraz',
  تبریز: 'Tabriz',
  رشت: 'Rasht',
  اهواز: 'Ahvaz',
  همدان: 'Hamedan',
  یزد: 'Yazd',
  قم: 'Qom',
  کرمان: 'Kerman',
  بندرعباس: 'BandarAbbas',
  کرج: 'Karaj',
  ارومیه: 'Urmia',
  اردبیل: 'Ardabil',
  کاشان: 'Kashan',
  ایلام: 'Ilam',
  بوشهر: 'Bushehr',
  شهرکرد: 'Shahrekord',
  بیرجند: 'Birjand',
  بجنورد: 'Bojnurd',
  آبادان: 'Abadan',
  دزفول: 'Dezful',
  زنجان: 'Zanjan',
  سمنان: 'Semnan',
  شاهرود: 'Shahroud',
  زاهدان: 'Zahedan',
  قزوین: 'Qazvin',
  سنندج: 'Sanandaj',
  کرمانشاه: 'Kermanshah',
  یاسوج: 'Yasuj',
  گرگان: 'Gorgan',
  خرم‌آباد: 'Khorramabad',
  ساری: 'Sari',
  اراک: 'Arak',
};

export async function crawlSnappTripBus(params: {
  origin: string;
  destination: string;
  departureDate: string;
}): Promise<CrawledTransportTrip[]> {
  const originEn = SNAPPTRIP_BUS_CITIES[params.origin.trim()];
  const destEn = SNAPPTRIP_BUS_CITIES[params.destination.trim()];
  if (!originEn || !destEn) return [];

  const date = normalizeDate(params.departureDate);
  const url = `https://fp.snapptrip.com/bus-listing-go/v2/availability/${originEn}/to/${destEn}/on/${date}`;

  const res = await fetchJsonWithTimeout<{
    solutions?: Array<Record<string, unknown>>;
  }>(url, { headers: SNAPPTRIP_HEADERS }, 9000);

  const list = res?.solutions ?? [];
  const bookingUrl = `https://www.snapptrip.com/bus/${originEn}/${destEn}?departDate=${date}`;

  return list
    .filter((b) => Number(b.finalPrice ?? b.price ?? 0) > 0 && Number(b.capacity ?? 0) > 0)
    .slice(0, 40)
    .map((b, idx) => {
      const priceToman = Math.round(Number(b.finalPrice ?? b.price) / 10);
      const companyObj = (b.company ?? {}) as Record<string, unknown>;
      const originTerm = (b.originTerminal ?? {}) as Record<string, unknown>;
      const destTerm = (b.destinationTerminal ?? {}) as Record<string, unknown>;
      const departureIso = String(
        b.departureDatetime ?? `${date}T${String(b.departureTime ?? '00:00')}:00`,
      );
      const arrivalIso = String(b.arrivalDatetime ?? '');
      const durationMin = Number(b.journeyDuration ?? 0);

      const features: string[] = [];
      if (b.busDescription) features.push(String(b.busDescription).trim());
      else if (b.busType) features.push(String(b.busType).trim());
      if (originTerm.name) features.push(`مبدا: ${String(originTerm.name)}`);
      if (destTerm.name) features.push(`مقصد: ${String(destTerm.name)}`);

      return {
        _id: stableNumericId(
          `snapptrip-bus-${String(companyObj.name ?? '')}-${departureIso}-${priceToman}-${idx}`,
        ),
        transport_type: 'bus' as const,
        company: String(companyObj.name || 'تعاونی اتوبوسرانی').replace(/\s+/g, ' ').trim(),
        logo: '',
        trip_number: String(b.serviceId || `BUS-${idx + 1}`),
        origin: String(b.originCity || params.origin),
        destination: String(b.destinationCity || params.destination),
        departure_time: departureIso,
        arrival_time: arrivalIso || String(b.departureTime || ''),
        duration: durationMin > 0 ? formatDurationMinutes(durationMin) : 'مسیر جاده‌ای',
        price: priceToman,
        available_seats: Number(b.capacity ?? 1),
        features: features.slice(0, 4),
        provider_name: 'اسنپ‌تریپ',
        provider_slug: 'snapptrip' as const,
        booking_url: bookingUrl,
      };
    });
}

// ─── 8. SnappTrip Train Crawler ─────────────────────────────────────────────

export const SNAPPTRIP_TRAIN_STATIONS: Record<string, string> = {
  تهران: 'Tehran',
  مشهد: 'Mashhad',
  اصفهان: 'Isfahan',
  شیراز: 'Shiraz',
  تبریز: 'Tabriz',
  یزد: 'Yazd',
  بندرعباس: 'BandarAbbas',
  قم: 'Qom',
  کرمان: 'Kerman',
  اهواز: 'Ahvaz',
};

const TRAIN_FEATURE_FA: Record<string, string> = {
  AIR_CONDITION: 'تهویه مطبوع',
  MEDIA: 'سیستم صوتی و تصویری',
  WIFI: 'اینترنت وای‌فای',
  FOOD: 'پذیرایی',
};

export async function crawlSnappTripTrain(params: {
  origin: string;
  destination: string;
  departureDate: string;
  passengers?: number;
}): Promise<CrawledTransportTrip[]> {
  const originEn = SNAPPTRIP_TRAIN_STATIONS[params.origin.trim()];
  const destEn = SNAPPTRIP_TRAIN_STATIONS[params.destination.trim()];
  if (!originEn || !destEn) return [];

  const date = normalizeDate(params.departureDate);
  const count = Math.max(1, params.passengers ?? 1);

  const res = await fetchJsonWithTimeout<{
    solutions?: { solutions?: Array<Record<string, unknown>> };
  }>(
    'https://train.snapptrip.com/listing/v2/search',
    {
      method: 'POST',
      headers: SNAPPTRIP_HEADERS,
      body: JSON.stringify({
        origin: originEn,
        destination: destEn,
        moveDate: date,
        adultCount: count,
        childCount: 0,
        infantCount: 0,
        ticketType: 'NORMAL',
        isExclusive: false,
      }),
    },
    9000,
  );

  const list = res?.solutions?.solutions ?? [];
  const bookingUrl = `https://www.snapptrip.com/train-ticket/${originEn}/${destEn}?departDate=${date}&adults=${count}`;

  return list
    .map((t, idx): CrawledTransportTrip | null => {
      const pricing = (t.pricing ?? {}) as Record<string, unknown>;
      const adultPricing = (pricing.adult ?? {}) as Record<string, unknown>;
      const rial = Number(
        adultPricing.finalPrice ?? adultPricing.ticketPrice ?? pricing.totalPayablePrice ?? 0,
      );
      if (rial <= 0) return null;

      const priceToman = Math.round(rial / 10);
      const departureIso = String(t.departureDateTime ?? `${date}T00:00:00`);
      const arrivalDisplay = String(t.arrivalTime ?? '').slice(0, 5);
      const durationMin = Number(t.duration ?? 0);

      const features: string[] = [];
      if (t.wagonName) features.push(String(t.wagonName).trim());
      if (t.isCompartment && t.compartmentCapacity) {
        features.push(`کوپه ${String(t.compartmentCapacity)} نفره`);
      }
      const rawFeatures = (t.features as string[] | undefined) ?? [];
      for (const f of rawFeatures) {
        if (TRAIN_FEATURE_FA[f]) features.push(TRAIN_FEATURE_FA[f]);
      }

      return {
        _id: stableNumericId(
          `snapptrip-train-${String(t.trainNumber ?? idx)}-${departureIso}-${priceToman}-${idx}`,
        ),
        transport_type: 'train',
        company: String(t.trainCompany || 'قطار مسافری'),
        logo: '',
        trip_number: `قطار ${String(t.trainNumber ?? '')}`.trim(),
        origin: String(t.originName || params.origin),
        destination: String(t.destinationName || params.destination),
        departure_time: departureIso,
        arrival_time: arrivalDisplay || departureIso,
        duration: durationMin > 0 ? formatDurationMinutes(durationMin) : 'مسیر ریلی',
        price: priceToman,
        available_seats: Number(t.seatsRemaining ?? 0),
        features: features.slice(0, 4),
        provider_name: 'اسنپ‌تریپ',
        provider_slug: 'snapptrip',
        booking_url: bookingUrl,
      };
    })
    .filter((x): x is CrawledTransportTrip => x !== null)
    .slice(0, 35);
}

// ─── 9. SnappTrip Hotels / Stays Crawler ────────────────────────────────────

export const SNAPPTRIP_HOTEL_CITIES: Record<
  string,
  { id: number; faUrl: string; label: string }
> = {
  mashhad: { id: 6497, faUrl: 'مشهد', label: 'مشهد' },
  kish: { id: 6918, faUrl: 'کیش', label: 'کیش' },
  tehran: { id: 6433, faUrl: 'تهران', label: 'تهران' },
  shiraz: { id: 6640, faUrl: 'شیراز', label: 'شیراز' },
  isfahan: { id: 6326, faUrl: 'اصفهان', label: 'اصفهان' },
  rasht: { id: 6814, faUrl: 'رشت', label: 'رشت' },
  tabriz: { id: 6220, faUrl: 'تبریز', label: 'تبریز' },
  qeshm: { id: 6931, faUrl: 'قشم', label: 'قشم' },
  yazd: { id: 6969, faUrl: 'یزد', label: 'یزد' },
  ramsar: { id: 6857, faUrl: 'رامسر', label: 'رامسر' },
  chalus: { id: 6864, faUrl: 'چالوس', label: 'چالوس' },
  sari: { id: 6870, faUrl: 'ساری', label: 'ساری' },
  bandar_abbas: { id: 6926, faUrl: 'بندر-عباس', label: 'بندرعباس' },
  kerman: { id: 6713, faUrl: 'کرمان', label: 'کرمان' },
};

function resolveSnappTripCityKey(cityInput: string): string {
  const normalized = cityInput.trim().toLowerCase();
  if (SNAPPTRIP_HOTEL_CITIES[normalized]) return normalized;
  for (const [key, info] of Object.entries(SNAPPTRIP_HOTEL_CITIES)) {
    if (info.label === cityInput.trim()) return key;
  }
  return 'mashhad';
}

export async function crawlSnappTripStays(
  cityKey = 'mashhad',
  limit = 16,
  options?: { checkIn?: string; checkOut?: string; guests?: number; page?: number },
): Promise<{ items: CrawledStay[]; hasMore: boolean }> {
  const resolvedKey = resolveSnappTripCityKey(cityKey);
  const cityInfo = SNAPPTRIP_HOTEL_CITIES[resolvedKey] ?? SNAPPTRIP_HOTEL_CITIES.mashhad;
  const page = Math.max(1, options?.page ?? 1);
  const checkIn = normalizeDate(options?.checkIn);
  const checkOut =
    options?.checkOut && /^\d{4}-\d{2}-\d{2}$/.test(options.checkOut) && options.checkOut > checkIn
      ? options.checkOut
      : new Date(new Date(checkIn).getTime() + 86400000).toISOString().slice(0, 10);

  const nights = Math.max(
    1,
    Math.round((new Date(checkOut).getTime() - new Date(checkIn).getTime()) / 86400000),
  );

  const url = `https://hapi.snapptrip.com/hotel/api/v2/search-city?token=Jek&city_id=${cityInfo.id}&checkin=${checkIn}&checkout=${checkOut}&page=${page}&limit=${limit}`;

  const res = await fetchJsonWithTimeout<{
    success?: boolean;
    total_pages?: number;
    page?: number;
    data?: Array<Record<string, unknown>>;
  }>(url, { headers: SNAPPTRIP_HEADERS }, 9000);

  const list = res?.data ?? [];
  const totalPages = Number(res?.total_pages ?? 1);

  const items = list
    .map((h): CrawledStay | null => {
      const idNum = Number(h.id ?? 0);
      if (!idNum) return null;
      const priceToman = Math.round(Number(h.price_off ?? h.price ?? 0));
      if (priceToman <= 0) return null;

      const cover = (h.cover_media ?? {}) as Record<string, unknown>;
      const mediaPath = String(cover.media || '');
      const image = mediaPath
        ? mediaPath.startsWith('http')
          ? mediaPath
          : `https://store.snapptrip.com${mediaPath.replace(/^\/domestic-hotel\//, '/domestic-hotel/350x350/')}`
        : '/kish.webp';

      const reviews = (h.reviews ?? {}) as Record<string, unknown>;
      const ratingRaw = Number(reviews.ptp_ratings ?? h.stars ?? 0);
      const rating = Number.isFinite(ratingRaw) ? Math.round(ratingRaw * 10) / 10 : 0;
      const reviewsCount = Number(reviews.ptp_reviews ?? 0) || 0;

      const accType = String(h.accommodation_type || 'هتل').trim();
      const rawTitle = String(h.title || 'هتل').trim();
      const fullName = rawTitle.startsWith(accType) ? rawTitle : `${accType} ${rawTitle}`;
      const hotelSlug = String(h.fa_url || h.url || '');
      const bookingUrl = hotelSlug
        ? `https://www.snapptrip.com/${encodeURIComponent('رزرو-هتل')}/${encodeURIComponent(cityInfo.faUrl)}/${encodeURIComponent(hotelSlug)}?date_from=${checkIn}&nights=${nights}`
        : `https://www.snapptrip.com/${encodeURIComponent('رزرو-هتل')}/${encodeURIComponent(cityInfo.faUrl)}?date_from=${checkIn}&nights=${nights}`;

      return {
        id: `st-${idNum}`,
        code: idNum,
        name: fullName,
        city: String(h.city_title || cityInfo.label),
        province: '',
        pricePerNight: priceToman,
        rating,
        reviewsCount,
        image,
        type: String(h.accommodation_title || 'hotel').toLowerCase(),
        typeLabel: accType || 'هتل',
        capacity: Math.max(1, options?.guests ?? 2),
        providerName: 'اسنپ‌تریپ',
        providerSlug: 'snapptrip',
        bookingUrl,
      };
    })
    .filter((x): x is CrawledStay => x !== null);

  return {
    items,
    hasMore: page < totalPages && list.length > 0,
  };
}

// ─── 10. FlyToday Flights & Trains Crawler ──────────────────────────────────

let cachedFlyTodayApiBase: { url: string; expiresAt: number } | null = null;

async function resolveFlyTodayApiBase(): Promise<string> {
  const envBase = process.env.FLYTODAY_API_BASE?.trim();
  if (envBase) return envBase.replace(/\/$/, '');

  const now = Date.now();
  if (cachedFlyTodayApiBase && cachedFlyTodayApiBase.expiresAt > now) {
    return cachedFlyTodayApiBase.url;
  }

  let resolved = 'https://api.flytoday.ir/api';
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 3500);
    try {
      const res = await fetch('https://www.flytoday.ir/', {
        headers: { 'User-Agent': REQUEST_HEADERS['User-Agent'] },
        signal: controller.signal,
        cache: 'no-store',
      });
      if (res.ok) {
        const html = await res.text();
        const match = html.match(/baseURL\\?":\\?"(https?:\/\/[^"\\]+)\\?"/);
        if (match?.[1]) {
          resolved = match[1].replace(/\/$/, '');
        }
      }
    } finally {
      clearTimeout(timer);
    }
  } catch {
    // Fallback to default FlyToday API host
  }

  cachedFlyTodayApiBase = { url: resolved, expiresAt: now + 10 * 60 * 1000 };
  return resolved;
}

const FLYTODAY_HEADERS: Record<string, string> = {
  Origin: 'https://www.flytoday.ir',
  Referer: 'https://www.flytoday.ir/',
  'Accept-Language': 'fa-IR',
};

export async function crawlFlyTodayFlights(params: {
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
  const reqOrigin = !domestic && origin === 'THR' ? 'IKA' : origin;
  const reqDest = !domestic && destination === 'THR' ? 'IKA' : destination;

  const cabinCode =
    params.flightClass === 'business' ? 'C' : params.flightClass === 'first' ? 'F' : 'Y';
  const baseUrl = await resolveFlyTodayApiBase();

  const res = await fetchJsonWithTimeout<{
    pricedItineraries?: Array<Record<string, unknown>>;
    result?: { pricedItineraries?: Array<Record<string, unknown>> };
  }>(
    `${baseUrl}/V3/flight/search`,
    {
      method: 'POST',
      headers: FLYTODAY_HEADERS,
      body: JSON.stringify({
        pricingSourceType: 0,
        adultCount: adult,
        childCount: 0,
        infantCount: 0,
        travelPreference: {
          cabinType: cabinCode,
          maxStopsQuantity: 'All',
          airTripType: 'OneWay',
        },
        originDestinationInformations: [
          {
            departureDateTime: date,
            destinationLocationCode: reqDest,
            destinationType: 1,
            originLocationCode: reqOrigin,
            originType: 1,
          },
        ],
        isJalali: false,
      }),
    },
    5500,
  );

  const itineraries = res?.pricedItineraries ?? res?.result?.pricedItineraries ?? [];
  const bookingUrl = `https://www.flytoday.ir/flight/search?departure=${reqOrigin},1&arrival=${reqDest},1&departureDate=${date}&adt=${adult}&chd=0&inf=0&cabin=1&isDomestic=${domestic}`;

  return itineraries
    .slice(0, 35)
    .map((it, idx): CrawledFlight | null => {
      const odo =
        (it.originDestinationOptions as Array<Record<string, unknown>> | undefined) ?? [];
      const segments =
        (odo[0]?.flightSegments as Array<Record<string, unknown>> | undefined) ?? [];
      const firstSeg = segments[0];
      const lastSeg = segments[segments.length - 1] ?? firstSeg;
      if (!firstSeg) return null;

      const pricingInfo = (it.airItineraryPricingInfo ?? {}) as Record<string, unknown>;
      const itinTotal = (pricingInfo.itinTotalFare ?? {}) as Record<string, unknown>;
      const totalRial = Number(itinTotal.totalFare ?? itinTotal.baseFare ?? 0);
      if (totalRial <= 0) return null;

      const priceToman = Math.round(totalRial / 10);
      const seats = Number(firstSeg.seatsRemaining ?? 4);
      if (seats <= 0) return null;

      const airlineCode = String(
        firstSeg.marketingAirlineCode || it.validatingAirlineCode || '',
      );
      const airlineName = String(
        firstSeg.marketingAirlineNamePersian ||
          firstSeg.marketingAirlineName ||
          airlineCode ||
          'ایرلاین',
      );
      const leave = String(firstSeg.departureDateTime ?? `${date}T00:00:00`);
      const arrive = String(lastSeg.arrivalDateTime ?? leave);
      const stops = Math.max(0, segments.length - 1);
      const flightNo = `${airlineCode}-${String(firstSeg.flightNumber ?? '')}`.replace(
        /^-|-$/g,
        '',
      );

      const features: string[] = [];
      features.push(it.isCharter ? 'چارتری' : 'سیستمی');
      features.push(stops === 0 ? 'پرواز مستقیم' : `${stops} توقف`);
      if (firstSeg.baggage) features.push(`بار ${String(firstSeg.baggage)}`);

      return {
        _id: stableNumericId(
          `flytoday-flight-${String(it.fareSourceCode ?? flightNo)}-${leave}-${priceToman}-${idx}`,
        ),
        airline: airlineName,
        logo: airlineCode ? `https://cdn-a.flytoday.ir/airlines/${airlineCode}.png` : '',
        flight_number: flightNo || 'پرواز',
        origin: String(firstSeg.departureAirportLocationCode || reqOrigin),
        destination: String(lastSeg.arrivalAirportLocationCode || reqDest),
        departure_time: leave,
        arrival_time: arrive,
        duration: formatDurationMinutes(
          Number(odo[0]?.journeyDurationPerMinute ?? diffIsoMinutes(leave, arrive)),
        ),
        price: priceToman,
        available_seats: seats,
        stops,
        flight_class:
          cabinCode === 'C' ? 'business' : cabinCode === 'F' ? 'first' : 'economy',
        features: features.slice(0, 4),
        provider_name: 'فلای‌تودی',
        provider_slug: 'flytoday',
        booking_url: bookingUrl,
      };
    })
    .filter((x): x is CrawledFlight => x !== null);
}

export async function crawlFlyTodayTrain(params: {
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
  const baseUrl = await resolveFlyTodayApiBase();

  const res = await fetchJsonWithTimeout<{
    trains?: Array<Record<string, unknown>>;
    departing?: Array<Record<string, unknown>>;
    result?: {
      trains?: Array<Record<string, unknown>>;
      departing?: Array<Record<string, unknown>>;
    };
  }>(
    `${baseUrl}/V2/DomesticRails/Search`,
    {
      method: 'POST',
      headers: FLYTODAY_HEADERS,
      body: JSON.stringify({
        originStationCode: originCode,
        destinationStationCode: destCode,
        departureDate: date,
        adultCount: count,
        childCount: 0,
        infantCount: 0,
        ticketType: 1,
        isExclusive: false,
      }),
    },
    5500,
  );

  const list =
    res?.trains ?? res?.departing ?? res?.result?.trains ?? res?.result?.departing ?? [];
  const bookingUrl = `https://www.flytoday.ir/train/search?departure=${originCode}&arrival=${destCode}&departureDate=${date}&adt=${count}&chd=0&inf=0&ticketType=1`;

  return list
    .map((t, idx): CrawledTransportTrip | null => {
      const rial = Number(t.fullPrice ?? t.cost ?? t.price ?? 0);
      if (rial <= 0) return null;

      const priceToman = Math.round(rial / 10);
      const departureIso = String(t.departureDateTime ?? t.moveDateTime ?? `${date}T00:00:00`);
      const arrivalDisplay = String(t.timeOfArrival ?? t.arrivalTime ?? '').slice(0, 5);
      const features: string[] = [];
      if (t.wagonName) features.push(String(t.wagonName).trim());
      if (t.compartmentCapacity) features.push(`کوپه ${String(t.compartmentCapacity)} نفره`);

      return {
        _id: stableNumericId(
          `flytoday-train-${String(t.trainNumber ?? idx)}-${departureIso}-${priceToman}-${idx}`,
        ),
        transport_type: 'train',
        company: String(t.companyName || t.carrierName || 'قطار مسافری'),
        logo: '',
        trip_number: `قطار ${String(t.trainNumber ?? '')}`.trim(),
        origin: params.origin,
        destination: params.destination,
        departure_time: departureIso,
        arrival_time: arrivalDisplay || departureIso,
        duration: 'مسیر ریلی',
        price: priceToman,
        available_seats: Number(t.counting ?? t.seat ?? t.availableSeats ?? 0),
        features: features.slice(0, 4),
        provider_name: 'فلای‌تودی',
        provider_slug: 'flytoday',
        booking_url: bookingUrl,
      };
    })
    .filter((x): x is CrawledTransportTrip => x !== null)
    .slice(0, 35);
}
