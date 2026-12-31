import type { FAQ } from '@/lib/types';

export type TransportMode = 'bus' | 'train';

export interface TransportCityMeta {
  slug: string;
  name: string;
  province: string;
  busTerminal: string;
  trainStation?: string;
  hasTrain: boolean;
  lat: number;
  lon: number;
  highlights: string;
  bestSeasons: string;
}

export interface CuratedTransportRouteSeed {
  origin: string; // city slug, e.g. 'tehran'
  destination: string; // city slug, e.g. 'mashhad'
  tier: 1 | 2;
}

export interface TransportRouteInfo {
  mode: TransportMode;
  slug: string;
  origin: TransportCityMeta;
  destination: TransportCityMeta;
  tier: 1 | 2;
  distanceKm: number;
  durationMinutes: number;
  durationLabel: string;
  companies: string[];
  faqs: FAQ[];
  reverseSlug: string;
  hasReverseCurated: boolean;
}

export const TRANSPORT_CITIES_SEO: TransportCityMeta[] = [
  {
    slug: 'tehran',
    name: 'تهران',
    province: 'تهران',
    busTerminal: 'پایانه‌های آزادی (غرب)، بیهقی (آرژانتین)، جنوب و شرق تهران',
    trainStation: 'ایستگاه راه‌آهن تهران (میدان راه‌آهن)',
    hasTrain: true,
    lat: 35.6892,
    lon: 51.389,
    highlights: 'پایتخت ایران، مراکز تجاری، نمایشگاه بین‌المللی، برج میلاد و کاخ‌های تاریخی',
    bestSeasons: 'بهار و پاییز',
  },
  {
    slug: 'mashhad',
    name: 'مشهد',
    province: 'خراسان رضوی',
    busTerminal: 'پایانه مسافربری امام رضا (ع) مشهد',
    trainStation: 'ایستگاه راه‌آهن شهید هاشمی‌نژاد مشهد',
    hasTrain: true,
    lat: 36.2605,
    lon: 59.6168,
    highlights: 'حرم مطهر امام رضا (ع)، طرقبه، شاندیز و مراکز خرید مشهد',
    bestSeasons: 'بهار، اوایل تابستان و پاییز',
  },
  {
    slug: 'isfahan',
    name: 'اصفهان',
    province: 'اصفهان',
    busTerminal: 'پایانه‌های کاوه، صفه، زاینده‌رود و جی اصفهان',
    trainStation: 'ایستگاه راه‌آهن اصفهان',
    hasTrain: true,
    lat: 32.6546,
    lon: 51.668,
    highlights: 'میدان نقش جهان، سی‌وسه‌پل، پل خواجو، کاخ عالی‌قاپو و کلیسای وانک',
    bestSeasons: 'بهار و پاییز',
  },
  {
    slug: 'shiraz',
    name: 'شیراز',
    province: 'فارس',
    busTerminal: 'پایانه‌های شهید کاراندیش، مدرس و امیرکبیر شیراز',
    trainStation: 'ایستگاه راه‌آهن شیراز',
    hasTrain: true,
    lat: 29.5918,
    lon: 52.5837,
    highlights: 'حافظیه، سعدیه، تخت جمشید، باغ ارم، مسجد نصیرالملک و بازار وکیل',
    bestSeasons: 'فروردین، اردیبهشت و پاییز',
  },
  {
    slug: 'tabriz',
    name: 'تبریز',
    province: 'آذربایجان شرقی',
    busTerminal: 'پایانه مرکزی تبریز',
    trainStation: 'ایستگاه راه‌آهن تبریز',
    hasTrain: true,
    lat: 38.0962,
    lon: 46.2738,
    highlights: 'بازار بزرگ تبریز، ائل‌گلی، روستای کندوان و مسجد کبود',
    bestSeasons: 'بهار و تابستان',
  },
  {
    slug: 'rasht',
    name: 'رشت',
    province: 'گیلان',
    busTerminal: 'پایانه مسافربری گیل (خطیب) رشت',
    hasTrain: false,
    lat: 37.2808,
    lon: 49.5832,
    highlights: 'میدان شهرداری رشت، بازار سنتی، دسترسی به انزلی، ماسوله و جنگل‌های گیلان',
    bestSeasons: 'بهار، تابستان و اوایل پاییز',
  },
  {
    slug: 'ahvaz',
    name: 'اهواز',
    province: 'خوزستان',
    busTerminal: 'پایانه‌های سیاحت، تپه و شهید بندر اهواز',
    trainStation: 'ایستگاه راه‌آهن اهواز',
    hasTrain: true,
    lat: 31.3183,
    lon: 48.6706,
    highlights: 'رود کارون، پل سفید، بازار لشکرآباد و آثار باستانی خوزستان',
    bestSeasons: 'پاییز، زمستان و اوایل بهار',
  },
  {
    slug: 'yazd',
    name: 'یزد',
    province: 'یزد',
    busTerminal: 'پایانه مسافربری الغدیر یزد',
    trainStation: 'ایستگاه راه‌آهن یزد',
    hasTrain: true,
    lat: 31.8974,
    lon: 54.3569,
    highlights: 'بافت تاریخی یزد، میدان امیرچخماق، باغ دولت‌آباد و کویرهای اطراف',
    bestSeasons: 'پاییز، زمستان و اوایل بهار',
  },
  {
    slug: 'qom',
    name: 'قم',
    province: 'قم',
    busTerminal: 'پایانه مسافربری قم (فجر)',
    trainStation: 'ایستگاه راه‌آهن قم',
    hasTrain: true,
    lat: 34.6416,
    lon: 50.8746,
    highlights: 'حرم مطهر حضرت معصومه (س)، مسجد جمکران و بازار تاریخی قم',
    bestSeasons: 'پاییز، زمستان و بهار',
  },
  {
    slug: 'bandar-abbas',
    name: 'بندرعباس',
    province: 'هرمزگان',
    busTerminal: 'پایانه مسافربری خلیج فارس بندرعباس',
    trainStation: 'ایستگاه راه‌آهن بندرعباس',
    hasTrain: true,
    lat: 27.1865,
    lon: 56.2808,
    highlights: 'سواحل خلیج فارس، اسکله حقانی و دسترسی سریع به جزایر قشم و هرمز',
    bestSeasons: 'پاییز و زمستان',
  },
  {
    slug: 'kerman',
    name: 'کرمان',
    province: 'کرمان',
    busTerminal: 'پایانه مسافربری آدینه کرمان',
    trainStation: 'ایستگاه راه‌آهن کرمان',
    hasTrain: true,
    lat: 30.2839,
    lon: 57.0834,
    highlights: 'مجموعه گنجعلی‌خان، باغ شازده ماهان و کلوت‌های شهداد',
    bestSeasons: 'پاییز و بهار',
  },
  {
    slug: 'hamedan',
    name: 'همدان',
    province: 'همدان',
    busTerminal: 'پایانه مسافربری همدان',
    hasTrain: false,
    lat: 34.7989,
    lon: 48.515,
    highlights: 'غار علیصدر، آرامگاه بوعلی سینا، گنجنامه و تپه هگمتانه',
    bestSeasons: 'بهار و تابستان',
  },
  {
    slug: 'karaj',
    name: 'کرج',
    province: 'البرز',
    busTerminal: 'پایانه شهید کلانتری و پایانه شهید سلطانی کرج',
    hasTrain: false,
    lat: 35.84,
    lon: 50.9391,
    highlights: 'باغ فاتح، جاده چالوس و دسترسی سریع به استان البرز و غرب تهران',
    bestSeasons: 'بهار و پاییز',
  },
  {
    slug: 'urmia',
    name: 'ارومیه',
    province: 'آذربایجان غربی',
    busTerminal: 'پایانه مسافربری ارومیه',
    hasTrain: false,
    lat: 37.5527,
    lon: 45.0761,
    highlights: 'دریاچه ارومیه، بازار قدیمی، کلیسای ننه مریم و دریاچه مارمیشو',
    bestSeasons: 'بهار و تابستان',
  },
  {
    slug: 'ardabil',
    name: 'اردبیل',
    province: 'اردبیل',
    busTerminal: 'پایانه مسافربری اردبیل',
    hasTrain: false,
    lat: 38.2498,
    lon: 48.2933,
    highlights: 'بقعه شیخ صفی‌الدین اردبیلی، دریاچه شورابیل، سرعین و گردنه حیران',
    bestSeasons: 'بهار و تابستان',
  },
  {
    slug: 'kashan',
    name: 'کاشان',
    province: 'اصفهان',
    busTerminal: 'پایانه مسافربری کاشان',
    hasTrain: false,
    lat: 33.985,
    lon: 51.41,
    highlights: 'باغ فین، خانه‌های تاریخی طباطبایی و بروجردی، تپه سیلک و گلاب‌گیری',
    bestSeasons: 'اردیبهشت و پاییز',
  },
  {
    slug: 'ilam',
    name: 'ایلام',
    province: 'ایلام',
    busTerminal: 'پایانه مسافربری شهدای ایلام',
    hasTrain: false,
    lat: 33.6374,
    lon: 46.4227,
    highlights: 'دسترسی به مرز مهران، تنگه کافرین و جنگل‌های بلوط زاگرس',
    bestSeasons: 'بهار و پاییز',
  },
  {
    slug: 'bushehr',
    name: 'بوشهر',
    province: 'بوشهر',
    busTerminal: 'پایانه مسافربری بوشهر',
    hasTrain: false,
    lat: 28.9234,
    lon: 50.8203,
    highlights: 'بافت تاریخی بوشهر، سواحل خلیج فارس و غذاهای دریایی جنوب',
    bestSeasons: 'پاییز و زمستان',
  },
  {
    slug: 'shahrekord',
    name: 'شهرکرد',
    province: 'چهارمحال و بختیاری',
    busTerminal: 'پایانه مسافربری آزادی شهرکرد',
    hasTrain: false,
    lat: 32.3256,
    lon: 50.8644,
    highlights: 'بام ایران، چشمه دیمه، تالاب چغاخور و طبیعت کوهستانی زاگرس',
    bestSeasons: 'بهار و تابستان',
  },
  {
    slug: 'birjand',
    name: 'بیرجند',
    province: 'خراسان جنوبی',
    busTerminal: 'پایانه مسافربری بیرجند',
    hasTrain: false,
    lat: 32.8663,
    lon: 59.2211,
    highlights: 'باغ اکبریه، قلعه بیرجند و مدرسه شوکتیه',
    bestSeasons: 'بهار و پاییز',
  },
  {
    slug: 'bojnurd',
    name: 'بجنورد',
    province: 'خراسان شمالی',
    busTerminal: 'پایانه مسافربری بجنورد',
    hasTrain: false,
    lat: 37.4747,
    lon: 57.329,
    highlights: 'عمارت مفخم، گردشگاه باباامان و بش‌قارداش',
    bestSeasons: 'بهار و پاییز',
  },
  {
    slug: 'abadan',
    name: 'آبادان',
    province: 'خوزستان',
    busTerminal: 'پایانه مسافربری آبادان',
    hasTrain: false,
    lat: 30.3392,
    lon: 48.3043,
    highlights: 'منطقه آزاد اروند، اروندرود و بازارهای محلی آبادان',
    bestSeasons: 'پاییز و زمستان',
  },
  {
    slug: 'dezful',
    name: 'دزفول',
    province: 'خوزستان',
    busTerminal: 'پایانه مسافربری دزفول',
    hasTrain: false,
    lat: 32.3811,
    lon: 48.4058,
    highlights: 'رود دز، پل باستانی دزفول و دره توبیرون',
    bestSeasons: 'پاییز و زمستان',
  },
  {
    slug: 'zanjan',
    name: 'زنجان',
    province: 'زنجان',
    busTerminal: 'پایانه مسافربری زنجان',
    hasTrain: false,
    lat: 36.6736,
    lon: 48.4787,
    highlights: 'گنبد سلطانیه، غار کتله‌خور، رختشوی‌خانه و بازار تاریخی زنجان',
    bestSeasons: 'بهار و تابستان',
  },
  {
    slug: 'semnan',
    name: 'سمنان',
    province: 'سمنان',
    busTerminal: 'پایانه مسافربری سمنان',
    hasTrain: false,
    lat: 35.5769,
    lon: 53.3953,
    highlights: 'دروازه ارگ سمنان، کاروانسراهای تاریخی و طبیعت شهمیرزاد',
    bestSeasons: 'بهار و پاییز',
  },
  {
    slug: 'shahroud',
    name: 'شاهرود',
    province: 'سمنان',
    busTerminal: 'پایانه مسافربری شاهرود',
    hasTrain: false,
    lat: 36.4182,
    lon: 54.9763,
    highlights: 'جنگل ابر، آرامگاه بایزید بسطامی و کویرهای اطراف',
    bestSeasons: 'بهار و اوایل پاییز',
  },
  {
    slug: 'zahedan',
    name: 'زاهدان',
    province: 'سیستان و بلوچستان',
    busTerminal: 'پایانه مسافربری زاهدان',
    hasTrain: false,
    lat: 29.4963,
    lon: 60.8629,
    highlights: 'بازار رسولی و مرکز ارتباطی استان سیستان و بلوچستان',
    bestSeasons: 'پاییز و زمستان',
  },
  {
    slug: 'qazvin',
    name: 'قزوین',
    province: 'قزوین',
    busTerminal: 'پایانه مسافربری قزوین',
    hasTrain: false,
    lat: 36.2688,
    lon: 50.0041,
    highlights: 'کاروانسرای سعدالسلطنه، قلعه الموت، حمام قجر و حسینیه امینی‌ها',
    bestSeasons: 'بهار و پاییز',
  },
  {
    slug: 'sanandaj',
    name: 'سنندج',
    province: 'کردستان',
    busTerminal: 'پایانه مسافربری سنندج',
    hasTrain: false,
    lat: 35.3149,
    lon: 46.9988,
    highlights: 'پارک آبیدر، عمارت خسروآباد و طبیعت زیبای کردستان',
    bestSeasons: 'بهار و تابستان',
  },
  {
    slug: 'kermanshah',
    name: 'کرمانشاه',
    province: 'کرمانشاه',
    busTerminal: 'پایانه مسافربری شهید کاویانی کرمانشاه',
    hasTrain: false,
    lat: 34.3142,
    lon: 47.065,
    highlights: 'طاق بستان، کتیبه بیستون، تکیه معاون‌الملک و طبیعت اورامانات',
    bestSeasons: 'بهار و پاییز',
  },
  {
    slug: 'yasuj',
    name: 'یاسوج',
    province: 'کهگیلویه و بویراحمد',
    busTerminal: 'پایانه مسافربری یاسوج',
    hasTrain: false,
    lat: 30.6682,
    lon: 51.588,
    highlights: 'آبشار یاسوج، تنگه مهریان، دنا و طبیعت کوهستانی زاگرس',
    bestSeasons: 'بهار و تابستان',
  },
  {
    slug: 'gorgan',
    name: 'گرگان',
    province: 'گلستان',
    busTerminal: 'پایانه مسافربری گرگان',
    hasTrain: false,
    lat: 36.8427,
    lon: 54.4439,
    highlights: 'جنگل ناهارخوران، النگدره و دسترسی به پارک ملی گلستان',
    bestSeasons: 'بهار و پاییز',
  },
  {
    slug: 'khorramabad',
    name: 'خرم‌آباد',
    province: 'لرستان',
    busTerminal: 'پایانه مسافربری خرم‌آباد',
    hasTrain: false,
    lat: 33.4878,
    lon: 48.3558,
    highlights: 'قلعه فلک‌الافلاک، دریاچه کیو و آبشارهای لرستان',
    bestSeasons: 'بهار و اوایل پاییز',
  },
  {
    slug: 'sari',
    name: 'ساری',
    province: 'مازندران',
    busTerminal: 'پایانه مسافربری دولت ساری',
    hasTrain: false,
    lat: 36.5633,
    lon: 53.0601,
    highlights: 'باداب سورت، دریاچه چورت، سواحل خزر و جنگل‌های مازندران',
    bestSeasons: 'بهار و پاییز',
  },
  {
    slug: 'arak',
    name: 'اراک',
    province: 'مرکزی',
    busTerminal: 'پایانه مسافربری اراک',
    hasTrain: false,
    lat: 34.0917,
    lon: 49.6892,
    highlights: 'بازار تاریخی اراک، تالاب میقان و قطب صنعتی استان مرکزی',
    bestSeasons: 'بهار و پاییز',
  },
];

