import type { FAQ } from '@/lib/types';

export interface HotelCitySeoMeta {
  slug: string; // URL slug e.g. 'bandar-abbas', 'mashhad'
  apiCode: string; // Crawler/HOTEL_CITIES code e.g. 'bandar_abbas', 'mashhad'
  name: string;
  province: string;
  tier: 1 | 2;
  heroSubtitle: string;
  popularAreas: string[];
  stayTypes: string[];
  bestSeasons: string;
  highlights: string;
  flightRouteFromTehran?: string;
  busRouteFromTehran?: string;
  trainRouteFromTehran?: string;
}

export interface HotelCityInfo extends HotelCitySeoMeta {
  faqs: FAQ[];
}

export const HOTEL_CITIES_SEO: HotelCitySeoMeta[] = [
  {
    slug: 'mashhad',
    apiCode: 'mashhad',
    name: 'مشهد',
    province: 'خراسان رضوی',
    tier: 1,
    heroSubtitle: 'مقایسه لحظه‌ای هتل‌های ۵ ستاره نزدیک حرم مطهر، هتل‌آپارتمان و اقامتگاه در مشهد',
    popularAreas: ['خیابان امام رضا (ع)', 'خیابان شیرازی', 'بلوار نواب صفوی', 'بلوار سجاد و احمدآباد', 'طرقبه و شاندیز'],
    stayTypes: ['هتل ۵ ستاره', 'هتل ۴ و ۳ ستاره', 'هتل‌آپارتمان نزدیک حرم', 'سوئیت و آپارتمان مبله'],
    bestSeasons: 'بهار، اوایل تابستان و پاییز',
    highlights: 'حرم مطهر امام رضا (ع)، بازار رضا، سرزمین موج‌های آبی، طرقبه، شاندیز و مراکز خرید مدرن',
    flightRouteFromTehran: '/flights/THR-MHD',
    busRouteFromTehran: '/bus/tehran-mashhad',
    trainRouteFromTehran: '/train/tehran-mashhad',
  },
  {
    slug: 'kish',
    apiCode: 'kish',
    name: 'کیش',
    province: 'هرمزگان',
    tier: 1,
    heroSubtitle: 'رزرو آنلاین هتل‌های ۵ ستاره ساحلی، هتل‌های لوکس و اقتصادی جزیره کیش با مقایسه قیمت',
    popularAreas: ['بلوار ساحل و اسکله تفریحی', 'میدان امیرکبیر و مراکز خرید', 'ساحل مرجان', 'میدان پردیس'],
    stayTypes: ['هتل ۵ ستاره لوکس', 'هتل ساحلی', 'هتل ۴ و ۳ ستاره', 'سوئیت و اقامتگاه'],
    bestSeasons: 'آبان تا اوایل فروردین',
    highlights: 'سواحل مرجانی، تفریحات آبی، کشتی یونانی، شهر زیرزمینی کاریز، پارک دلفین و مراکز خرید منطقه آزاد',
    flightRouteFromTehran: '/flights/THR-KIH',
  },
  {
    slug: 'tehran',
    apiCode: 'tehran',
    name: 'تهران',
    province: 'تهران',
    tier: 1,
    heroSubtitle: 'مقایسه قیمت هتل‌های لوکس، تجاری، اقتصادی و هتل‌آپارتمان‌های شمال و مرکز تهران',
    popularAreas: ['خیابان ولیعصر و ونک', 'سعادت‌آباد و شهرک غرب', 'خیابان فردوسی و مرکز شهر', 'نزدیک فرودگاه امام خمینی و مهرآباد', 'نزدیک نمایشگاه بین‌المللی'],
    stayTypes: ['هتل ۵ ستاره و تجاری', 'هتل ۴ و ۳ ستاره', 'هتل‌آپارتمان', 'آپارتمان مبله'],
    bestSeasons: 'بهار و پاییز',
    highlights: 'نمایشگاه بین‌المللی، برج میلاد، پل طبیعت، کاخ سعدآباد و گلستان، مراکز تجاری و سفارتخانه‌ها',
  },
  {
    slug: 'shiraz',
    apiCode: 'shiraz',
    name: 'شیراز',
    province: 'فارس',
    tier: 1,
    heroSubtitle: 'رزرو آنلاین هتل‌های ۵ ستاره، بوتیک‌هتل‌های سنتی و اقامتگاه‌های تاریخی شهر شیراز',
    popularAreas: ['بلوار زند و مرکز شهر', 'بافت تاریخی و اطراف بازار وکیل', 'بلوار چمران و قصرالدشت', 'اطراف حافظیه و دروازه قرآن'],
    stayTypes: ['هتل ۵ ستاره', 'بوتیک‌هتل و هتل سنتی', 'هتل ۴ و ۳ ستاره', 'اقامتگاه بوم‌گردی'],
    bestSeasons: 'فروردین، اردیبهشت و پاییز',
    highlights: 'حافظیه، سعدیه، تخت جمشید، باغ ارم، مسجد نصیرالملک، ارگ کریم‌خان و بازار وکیل',
    flightRouteFromTehran: '/flights/THR-SYZ',
    busRouteFromTehran: '/bus/tehran-shiraz',
    trainRouteFromTehran: '/train/tehran-shiraz',
  },
  {
    slug: 'isfahan',
    apiCode: 'isfahan',
    name: 'اصفهان',
    province: 'اصفهان',
    tier: 1,
    heroSubtitle: 'مقایسه قیمت هتل‌های تاریخی، سنتی و مدرن اصفهان نزدیک میدان نقش جهان و زاینده‌رود',
    popularAreas: ['چهارباغ عباسی و سی‌وسه‌پل', 'اطراف میدان نقش جهان', 'محله جلفا', 'حاشیه زاینده‌رود'],
    stayTypes: ['هتل ۵ ستاره تاریخی', 'هتل سنتی و بوتیک', 'هتل ۳ و ۴ ستاره', 'هتل‌آپارتمان'],
    bestSeasons: 'بهار و پاییز',
    highlights: 'میدان نقش جهان، سی‌وسه‌پل، پل خواجو، کاخ عالی‌قاپو، مسجد شیخ لطف‌الله و کلیسای وانک',
    flightRouteFromTehran: '/flights/THR-IFN',
    busRouteFromTehran: '/bus/tehran-isfahan',
    trainRouteFromTehran: '/train/tehran-isfahan',
  },
  {
    slug: 'rasht',
    apiCode: 'rasht',
    name: 'رشت',
    province: 'گیلان',
    tier: 1,
    heroSubtitle: 'رزرو آنلاین هتل، ویلا، کلبه جنگلی و اقامتگاه بوم‌گردی در رشت و طبیعت گیلان',
    popularAreas: ['مرکز شهر و میدان شهرداری', 'گلسار', 'جاده انزلی و خمام', 'روستاهای جنگلی اطراف رشت'],
    stayTypes: ['هتل شهری', 'ویلا و سوئیت', 'کلبه جنگلی', 'اقامتگاه بوم‌گردی'],
    bestSeasons: 'بهار، تابستان و اوایل پاییز',
    highlights: 'میدان شهرداری رشت، بازار سنتی، موزه میراث روستایی، مرداب انزلی و غذاهای اصیل گیلانی',
    flightRouteFromTehran: '/flights/THR-RAS',
    busRouteFromTehran: '/bus/tehran-rasht',
  },
  {
    slug: 'tabriz',
    apiCode: 'tabriz',
    name: 'تبریز',
    province: 'آذربایجان شرقی',
    tier: 1,
    heroSubtitle: 'رزرو آنلاین هتل‌های ۵ ستاره، هتل‌های مرکز شهر و اقامتگاه‌های تبریز با کمترین قیمت',
    popularAreas: ['اطراف ائل‌گلی', 'خیابان امام و مرکز شهر', 'ولیعصر تبریز', 'نزدیک بازار بزرگ'],
    stayTypes: ['هتل ۵ ستاره', 'هتل ۴ و ۳ ستاره', 'هتل‌آپارتمان', 'اقامتگاه سنتی'],
    bestSeasons: 'بهار و تابستان',
    highlights: 'بازار بزرگ تبریز، پارک ائل‌گلی، روستای صخره‌ای کندوان، مسجد کبود و موزه آذربایجان',
    flightRouteFromTehran: '/flights/THR-TBZ',
    busRouteFromTehran: '/bus/tehran-tabriz',
    trainRouteFromTehran: '/train/tehran-tabriz',
  },
  {
    slug: 'qeshm',
    apiCode: 'qeshm',
    name: 'قشم',
    province: 'هرمزگان',
    tier: 1,
    heroSubtitle: 'رزرو آنلاین هتل، هتل‌آپارتمان و اقامتگاه‌های بوم‌گردی جزیره قشم با مقایسه زنده قیمت',
    popularAreas: ['مرکز شهر قشم و سیتی‌سنتر', 'ساحل زیتون', 'درگهان', 'روستاهای بوم‌گردی سهیلی و طبل'],
    stayTypes: ['هتل ۴ و ۳ ستاره', 'اقامتگاه بوم‌گردی', 'هتل‌آپارتمان', 'سوئیت ساحلی'],
    bestSeasons: 'آبان تا فروردین',
    highlights: 'دره ستارگان، جنگل حرا، جزایر ناز، تنگه چاهکوه، جزیره هنگام و بازارهای درگهان',
    flightRouteFromTehran: '/flights/THR-GSM',
  },
  {
    slug: 'yazd',
    apiCode: 'yazd',
    name: 'یزد',
    province: 'یزد',
    tier: 1,
    heroSubtitle: 'رزرو آنلاین هتل‌های سنتی خشتی، بوتیک‌هتل‌ها و اقامتگاه‌های تاریخی شهر یزد',
    popularAreas: ['بافت تاریخی و محله فهادان', 'اطراف میدان امیرچخماق', 'بلوار جمهوری و صفائیه', 'اطراف باغ دولت‌آباد'],
    stayTypes: ['هتل سنتی و تاریخی', 'هتل ۵ و ۴ ستاره', 'اقامتگاه بوم‌گردی', 'هتل‌آپارتمان'],
    bestSeasons: 'پاییز، زمستان و اوایل بهار',
    highlights: 'بافت تاریخی ثبت‌شده در یونسکو، میدان امیرچخماق، باغ دولت‌آباد، آتشکده زرتشتیان و کویر کاراکال',
    flightRouteFromTehran: '/flights/THR-AZD',
    busRouteFromTehran: '/bus/tehran-yazd',
    trainRouteFromTehran: '/train/tehran-yazd',
  },
  {
    slug: 'ramsar',
    apiCode: 'ramsar',
    name: 'رامسر',
    province: 'مازندران',
    tier: 1,
    heroSubtitle: 'اجاره ویلا ساحلی، کلبه جنگلی و رزرو هتل‌های رامسر با مشاهده امتیاز مهمانان',
    popularAreas: ['بلوار کازینو و ساحل', 'نزدیک تله‌کابین رامسر', 'جاده جواهرده و ییلاقات', 'سادات‌شهر و اربکله'],
    stayTypes: ['ویلا ساحلی و استخردار', 'کلبه جنگلی و چوبی', 'هتل ۵ و ۴ ستاره', 'سوئیت و آپارتمان'],
    bestSeasons: 'بهار، تابستان و اوایل پاییز',
    highlights: 'تله‌کابین رامسر، روستای ییلاقی جواهرده، کاخ مرمر، جنگل دالخانی و سواحل دریای خزر',
    flightRouteFromTehran: '/flights/THR-RZR',
  },
  {
    slug: 'chalus',
    apiCode: 'chalus',
    name: 'چالوس',
    province: 'مازندران',
    tier: 2,
    heroSubtitle: 'اجاره ویلا ساحلی و جنگلی، کلبه سوئیسی و رزرو هتل در چالوس و نمک‌آبرود',
    popularAreas: ['نمک‌آبرود', 'ساحل رادیو دریا', 'کلاردشت و مناطق جنگلی', 'مرکز شهر چالوس'],
    stayTypes: ['ویلا استخردار و ساحلی', 'کلبه سوئیسی و جنگلی', 'هتل و متل ساحلی', 'سوئیت'],
    bestSeasons: 'بهار، تابستان و اوایل پاییز',
    highlights: 'تله‌کابین نمک‌آبرود، ساحل رادیو دریا، دریاچه ولشت، جاده چالوس و پارک جنگلی فین',
  },
  {
    slug: 'sari',
    apiCode: 'sari',
    name: 'ساری',
    province: 'مازندران',
    tier: 2,
    heroSubtitle: 'رزرو آنلاین هتل، ویلا ساحلی فرح‌آباد و اقامتگاه‌های بوم‌گردی شهر ساری',
    popularAreas: ['ساحل فرح‌آباد (خزرآباد)', 'مرکز شهر ساری', 'مناطق جنگلی و پارک شهید زارع', 'چهاردانگه'],
    stayTypes: ['هتل ۵ و ۴ ستاره', 'ویلا ساحلی', 'کلبه جنگلی', 'اقامتگاه بوم‌گردی'],
    bestSeasons: 'بهار و پاییز',
    highlights: 'چشمه‌های باداب سورت، دریاچه چورت، ساحل فرح‌آباد، سد سلیمان‌تنگه و جنگل‌های هیرکانی',
    flightRouteFromTehran: '/flights/THR-SRY',
    busRouteFromTehran: '/bus/tehran-sari',
  },
  {
    slug: 'bandar-abbas',
    apiCode: 'bandar_abbas',
    name: 'بندرعباس',
    province: 'هرمزگان',
    tier: 2,
    heroSubtitle: 'رزرو آنلاین هتل‌های ساحلی، تجاری و اقتصادی بندرعباس نزدیک اسکله و مراکز خرید',
    popularAreas: ['بلوار ساحلی امام خمینی', 'نزدیک اسکله شهید حقانی', 'گلشهر', 'اطراف سیتی‌سنتر و مراکز خرید'],
    stayTypes: ['هتل ۵ ستاره ساحلی', 'هتل ۳ و ۴ ستاره', 'هتل‌آپارتمان', 'سوئیت مبله'],
    bestSeasons: 'پاییز و زمستان',
    highlights: 'سواحل خلیج فارس، اسکله حقانی برای سفر به هرمز و قشم، معبد هندوها و بازار ماهی‌فروشان',
    flightRouteFromTehran: '/flights/THR-BND',
    busRouteFromTehran: '/bus/tehran-bandar-abbas',
    trainRouteFromTehran: '/train/tehran-bandar-abbas',
  },
  {
    slug: 'kerman',
    apiCode: 'kerman',
    name: 'کرمان',
    province: 'کرمان',
    tier: 2,
    heroSubtitle: 'رزرو آنلاین هتل‌های ۵ ستاره، هتل‌های سنتی و اقامتگاه‌های کویری استان کرمان',
    popularAreas: ['مرکز شهر و اطراف گنجعلی‌خان', 'بلوار جمهوری', 'ماهان', 'شهداد (اقامتگاه‌های کویری)'],
    stayTypes: ['هتل ۵ ستاره', 'هتل ۴ و ۳ ستاره', 'اقامتگاه سنتی و بوم‌گردی', 'هتل‌آپارتمان'],
    bestSeasons: 'پاییز و بهار',
    highlights: 'مجموعه گنجعلی‌خان، باغ شازده ماهان، کلوت‌های شهداد، حمام وکیل و ارگ راین',
    flightRouteFromTehran: '/flights/THR-KER',
    busRouteFromTehran: '/bus/tehran-kerman',
    trainRouteFromTehran: '/train/tehran-kerman',
  },
];