const CITY_BY_SLUG = new Map<string, TransportCityMeta>(
  TRANSPORT_CITIES_SEO.map((c) => [c.slug, c]),
);

const CITY_BY_NAME = new Map<string, TransportCityMeta>(
  TRANSPORT_CITIES_SEO.map((c) => [c.name, c]),
);

// Sorted longest-slug-first so multi-word slugs like "bandar-abbas" match before anything else
const CITY_SLUGS_BY_LENGTH = [...TRANSPORT_CITIES_SEO]
  .map((c) => c.slug)
  .sort((a, b) => b.length - a.length);

function buildPairs(
  pairs: Array<[string, string, 1 | 2]>,
  bidirectional = true,
): CuratedTransportRouteSeed[] {
  const raw: CuratedTransportRouteSeed[] = [];
  for (const [origin, destination, tier] of pairs) {
    raw.push({ origin, destination, tier });
    if (bidirectional) {
      raw.push({ origin: destination, destination: origin, tier });
    }
  }
  const seen = new Set<string>();
  return raw.filter((item) => {
    const key = `${item.origin}-${item.destination}`;
    if (seen.has(key) || item.origin === item.destination) return false;
    seen.add(key);
    return true;
  });
}

/**
 * ~116 most frequently searched inter-city bus routes in Iran (all backed by live BUS_CITY_CODES).
 */