const HOTEL_CITY_BY_SLUG = new Map<string, HotelCitySeoMeta>(
  HOTEL_CITIES_SEO.map((c) => [c.slug, c]),
);

const HOTEL_CITY_BY_APICODE = new Map<string, HotelCitySeoMeta>(
  HOTEL_CITIES_SEO.map((c) => [c.apiCode, c]),
);

function buildHotelCityFaqs(city: HotelCitySeoMeta): FAQ[] {
  const n = city.name;
  const areas = city.popularAreas.slice(0, 3).join('، ');
  const types = city.stayTypes.join('، ');

  return [
    {
      question: `قیمت رزرو هتل در ${n} چقدر است؟`,
      answer: `قیمت هتل و اقامتگاه در ${n} به نوع اقامتگاه (${types})، تعداد ستاره‌ها، موقعیت مکانی، تاریخ سفر (ایام عادی یا تعطیلات) و امکانات اتاق بستگی دارد. در بالای همین صفحه می‌توانید قیمت لحظه‌ای تمامی هتل‌ها و اقامتگاه‌های ${n} را مقایسه کنید.`,
    },
    {
      question: `بهترین مناطق برای رزرو هتل در ${n} کدام‌اند؟`,
      answer: `محبوب‌ترین مناطق اقامت در ${n} شامل ${areas} است. با توجه به هدف سفر (زیارتی، تفریحی، کاری یا طبیعت‌گردی) می‌توانید بهترین موقعیت را از لیست بالای صفحه انتخاب نمایید.`,
    },
    {
      question: `ساعت تحویل (Check-in) و تخلیه (Check-out) اتاق در هتل‌های ${n} چه ساعتی است؟`,
      answer: `در اغلب هتل‌ها و اقامتگاه‌های ${n} ساعت تحویل اتاق ۱۴:۰۰ و ساعت تخلیه اتاق ۱۲:۰۰ ظهر است. در صورت نیاز به ورود زودتر یا خروج دیرتر، قوانین نیم‌شارژ هر هتل پیش از رزرو نمایش داده می‌شود.`,
    },
    {
      question: `جریمه کنسلی (استرداد) رزرو هتل ${n} چقدر است؟`,
      answer: `قوانین کنسلی هر هتل یا ویلا در ${n} بسته به تاریخ رزرو (ایام پیک یا عادی)، تعداد روزهای باقی‌مانده تا ورود و سیاست اقامتگاه متفاوت است و پیش از پرداخت نهایی به‌صورت شفاف در صفحه رزرو درج شده است.`,
    },
    {
      question: `برای رزرو ارزان‌ترین هتل یا اقامتگاه در ${n} چه باید کرد؟`,
      answer: `برای پیدا کردن ارزان‌ترین اقامتگاه در ${n}، مرتب‌سازی نتایج بالای صفحه را روی «ارزان‌ترین» قرار دهید و از فیلتر حداکثر قیمت و نوع اقامتگاه (مانند هتل‌آپارتمان یا بوم‌گردی) استفاده کنید. همچنین سفر در روزهای میانی هفته معمولاً نرخ مناسب‌تری دارد.`,
    },
    {
      question: `مدارک لازم هنگام پذیرش در هتل‌های ${n} چیست؟`,
      answer: `ارائه اصل کارت ملی هوشمند برای تمامی مهمانان و همچنین شناسنامه یا صیغه‌نامه معتبر با مهر برجسته برای زوجین هنگام پذیرش در هتل‌ها و اقامتگاه‌های رسمی ${n} الزامی است.`,
    },
    {
      question: `چگونه نظرات مهمانان و امکانات هتل‌های ${n} را قبل از رزرو بررسی کنیم؟`,
      answer: `روی کارت هر هتل و اقامتگاه در بالای همین صفحه، امتیاز واقعی مسافران قبلی، نوع اقامتگاه و قیمت هر شب نمایش داده شده است و می‌توانید نتایج را بر اساس «بالاترین امتیاز» مرتب یا فیلتر کنید.`,
    },
  ];
}