export const POPULAR_BUS_ROUTES: CuratedTransportRouteSeed[] = buildPairs([
  // Tehran ↔ All Major & Regional Cities
  ['tehran', 'mashhad', 1],
  ['tehran', 'isfahan', 1],
  ['tehran', 'shiraz', 1],
  ['tehran', 'rasht', 1],
  ['tehran', 'tabriz', 1],
  ['tehran', 'ahvaz', 1],
  ['tehran', 'yazd', 1],
  ['tehran', 'qom', 1],
  ['tehran', 'kerman', 1],
  ['tehran', 'hamedan', 1],
  ['tehran', 'bandar-abbas', 1],
  ['tehran', 'sari', 1],
  ['tehran', 'gorgan', 1],
  ['tehran', 'kermanshah', 1],
  ['tehran', 'arak', 2],
  ['tehran', 'kashan', 2],
  ['tehran', 'zanjan', 2],
  ['tehran', 'qazvin', 2],
  ['tehran', 'ardabil', 2],
  ['tehran', 'urmia', 2],
  ['tehran', 'sanandaj', 2],
  ['tehran', 'khorramabad', 2],
  ['tehran', 'bushehr', 2],
  ['tehran', 'abadan', 2],
  ['tehran', 'dezful', 2],
  ['tehran', 'shahrekord', 2],
  ['tehran', 'birjand', 2],
  ['tehran', 'bojnurd', 2],
  ['tehran', 'semnan', 2],
  ['tehran', 'shahroud', 2],
  ['tehran', 'zahedan', 2],
  ['tehran', 'ilam', 2],
  ['tehran', 'yasuj', 2],

  // Mashhad Hub ↔ Major Cities
  ['mashhad', 'isfahan', 1],
  ['mashhad', 'shiraz', 1],
  ['mashhad', 'tabriz', 1],
  ['mashhad', 'rasht', 2],
  ['mashhad', 'ahvaz', 2],
  ['mashhad', 'yazd', 2],
  ['mashhad', 'qom', 2],
  ['mashhad', 'kerman', 2],
  ['mashhad', 'gorgan', 2],
  ['mashhad', 'sari', 2],
  ['mashhad', 'birjand', 2],
  ['mashhad', 'bojnurd', 2],
  ['mashhad', 'karaj', 2],

  // Isfahan, Shiraz, Tabriz, Ahvaz Inter-city Corridors
  ['isfahan', 'shiraz', 1],
  ['isfahan', 'yazd', 1],
  ['isfahan', 'ahvaz', 2],
  ['isfahan', 'tabriz', 2],
  ['isfahan', 'rasht', 2],
  ['isfahan', 'bandar-abbas', 2],
  ['isfahan', 'qom', 2],
  ['shiraz', 'bandar-abbas', 1],
  ['shiraz', 'bushehr', 1],
  ['shiraz', 'ahvaz', 2],
  ['shiraz', 'yazd', 2],
  ['shiraz', 'kerman', 2],
  ['tabriz', 'rasht', 2],
  ['tabriz', 'urmia', 2],
  ['tabriz', 'ardabil', 2],
  ['karaj', 'rasht', 2],
  ['karaj', 'isfahan', 2],
  ['karaj', 'shiraz', 2],
]);