export interface ParsedHotelCityResult {
  status: 'ok' | 'redirect' | 'invalid';
  canonicalSlug?: string;
}

export function parseHotelCitySlug(rawSlug: string): ParsedHotelCityResult {
  const cleaned = decodeURIComponent(rawSlug || '').trim();
  const normalized = cleaned.toLowerCase().replace(/_/g, '-');
  const city = HOTEL_CITY_BY_SLUG.get(normalized);
  if (!city) {
    return { status: 'invalid' };
  }
  if (cleaned !== city.slug) {
    return { status: 'redirect', canonicalSlug: city.slug };
  }
  return { status: 'ok', canonicalSlug: city.slug };
}

export function getHotelCityInfo(slugOrApiCode: string): HotelCityInfo | null {
  const normalized = slugOrApiCode.toLowerCase().replace(/_/g, '-');
  const city =
    HOTEL_CITY_BY_SLUG.get(normalized) ??
    HOTEL_CITY_BY_APICODE.get(slugOrApiCode.toLowerCase());
  if (!city) return null;

  return {
    ...city,
    faqs: buildHotelCityFaqs(city),
  };
}

export function getAllStaticHotelCitySlugs(): string[] {
  return HOTEL_CITIES_SEO.map((c) => c.slug);
}

export function getHotelCitySeoPath(apiCodeOrSlug: string): string {
  const city =
    HOTEL_CITY_BY_APICODE.get(apiCodeOrSlug.toLowerCase()) ??
    HOTEL_CITY_BY_SLUG.get(apiCodeOrSlug.toLowerCase().replace(/_/g, '-'));
  return city ? `/hotel/${city.slug}` : `/hotel/results?city=${encodeURIComponent(apiCodeOrSlug)}&guests=2`;
}

export function getHotelSeoPillLinks(
  currentSlug: string,
): Array<{ href: string; label: string }> {
  const pills: Array<{ href: string; label: string }> = [
    { href: '/hotel', label: 'رزرو آنلاین هتل' },
    { href: '/hotel/mashhad', label: 'رزرو هتل مشهد' },
    { href: '/hotel/kish', label: 'رزرو هتل کیش' },
    { href: '/hotel/tehran', label: 'رزرو هتل تهران' },
    { href: '/hotel/shiraz', label: 'رزرو هتل شیراز' },
    { href: '/hotel/isfahan', label: 'رزرو هتل اصفهان' },
    { href: '/hotel/rasht', label: 'رزرو هتل و ویلا رشت' },
    { href: '/hotel/tabriz', label: 'رزرو هتل تبریز' },
    { href: '/hotel/qeshm', label: 'رزرو هتل قشم' },
    { href: '/hotel/yazd', label: 'رزرو هتل سنتی یزد' },
    { href: '/hotel/ramsar', label: 'اجاره ویلا و هتل رامسر' },
    { href: '/hotel/chalus', label: 'اجاره ویلا چالوس' },
    { href: '/hotel/sari', label: 'رزرو هتل ساری' },
    { href: '/hotel/bandar-abbas', label: 'رزرو هتل بندرعباس' },
    { href: '/hotel/kerman', label: 'رزرو هتل کرمان' },
    { href: '/flights/THR-MHD', label: 'بلیط هواپیما تهران مشهد' },
    { href: '/flights/THR-KIH', label: 'بلیط هواپیما تهران کیش' },
    { href: '/train/tehran-mashhad', label: 'بلیط قطار تهران مشهد' },
    { href: '/bus/tehran-mashhad', label: 'بلیط اتوبوس تهران مشهد' },
  ];

  const currentHref = `/hotel/${currentSlug}`;
  return pills.filter((item) => item.href !== currentHref);
}