/**
 * 54 most frequently searched rail routes in Iran (all backed by live TRAIN_STATION_CODES).
 */
export const POPULAR_TRAIN_ROUTES: CuratedTransportRouteSeed[] = buildPairs([
  // Tehran ↔ All 9 Major Rail Hubs
  ['tehran', 'mashhad', 1],
  ['tehran', 'shiraz', 1],
  ['tehran', 'isfahan', 1],
  ['tehran', 'tabriz', 1],
  ['tehran', 'yazd', 1],
  ['tehran', 'bandar-abbas', 1],
  ['tehran', 'ahvaz', 1],
  ['tehran', 'kerman', 1],
  ['tehran', 'qom', 1],

  // Mashhad ↔ Major Rail Hubs
  ['mashhad', 'isfahan', 1],
  ['mashhad', 'shiraz', 1],
  ['mashhad', 'tabriz', 1],
  ['mashhad', 'yazd', 1],
  ['mashhad', 'qom', 1],
  ['mashhad', 'ahvaz', 2],
  ['mashhad', 'kerman', 2],
  ['mashhad', 'bandar-abbas', 2],

  // Central & Southern Rail Corridors
  ['isfahan', 'bandar-abbas', 2],
  ['isfahan', 'yazd', 2],
  ['isfahan', 'shiraz', 2],
  ['isfahan', 'qom', 2],
  ['shiraz', 'yazd', 2],
  ['shiraz', 'qom', 2],
  ['yazd', 'bandar-abbas', 2],
  ['yazd', 'kerman', 2],
  ['qom', 'yazd', 2],
  ['qom', 'ahvaz', 2],
  ['qom', 'kerman', 2],
  ['qom', 'bandar-abbas', 2],
]);

const BUS_ROUTE_MAP = new Map<string, CuratedTransportRouteSeed>(
  POPULAR_BUS_ROUTES.map((r) => [`${r.origin}-${r.destination}`, r]),
);

const TRAIN_ROUTE_MAP = new Map<string, CuratedTransportRouteSeed>(
  POPULAR_TRAIN_ROUTES.map((r) => [`${r.origin}-${r.destination}`, r]),
);

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.max(80, Math.round(R * c * 1.24)); // Road/rail curvature factor
}

function toPersianDigits(val: number | string): string {
  const persian = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return String(val).replace(/\d/g, (d) => persian[Number(d)]);
}

function formatDurationFa(minutes: number): string {
  const hours = Math.floor(minutes / 60);
  const mins = minutes % 60;
  if (hours === 0) return `${toPersianDigits(mins)} دقیقه`;
  if (mins === 0) return `${toPersianDigits(hours)} ساعت`;
  return `${toPersianDigits(hours)} ساعت و ${toPersianDigits(mins)} دقیقه`;
}

function estimateTransportDurationMinutes(
  distanceKm: number,
  mode: TransportMode,
): number {
  // Average inter-city VIP bus speed ~74 km/h (+20 min stops); train ~82 km/h (+25 min stops)
  const speed = mode === 'train' ? 82 : 74;
  const overhead = mode === 'train' ? 25 : 20;
  const raw = Math.round((distanceKm / speed) * 60 + overhead);
  return Math.max(60, Math.round(raw / 15) * 15);
}

function buildBusFaqs(
  origin: TransportCityMeta,
  destination: TransportCityMeta,
  distanceKm: number,
  durationLabel: string,
): FAQ[] {
  const o = origin.name;
  const d = destination.name;
  const distFa = toPersianDigits(distanceKm.toLocaleString('en-US'));

  return [
    {
      question: `قیمت بلیط اتوبوس ${o} ${d} چقدر است؟`,
      answer: `قیمت بلیط اتوبوس ${o} به ${d} به نوع اتوبوس (VIP ۲۵ نفره تخت‌شو، مانیتوردار یا معمولی) و شرکت اتوبوسرانی (مانند رویال سفر، همسفر، سیروسفر و ایران‌پیما) بستگی دارد. در بالای همین صفحه می‌توانید نرخ لحظه‌ای تمامی سرویس‌های امروز و روزهای آینده را مقایسه کنید.`,
    },
    {
      question: `مدت زمان سفر با اتوبوس از ${o} به ${d} چقدر است؟`,
      answer: `فاصله زمینی ${o} تا ${d} حدود ${distFa} کیلومتر است و سفر با اتوبوس در این مسیر به‌طور میانگین حدود ${durationLabel} زمان می‌برد که بسته به ترافیک جاده‌ای، شرایط آب‌وهوایی و توقف‌های بین‌راهی ممکن است اندکی تغییر کند.`,
    },
    {
      question: `اتوبوس‌های ${o} به ${d} از کدام پایانه حرکت می‌کنند؟`,
      answer: `سرویس‌های این مسیر از ${origin.busTerminal} حرکت کرده و در ${destination.busTerminal} توقف می‌کنند. نام دقیق پایانه مبدا و مقصد روی کارت هر سرویس در بالای صفحه درج شده است.`,
    },
    {
      question: `میزان بار مجاز در اتوبوس ${o} به ${d} چقدر است؟`,
      answer: `میزان بار مجاز رایگان برای هر مسافر در سفرهای اتوبوسی بین‌شهری معمولاً ۲۰ کیلوگرم است. در صورت داشتن بار اضافه، هزینه آن مطابق تعرفه تعاونی در پایانه دریافت می‌شود.`,
    },
    {
      question: `جریمه کنسلی (استرداد) بلیط اتوبوس ${o} ${d} چقدر است؟`,
      answer: `در صورت استرداد بلیط اتوبوس تا یک ساعت پیش از حرکت، معمولاً ۱۰ درصد از مبلغ بلیط به عنوان جریمه کسر می‌شود و از یک ساعت مانده به حرکت یا پس از حرکت اتوبوس، جریمه کنسلی ۵۰ درصد است.`,
    },
    {
      question: `چگونه بلیط اتوبوس VIP تخت‌شو ${o} به ${d} رزرو کنیم؟`,
      answer: `در لیست سرویس‌های بالای صفحه، اتوبوس‌های VIP ۲۵ نفره تخت‌شو با برچسب VIP مشخص شده‌اند. پس از انتخاب ساعت حرکت و شرکت دلخواه، می‌توانید صندلی تک‌نفره یا دلخواه خود را از نقشه صندلی انتخاب و خرید را نهایی کنید.`,
    },
    {
      question: `لیست قیمت و ساعت حرکت اتوبوس ${o} ${d} را چطور ببینیم؟`,
      answer: `در بالای همین صفحه، جدول زنده تمام سرویس‌های ${o} به ${d} به همراه ساعت حرکت، نام تعاونی و قیمت نمایش داده می‌شود. همچنین با انتخاب هر تاریخ از نوار تقویم قیمتی، ارزان‌ترین سرویس همان روز قابل مشاهده است.`,
    },
  ];
}

function buildTrainFaqs(
  origin: TransportCityMeta,
  destination: TransportCityMeta,
  distanceKm: number,
  durationLabel: string,
): FAQ[] {
  const o = origin.name;
  const d = destination.name;
  const distFa = toPersianDigits(distanceKm.toLocaleString('en-US'));

  return [
    {
      question: `قیمت بلیط قطار ${o} ${d} چقدر است؟`,
      answer: `قیمت بلیط قطار ${o} به ${d} بسته به نوع قطار (۵ ستاره فدک و زندگی رجا، ۴ ستاره نورالرضا و غزال یا قطارهای ۴ تخته و ۶ تخته اقتصادی)، شرکت ریلی و خدمات پذیرایی متفاوت است. در بالای همین صفحه می‌توانید نرخ لحظه‌ای تمامی قطارهای دارای ظرفیت را مقایسه کنید.`,
    },
    {
      question: `مدت زمان سفر با قطار ${o} به ${d} چقدر است؟`,
      answer: `مسافت ریلی ${o} تا ${d} حدود ${distFa} کیلومتر است و بسته به نوع قطار (تندرو، ۵ ستاره یا عادی) و تعداد ایستگاه‌های میانی، مدت سفر به‌طور میانگین حدود ${durationLabel} طول می‌کشد.`,
    },
    {
      question: `کدام قطارها در مسیر ${o} به ${d} فعال هستند؟`,
      answer: `قطارهای شرکت‌های معتبر ریلی از جمله رجا، فدک، نورالرضا، بن‌ریل، جوپار و مهتاب‌سیر در مسیرهای ریلی کشور فعالیت دارند و حرکت قطارها از ${origin.trainStation ?? `ایستگاه راه‌آهن ${o}`} به مقصد ${destination.trainStation ?? `ایستگاه راه‌آهن ${d}`} انجام می‌شود.`,
    },
    {
      question: `جریمه کنسلی (استرداد) بلیط قطار ${o} ${d} چقدر است؟`,
      answer: `بر اساس قوانین راه‌آهن جمهوری اسلامی ایران، جریمه کنسلی بلیط قطار تا ساعت ۱۲ ظهر روز قبل از حرکت ۱۰ درصد، از ساعت ۱۲ روز قبل تا ۳ ساعت مانده به حرکت ۳۰ درصد، و از ۳ ساعت مانده به حرکت تا لحظه حرکت ۵۰ درصد است.`,
    },
    {
      question: `چگونه کوپه دربست یا کوپه ویژه بانوان در قطار ${o} ${d} رزرو کنیم؟`,
      answer: `در هنگام انتخاب قطار و تکمیل مشخصات مسافران در صفحه رزرو، می‌توانید گزینه «کوپه دربست» (برای خانواده‌ها و گروه‌ها) یا «کوپه ویژه بانوان» را انتخاب کنید تا ظرفیت کل کوپه به شما اختصاص یابد.`,
    },
    {
      question: `میزان بار مجاز و مدارک لازم برای سوار شدن به قطار ${o} به ${d} چیست؟`,
      answer: `هر مسافر می‌تواند تا حدود ۳۰ کیلوگرم بار همراه خود در داخل کوپه حمل کند. همچنین همراه داشتن اصل کارت ملی هوشمند یا شناسنامه معتبر برای تطبیق با بلیط در ایستگاه راه‌آهن الزامی است.`,
    },
    {
      question: `پیش‌فروش و لیست قیمت بلیط قطار ${o} ${d} را چطور پیدا کنیم؟`,
      answer: `پیش‌فروش بلیط قطار معمولاً به‌صورت ماهانه اعلام می‌شود. در بالای همین صفحه می‌توانید ظرفیت زنده و لیست قیمت قطارهای ${o} به ${d} را مشاهده کرده و با تقویم قیمتی، روزهای دارای ظرفیت خالی را به‌سرعت پیدا کنید.`,
    },
  ];
}

export interface ParsedTransportRouteResult {
  status: 'ok' | 'redirect' | 'invalid';
  canonicalSlug?: string;
  originSlug?: string;
  destinationSlug?: string;
}

/**
 * Parse `/bus/[route]` or `/train/[route]` slugs safely, supporting hyphenated cities like `bandar-abbas`.
 */
export function parseTransportRouteSlug(
  rawSlug: string,
  mode: TransportMode,
): ParsedTransportRouteResult {
  const cleaned = decodeURIComponent(rawSlug || '').trim();
  const normalized = cleaned.toLowerCase().replace(/_/g, '-');

  for (const originSlug of CITY_SLUGS_BY_LENGTH) {
    const prefix = `${originSlug}-`;
    if (!normalized.startsWith(prefix)) continue;
    const destinationSlug = normalized.slice(prefix.length);
    const origin = CITY_BY_SLUG.get(originSlug);
    const dest = CITY_BY_SLUG.get(destinationSlug);
    if (!origin || !dest || originSlug === destinationSlug) continue;

    if (mode === 'train' && (!origin.hasTrain || !dest.hasTrain)) {
      return { status: 'invalid' };
    }

    const canonicalSlug = `${originSlug}-${destinationSlug}`;
    if (cleaned !== canonicalSlug) {
      return { status: 'redirect', canonicalSlug, originSlug, destinationSlug };
    }
    return { status: 'ok', canonicalSlug, originSlug, destinationSlug };
  }

  return { status: 'invalid' };
}

export function getTransportRouteInfo(
  mode: TransportMode,
  originSlug: string,
  destinationSlug: string,
): TransportRouteInfo | null {
  const origin = CITY_BY_SLUG.get(originSlug);
  const destination = CITY_BY_SLUG.get(destinationSlug);
  if (!origin || !destination || origin.slug === destination.slug) return null;
  if (mode === 'train' && (!origin.hasTrain || !destination.hasTrain)) return null;

  const slug = `${origin.slug}-${destination.slug}`;
  const reverseSlug = `${destination.slug}-${origin.slug}`;
  const routeMap = mode === 'bus' ? BUS_ROUTE_MAP : TRAIN_ROUTE_MAP;
  const curated = routeMap.get(slug);

  const distanceKm = haversineKm(origin.lat, origin.lon, destination.lat, destination.lon);
  const durationMinutes = estimateTransportDurationMinutes(distanceKm, mode);
  const durationLabel = formatDurationFa(durationMinutes);

  const companies =
    mode === 'bus'
      ? [
          'رویال سفر ایرانیان',
          'همسفر',
          'سیروسفر',
          'ایران‌پیما',
          'گیتی‌پیما',
          'میهن‌نور',
          'عدل',
          'جوان‌سیر ایثار',
        ]
      : [
          'قطار ۵ ستاره فدک',
          'رجا (زندگی، سبز، غزال)',
          'نورالرضا',
          'بن‌ریل',
          'جوپار',
          'مهتاب‌سیر جم',
        ];

  const faqs =
    mode === 'bus'
      ? buildBusFaqs(origin, destination, distanceKm, durationLabel)
      : buildTrainFaqs(origin, destination, distanceKm, durationLabel);

  return {
    mode,
    slug,
    origin,
    destination,
    tier: curated?.tier ?? 2,
    distanceKm,
    durationMinutes,
    durationLabel,
    companies,
    faqs,
    reverseSlug,
    hasReverseCurated: routeMap.has(reverseSlug),
  };
}

export function getAllStaticTransportRouteSlugs(mode: TransportMode): string[] {
  const list = mode === 'bus' ? POPULAR_BUS_ROUTES : POPULAR_TRAIN_ROUTES;
  return list.map((r) => `${r.origin}-${r.destination}`);
}

export function getRelatedTransportRoutes(
  mode: TransportMode,
  filterBy: 'origin' | 'destination',
  citySlug: string,
  excludeOtherSlug: string,
  limit = 10,
): Array<{ slug: string; label: string }> {
  const list = mode === 'bus' ? POPULAR_BUS_ROUTES : POPULAR_TRAIN_ROUTES;
  const modeLabel = mode === 'bus' ? 'اتوبوس' : 'قطار';

  return list
    .filter((r) =>
      filterBy === 'origin'
        ? r.origin === citySlug && r.destination !== excludeOtherSlug
        : r.destination === citySlug && r.origin !== excludeOtherSlug,
    )
    .slice(0, limit)
    .map((r) => {
      const o = CITY_BY_SLUG.get(r.origin);
      const d = CITY_BY_SLUG.get(r.destination);
      return {
        slug: `${r.origin}-${r.destination}`,
        label: `بلیط ${modeLabel} ${o?.name ?? r.origin} به ${d?.name ?? r.destination}`,
      };
    });
}

export function getTransportSeoPillLinks(
  mode: TransportMode,
  currentSlug: string,
): Array<{ href: string; label: string }> {
  const busPills: Array<{ href: string; label: string }> = [
    { href: '/bus', label: 'بلیط اتوبوس' },
    { href: '/bus', label: 'بلیط اتوبوس VIP' },
    { href: '/bus/tehran-mashhad', label: 'بلیط اتوبوس تهران مشهد' },
    { href: '/bus/mashhad-tehran', label: 'بلیط اتوبوس مشهد تهران' },
    { href: '/bus/tehran-isfahan', label: 'بلیط اتوبوس تهران اصفهان' },
    { href: '/bus/tehran-shiraz', label: 'بلیط اتوبوس تهران شیراز' },
    { href: '/bus/tehran-rasht', label: 'بلیط اتوبوس تهران رشت' },
    { href: '/bus/tehran-tabriz', label: 'بلیط اتوبوس تهران تبریز' },
    { href: '/bus/tehran-ahvaz', label: 'بلیط اتوبوس تهران اهواز' },
    { href: '/bus/tehran-yazd', label: 'بلیط اتوبوس تهران یزد' },
    { href: '/bus/tehran-qom', label: 'بلیط اتوبوس تهران قم' },
    { href: '/bus/tehran-hamedan', label: 'بلیط اتوبوس تهران همدان' },
    { href: '/bus/tehran-sari', label: 'اتوبوس تهران به ساری' },
    { href: '/bus/tehran-kermanshah', label: 'بلیط اتوبوس تهران کرمانشاه' },
    { href: '/bus/tehran-bandar-abbas', label: 'بلیط اتوبوس تهران بندرعباس' },
    { href: '/bus/isfahan-shiraz', label: 'بلیط اتوبوس اصفهان شیراز' },
    { href: '/bus/isfahan-tehran', label: 'بلیط اتوبوس اصفهان تهران' },
    { href: '/bus/shiraz-tehran', label: 'بلیط اتوبوس شیراز تهران' },
    { href: '/bus/rasht-tehran', label: 'بلیط اتوبوس رشت تهران' },
    { href: '/bus/tabriz-tehran', label: 'بلیط اتوبوس تبریز تهران' },
    { href: '/bus/mashhad-isfahan', label: 'بلیط اتوبوس مشهد اصفهان' },
    { href: '/bus/mashhad-shiraz', label: 'بلیط اتوبوس مشهد شیراز' },
    { href: '/bus/shiraz-bandar-abbas', label: 'اتوبوس شیراز به بندرعباس' },
    { href: '/bus/tehran-kerman', label: 'بلیط اتوبوس تهران کرمان' },
  ];

  const trainPills: Array<{ href: string; label: string }> = [
    { href: '/train', label: 'بلیط قطار' },
    { href: '/train', label: 'بلیط قطار فدک و رجا' },
    { href: '/train/tehran-mashhad', label: 'بلیط قطار تهران مشهد' },
    { href: '/train/mashhad-tehran', label: 'بلیط قطار مشهد تهران' },
    { href: '/train/tehran-shiraz', label: 'بلیط قطار تهران شیراز' },
    { href: '/train/tehran-isfahan', label: 'بلیط قطار تهران اصفهان' },
    { href: '/train/tehran-tabriz', label: 'بلیط قطار تهران تبریز' },
    { href: '/train/tehran-yazd', label: 'بلیط قطار تهران یزد' },
    { href: '/train/tehran-bandar-abbas', label: 'بلیط قطار تهران بندرعباس' },
    { href: '/train/tehran-ahvaz', label: 'بلیط قطار تهران اهواز' },
    { href: '/train/tehran-kerman', label: 'بلیط قطار تهران کرمان' },
    { href: '/train/tehran-qom', label: 'بلیط قطار تهران قم' },
    { href: '/train/shiraz-tehran', label: 'قطار شیراز به تهران' },
    { href: '/train/isfahan-tehran', label: 'بلیط قطار اصفهان تهران' },
    { href: '/train/tabriz-tehran', label: 'بلیط قطار تبریز تهران' },
    { href: '/train/yazd-tehran', label: 'بلیط قطار یزد تهران' },
    { href: '/train/bandar-abbas-tehran', label: 'قطار بندرعباس به تهران' },
    { href: '/train/ahvaz-tehran', label: 'بلیط قطار اهواز تهران' },
    { href: '/train/mashhad-isfahan', label: 'بلیط قطار مشهد اصفهان' },
    { href: '/train/mashhad-shiraz', label: 'بلیط قطار مشهد شیراز' },
    { href: '/train/mashhad-tabriz', label: 'بلیط قطار مشهد تبریز' },
    { href: '/train/mashhad-yazd', label: 'بلیط قطار مشهد یزد' },
    { href: '/train/mashhad-qom', label: 'بلیط قطار مشهد قم' },
    { href: '/train/isfahan-bandar-abbas', label: 'قطار اصفهان به بندرعباس' },
  ];

  const pool = mode === 'bus' ? busPills : trainPills;
  const currentHref = `/${mode}/${currentSlug}`;
  const seen = new Set<string>();
  return pool.filter((item) => {
    if (item.href === currentHref) return false;
    const key = `${item.href}|${item.label}`;
    if (seen.has(key)) return false;
    seen.add(key);
    return true;
  });
}

/**
 * Convert Persian city names (e.g. "تهران", "مشهد") into a clean SEO route path (`/bus/tehran-mashhad`).
 */
export function buildTransportRoutePath(
  mode: TransportMode,
  originName: string,
  destinationName: string,
): string {
  const o = CITY_BY_NAME.get(originName.trim());
  const d = CITY_BY_NAME.get(destinationName.trim());
  if (o && d && o.slug !== d.slug) {
    if (mode === 'bus' || (o.hasTrain && d.hasTrain)) {
      return `/${mode}/${o.slug}-${d.slug}`;
    }
  }
  const qs = new URLSearchParams({
    origin: originName,
    destination: destinationName,
    passengers: '1',
    tripType: 'oneway',
  });
  return `/${mode}/results?${qs.toString()}`;
}
