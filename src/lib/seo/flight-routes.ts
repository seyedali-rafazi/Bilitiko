import {
  DOMESTIC_AIRPORTS_DATA,
  INTERNATIONAL_AIRPORTS_DATA,
} from '@/lib/locations-data';
import type { FAQ } from '@/lib/types';

export interface AirportSeoMeta {
  code: string;
  cityName: string;
  countryOrProvince: string;
  airportName: string;
  isDomestic: boolean;
  lat: number;
  lon: number;
  travelVibe: string;
  bestSeasons: string;
  highlights: string;
}

export interface CuratedRouteSeed {
  origin: string;
  destination: string;
  tier: 1 | 2;
}

export interface FlightRouteInfo {
  slug: string;
  originCode: string;
  destinationCode: string;
  origin: AirportSeoMeta;
  destination: AirportSeoMeta;
  isInternational: boolean;
  tier: 1 | 2;
  distanceKm: number;
  durationMinutes: number;
  durationLabel: string;
  airlines: string[];
  faqs: FAQ[];
  reverseSlug: string;
  hasReverseCurated: boolean;
}

const AIRPORT_EXTRA: Record<
  string,
  {
    cityName: string;
    airportName?: string;
    countryOrProvince?: string;
    isDomestic: boolean;
    lat: number;
    lon: number;
    travelVibe: string;
    bestSeasons: string;
    highlights: string;
  }
> = {
  // ── Domestic Airports ──
  THR: {
    cityName: 'تهران',
    airportName: 'فرودگاه بین‌المللی مهرآباد',
    countryOrProvince: 'تهران',
    isDomestic: true,
    lat: 35.6892,
    lon: 51.3134,
    travelVibe: 'کاری، تجاری، اداری و تفریحی',
    bestSeasons: 'بهار و پاییز',
    highlights: 'پایتخت ایران، مراکز تجاری، نمایشگاه بین‌المللی، برج میلاد و کاخ‌های تاریخی',
  },
  IKA: {
    cityName: 'تهران',
    airportName: 'فرودگاه بین‌المللی امام خمینی',
    countryOrProvince: 'ایران',
    isDomestic: false,
    lat: 35.4161,
    lon: 51.1522,
    travelVibe: 'بین‌المللی، کاری و گردشگری',
    bestSeasons: 'تمام فصول سال',
    highlights: 'اصلی‌ترین دروازه پروازهای خارجی ایران در جنوب تهران',
  },
  MHD: {
    cityName: 'مشهد',
    airportName: 'فرودگاه بین‌المللی شهید هاشمی‌نژاد مشهد',
    countryOrProvince: 'خراسان رضوی',
    isDomestic: true,
    lat: 36.2352,
    lon: 59.641,
    travelVibe: 'زیارتی، سیاحتی و خانوادگی',
    bestSeasons: 'بهار، اوایل تابستان و پاییز',
    highlights: 'حرم مطهر امام رضا (ع)، طرقبه، شاندیز، مراکز خرید مدرن و بازار رضا',
  },
  KIH: {
    cityName: 'کیش',
    airportName: 'فرودگاه بین‌المللی کیش',
    countryOrProvince: 'هرمزگان',
    isDomestic: true,
    lat: 26.5262,
    lon: 53.9802,
    travelVibe: 'تفریحی، ساحلی و خرید',
    bestSeasons: 'پاییز، زمستان و اوایل بهار',
    highlights: 'سواحل مرجانی، تفریحات آبی، کشتی یونانی، شهر زیرزمینی کاریز و مراکز خرید منطقه آزاد',
  },
  SYZ: {
    cityName: 'شیراز',
    airportName: 'فرودگاه بین‌المللی شهید دستغیب شیراز',
    countryOrProvince: 'فارس',
    isDomestic: true,
    lat: 29.5392,
    lon: 52.5898,
    travelVibe: 'تاریخی، فرهنگی و ادبی',
    bestSeasons: 'فروردین، اردیبهشت و پاییز',
    highlights: 'حافظیه، سعدیه، تخت جمشید، باغ ارم، مسجد نصیرالملک و بازار وکیل',
  },
  IFN: {
    cityName: 'اصفهان',
    airportName: 'فرودگاه بین‌المللی شهید بهشتی اصفهان',
    countryOrProvince: 'اصفهان',
    isDomestic: true,
    lat: 32.7508,
    lon: 51.8613,
    travelVibe: 'تاریخی، هنری و تجاری',
    bestSeasons: 'بهار و پاییز',
    highlights: 'میدان نقش جهان، سی‌وسه‌پل، پل خواجو، کاخ عالی‌قاپو و کلیسای وانک',
  },
  TBZ: {
    cityName: 'تبریز',
    airportName: 'فرودگاه بین‌المللی شهید مدنی تبریز',
    countryOrProvince: 'آذربایجان شرقی',
    isDomestic: true,
    lat: 38.1339,
    lon: 46.235,
    travelVibe: 'تاریخی، تجاری و کوهستانی',
    bestSeasons: 'بهار و تابستان',
    highlights: 'بازار بزرگ تبریز، ائل‌گلی، روستای کندوان، مسجد کبود و موزه آذربایجان',
  },
  AWZ: {
    cityName: 'اهواز',
    airportName: 'فرودگاه بین‌المللی سپهبد قاسم سلیمانی اهواز',
    countryOrProvince: 'خوزستان',
    isDomestic: true,
    lat: 31.3374,
    lon: 48.762,
    travelVibe: 'کاری، نفتی و گردشگری زمستانی',
    bestSeasons: 'آبان تا اوایل فروردین',
    highlights: 'رود کارون، پل سفید، بازار لشکرآباد و دسترسی به آثار باستانی شوش و چغازنبیل',
  },
  BND: {
    cityName: 'بندرعباس',
    airportName: 'فرودگاه بین‌المللی بندرعباس',
    countryOrProvince: 'هرمزگان',
    isDomestic: true,
    lat: 27.2183,
    lon: 56.3778,
    travelVibe: 'تجاری، بندری و ساحلی',
    bestSeasons: 'پاییز و زمستان',
    highlights: 'سواحل خلیج فارس، اسکله حقانی و دسترسی سریع به جزایر هرمز، قشم و هنگام',
  },
  GSM: {
    cityName: 'قشم',
    airportName: 'فرودگاه بین‌المللی قشم',
    countryOrProvince: 'هرمزگان',
    isDomestic: true,
    lat: 26.7546,
    lon: 55.9024,
    travelVibe: 'طبیعت‌گردی، ساحلی و خرید',
    bestSeasons: 'آبان تا فروردین',
    highlights: 'دره ستارگان، جنگل حرا، جزایر ناز، تنگه چاهکوه و بازارهای درگهان',
  },
  AZD: {
    cityName: 'یزد',
    airportName: 'فرودگاه بین‌المللی شهید صدوقی یزد',
    countryOrProvince: 'یزد',
    isDomestic: true,
    lat: 31.9049,
    lon: 54.2765,
    travelVibe: 'تاریخی، کویری و معماری سنتی',
    bestSeasons: 'پاییز، زمستان و اوایل بهار',
    highlights: 'بافت تاریخی یزد، میدان امیرچخماق، باغ دولت‌آباد، آتشکده زرتشتیان و کویرهای اطراف',
  },
  KER: {
    cityName: 'کرمان',
    airportName: 'فرودگاه بین‌المللی آیت‌الله هاشمی رفسنجانی کرمان',
    countryOrProvince: 'کرمان',
    isDomestic: true,
    lat: 30.2744,
    lon: 56.9511,
    travelVibe: 'تاریخی، کویری و کاری',
    bestSeasons: 'پاییز و بهار',
    highlights: 'مجموعه گنجعلی‌خان، باغ شازده ماهان، کلوت‌های شهداد و ارگ راین',
  },
  RAS: {
    cityName: 'رشت',
    airportName: 'فرودگاه بین‌المللی سردار جنگل رشت',
    countryOrProvince: 'گیلان',
    isDomestic: true,
    lat: 37.325,
    lon: 49.6057,
    travelVibe: 'طبیعت‌گردی، شکم‌گردی و جنگلی',
    bestSeasons: 'بهار، تابستان و اوایل پاییز',
    highlights: 'میدان شهرداری رشت، بازار سنتی، دسترسی به ماسوله، انزلی و جنگل‌های گیلان',
  },
  KSH: {
    cityName: 'کرمانشاه',
    airportName: 'فرودگاه بین‌المللی شهید اشرفی اصفهانی کرمانشاه',
    countryOrProvince: 'کرمانشاه',
    isDomestic: true,
    lat: 34.3459,
    lon: 47.1581,
    travelVibe: 'تاریخی، فرهنگی و کاری',
    bestSeasons: 'بهار و پاییز',
    highlights: 'طاق بستان، کتیبه بیستون، تکیه معاون‌الملک و طبیعت اورامانات',
  },
  OMH: {
    cityName: 'ارومیه',
    airportName: 'فرودگاه بین‌المللی شهید باکری ارومیه',
    countryOrProvince: 'آذربایجان غربی',
    isDomestic: true,
    lat: 37.6681,
    lon: 45.0687,
    travelVibe: 'طبیعت‌گردی، تاریخی و تجاری',
    bestSeasons: 'بهار و تابستان',
    highlights: 'دریاچه ارومیه، بازار قدیمی، کلیسای ننه مریم و دریاچه مارمیشو',
  },
  ZAH: {
    cityName: 'زاهدان',
    airportName: 'فرودگاه بین‌المللی زاهدان',
    countryOrProvince: 'سیستان و بلوچستان',
    isDomestic: true,
    lat: 29.4757,
    lon: 60.9062,
    travelVibe: 'کاری، تجاری و اداری',
    bestSeasons: 'پاییز و زمستان',
    highlights: 'بازار رسولی، موزه منطقه‌ای جنوب شرق و دسترسی به جاذبه‌های سیستان و بلوچستان',
  },
  BUZ: {
    cityName: 'بوشهر',
    airportName: 'فرودگاه بین‌المللی بوشهر',
    countryOrProvince: 'بوشهر',
    isDomestic: true,
    lat: 28.9448,
    lon: 50.8346,
    travelVibe: 'ساحلی، کاری و تاریخی',
    bestSeasons: 'پاییز و زمستان',
    highlights: 'بافت تاریخی بوشهر، سواحل خلیج فارس، عمارت دهدشتی و غذاهای دریایی',
  },
  ABD: {
    cityName: 'آبادان',
    airportName: 'فرودگاه بین‌المللی آیت‌الله جمی آبادان',
    countryOrProvince: 'خوزستان',
    isDomestic: true,
    lat: 30.3711,
    lon: 48.2283,
    travelVibe: 'کاری، تجاری و منطقه‌آزاد',
    bestSeasons: 'آبان تا فروردین',
    highlights: 'منطقه آزاد اروند، اروندرود، بازارهای محلی و فرهنگ خونگرم جنوب',
  },
  PGU: {
    cityName: 'عسلویه',
    airportName: 'فرودگاه بین‌المللی خلیج فارس عسلویه',
    countryOrProvince: 'بوشهر',
    isDomestic: true,
    lat: 27.3796,
    lon: 52.7377,
    travelVibe: 'کاری، انرژی و ساحلی',
    bestSeasons: 'پاییز و زمستان',
    highlights: 'منطقه ویژه اقتصادی انرژی پارس، ساحل نایبند و پارک ملی دریایی نایبند',
  },
  ZBR: {
    cityName: 'چابهار',
    airportName: 'فرودگاه بین‌المللی کنارک چابهار',
    countryOrProvince: 'سیستان و بلوچستان',
    isDomestic: true,
    lat: 25.4433,
    lon: 60.3821,
    travelVibe: 'طبیعت‌گردی، اقیانوسی و خرید',
    bestSeasons: 'پاییز، زمستان و اوایل بهار',
    highlights: 'سواحل مکران، کوه‌های مریخی، تالاب لیپار، بندر بریس و منطقه آزاد چابهار',
  },
  ADU: {
    cityName: 'اردبیل',
    airportName: 'فرودگاه بین‌المللی اردبیل',
    countryOrProvince: 'اردبیل',
    isDomestic: true,
    lat: 38.3257,
    lon: 48.4244,
    travelVibe: 'ییلاقی، تاریخی و آب‌درمانی',
    bestSeasons: 'بهار و تابستان',
    highlights: 'بقعه شیخ صفی‌الدین اردبیلی، دریاچه شورابیل، سرعین و گردنه حیران',
  },
  SRY: {
    cityName: 'ساری',
    airportName: 'فرودگاه بین‌المللی دشت ناز ساری',
    countryOrProvince: 'مازندران',
    isDomestic: true,
    lat: 36.6358,
    lon: 53.1936,
    travelVibe: 'طبیعت‌گردی، جنگلی و ساحلی',
    bestSeasons: 'بهار و پاییز',
    highlights: 'باداب سورت، دریاچه چورت، سواحل خزر و جنگل‌های هیرکانی مازندران',
  },
  GBT: {
    cityName: 'گرگان',
    airportName: 'فرودگاه بین‌المللی گرگان',
    countryOrProvince: 'گلستان',
    isDomestic: true,
    lat: 36.9094,
    lon: 54.4013,
    travelVibe: 'طبیعت‌گردی، جنگلی و تاریخی',
    bestSeasons: 'بهار و پاییز',
    highlights: 'جنگل ناهارخوران، النگدره، بافت تاریخی گرگان و دسترسی به پارک ملی گلستان',
  },
  XBJ: {
    cityName: 'بیرجند',
    airportName: 'فرودگاه بین‌المللی شهید کاوه بیرجند',
    countryOrProvince: 'خراسان جنوبی',
    isDomestic: true,
    lat: 32.8981,
    lon: 59.2661,
    travelVibe: 'تاریخی، کاری و دانشگاهی',
    bestSeasons: 'بهار و پاییز',
    highlights: 'باغ اکبریه، قلعه بیرجند، مدرسه شوکتیه و زعفران و زرشک خراسان جنوبی',
  },
  RZR: {
    cityName: 'رامسر',
    airportName: 'فرودگاه رامسر',
    countryOrProvince: 'مازندران',
    isDomestic: true,
    lat: 36.9099,
    lon: 50.6796,
    travelVibe: 'تفریحی، ساحلی و جنگلی',
    bestSeasons: 'بهار، تابستان و اوایل پاییز',
    highlights: 'تله‌کابین رامسر، جاده جواهرده، کاخ مرمر، جنگل دالخانی و سواحل خزر',
  },
  DEF: {
    cityName: 'دزفول',
    airportName: 'فرودگاه دزفول',
    countryOrProvince: 'خوزستان',
    isDomestic: true,
    lat: 32.4344,
    lon: 48.3976,
    travelVibe: 'تاریخی، طبیعت‌گردی و کاری',
    bestSeasons: 'پاییز و زمستان',
    highlights: 'رود دز، پل باستانی دزفول، دره توبیرون و بافت سنتی آجری',
  },
  KHD: {
    cityName: 'خرم‌آباد',
    airportName: 'فرودگاه بین‌المللی شهدای خرم‌آباد',
    countryOrProvince: 'لرستان',
    isDomestic: true,
    lat: 33.4354,
    lon: 48.2829,
    travelVibe: 'تاریخی، آبشارها و طبیعت‌گردی',
    bestSeasons: 'بهار و اوایل پاییز',
    highlights: 'قلعه فلک‌الافلاک، دریاچه کیو و آبشارهای زیبای استان لرستان',
  },
  SDG: {
    cityName: 'سنندج',
    airportName: 'فرودگاه سنندج',
    countryOrProvince: 'کردستان',
    isDomestic: true,
    lat: 35.2459,
    lon: 47.0092,
    travelVibe: 'فرهنگی، کوهستانی و طبیعت‌گردی',
    bestSeasons: 'بهار و تابستان',
    highlights: 'پارک آبیدر، عمارت خسروآباد، بازار سنندج و طبیعت بکر کردستان',
  },
  BJB: {
    cityName: 'بجنورد',
    airportName: 'فرودگاه بجنورد',
    countryOrProvince: 'خراسان شمالی',
    isDomestic: true,
    lat: 37.493,
    lon: 57.3082,
    travelVibe: 'کاری، تاریخی و طبیعت‌گردی',
    bestSeasons: 'بهار و پاییز',
    highlights: 'عمارت مفخم، گردشگاه باباامان و بش‌قارداش',
  },
  IIL: {
    cityName: 'ایلام',
    airportName: 'فرودگاه شهدای ایلام',
    countryOrProvince: 'ایلام',
    isDomestic: true,
    lat: 33.5866,
    lon: 46.4048,
    travelVibe: 'زیارتی، کاری و طبیعت‌گردی',
    bestSeasons: 'بهار و پاییز',
    highlights: 'دسترسی به مرز مهران، تنگه کافرین و جنگل‌های بلوط زاگرس',
  },
  SYJ: {
    cityName: 'سیرجان',
    airportName: 'فرودگاه سیرجان',
    countryOrProvince: 'کرمان',
    isDomestic: true,
    lat: 29.5509,
    lon: 55.6727,
    travelVibe: 'صنعتی، معدنی و کاری',
    bestSeasons: 'بهار و پاییز',
    highlights: 'منطقه ویژه اقتصادی سیرجان، باغ سنگی و بادگیر چپقی',
  },
  LRR: {
    cityName: 'لار',
    airportName: 'فرودگاه بین‌المللی آیت‌الله آیت‌اللهی لارستان',
    countryOrProvince: 'فارس',
    isDomestic: true,
    lat: 27.6747,
    lon: 54.3833,
    travelVibe: 'کاری، تجاری و خانوادگی',
    bestSeasons: 'پاییز و زمستان',
    highlights: 'بازار قیصریه لار، قلعه اژدهاپیکر و ارتباط پروازی فعال با کشورهای حاشیه خلیج فارس',
  },

  // ── International Airports ──
  IST: {
    cityName: 'استانبول',
    airportName: 'فرودگاه بین‌المللی استانبول (IST)',
    countryOrProvince: 'ترکیه',
    isDomestic: false,
    lat: 41.2753,
    lon: 28.7519,
    travelVibe: 'گردشگری، خرید، تجاری و فرهنگی',
    bestSeasons: 'بهار و پاییز',
    highlights: 'تنگه بسفر، میدان تکسیم، خیابان استقلال، ایاصوفیه، مسجد آبی و مراکز خرید بزرگ',
  },
  SAW: {
    cityName: 'استانبول (صبیحا)',
    airportName: 'فرودگاه بین‌المللی صبیحا گوکچن (SAW)',
    countryOrProvince: 'ترکیه',
    isDomestic: false,
    lat: 40.8986,
    lon: 29.3092,
    travelVibe: 'گردشگری، اقتصادی و خرید',
    bestSeasons: 'بهار و پاییز',
    highlights: 'بخش آسیایی استانبول، کادیکوی، خیابان بغداد و پروازهای اقتصادی به ترکیه',
  },
  DXB: {
    cityName: 'دبی',
    airportName: 'فرودگاه بین‌المللی دبی (DXB)',
    countryOrProvince: 'امارات',
    isDomestic: false,
    lat: 25.2532,
    lon: 55.3657,
    travelVibe: 'تجاری، لوکس، تفریحی و خرید',
    bestSeasons: 'آبان تا فروردین',
    highlights: 'برج خلیفه، دبی مال، ساحل جمیرا، موزه آینده، سافاری کویر و نمایشگاه‌های بین‌المللی',
  },
  SHJ: {
    cityName: 'شارجه',
    airportName: 'فرودگاه بین‌المللی شارجه (SHJ)',
    countryOrProvince: 'امارات',
    isDomestic: false,
    lat: 25.3286,
    lon: 55.5172,
    travelVibe: 'اقتصادی، خانوادگی و دسترسی به دبی',
    bestSeasons: 'پاییز و زمستان',
    highlights: 'پروازهای مقرون‌به‌صرفه به امارات و فاصله کوتاه زمینی تا دبی',
  },
  AUH: {
    cityName: 'ابوظبی',
    airportName: 'فرودگاه بین‌المللی زاید ابوظبی (AUH)',
    countryOrProvince: 'امارات',
    isDomestic: false,
    lat: 24.433,
    lon: 54.6511,
    travelVibe: 'تجاری، فرهنگی و تفریحی',
    bestSeasons: 'پاییز و زمستان',
    highlights: 'مسجد شیخ زاید، جزیره یاس، دنیای فراری و موزه لوور ابوظبی',
  },
  NJF: {
    cityName: 'نجف',
    airportName: 'فرودگاه بین‌المللی نجف (NJF)',
    countryOrProvince: 'عراق',
    isDomestic: false,
    lat: 31.9897,
    lon: 44.4043,
    travelVibe: 'زیارتی',
    bestSeasons: 'پاییز، زمستان و اوایل بهار',
    highlights: 'حرم مطهر حضرت علی (ع)، مسجد کوفه و دسترسی نزدیک به کربلای معلی',
  },
  BGW: {
    cityName: 'بغداد',
    airportName: 'فرودگاه بین‌المللی بغداد (BGW)',
    countryOrProvince: 'عراق',
    isDomestic: false,
    lat: 33.2625,
    lon: 44.2346,
    travelVibe: 'زیارتی و کاری',
    bestSeasons: 'پاییز و زمستان',
    highlights: 'حرم مطهر کاظمین، دسترسی به سامرا و کربلا و مراکز تجاری عراق',
  },
  TBS: {
    cityName: 'تفلیس',
    airportName: 'فرودگاه بین‌المللی تفلیس (TBS)',
    countryOrProvince: 'گرجستان',
    isDomestic: false,
    lat: 41.6692,
    lon: 44.9547,
    travelVibe: 'گردشگری، بدون ویزا و تاریخی',
    bestSeasons: 'بهار، تابستان و پاییز',
    highlights: 'بافت قدیمی تفلیس، پل صلح، قلعه ناریکالا، خیابان روستاولی و سفر بدون نیاز به ویزا',
  },
  EVN: {
    cityName: 'ایروان',
    airportName: 'فرودگاه بین‌المللی زوارتنوتس (EVN)',
    countryOrProvince: 'ارمنستان',
    isDomestic: false,
    lat: 40.1473,
    lon: 44.3959,
    travelVibe: 'گردشگری، بدون ویزا و کوتاه‌مدت',
    bestSeasons: 'بهار، تابستان و پاییز',
    highlights: 'میدان جمهوری، مجموعه کاسکاد، دریاچه سوان و سفر سریع و بدون ویزا از ایران',
  },
  DOH: {
    cityName: 'دوحه',
    airportName: 'فرودگاه بین‌المللی حمد (DOH)',
    countryOrProvince: 'قطر',
    isDomestic: false,
    lat: 25.2731,
    lon: 51.6081,
    travelVibe: 'تجاری، لوکس و ترانزیت بین‌المللی',
    bestSeasons: 'آبان تا فروردین',
    highlights: 'سوق واقف، موزه هنرهای اسلامی، کورنیش دوحه و هاب پروازهای قطر ایرویز به جهان',
  },
  MCT: {
    cityName: 'مسقط',
    airportName: 'فرودگاه بین‌المللی مسقط (MCT)',
    countryOrProvince: 'عمان',
    isDomestic: false,
    lat: 23.5933,
    lon: 58.2844,
    travelVibe: 'تجاری، تفریحی و سفر کوتاه بدون ویزا',
    bestSeasons: 'پاییز و زمستان',
    highlights: 'مسجد سلطان قابوس، بازار مطرح، سواحل آرام عمان و سفر آسان برای ایرانیان',
  },
  AYT: {
    cityName: 'آنتالیا',
    airportName: 'فرودگاه بین‌المللی آنتالیا (AYT)',
    countryOrProvince: 'ترکیه',
    isDomestic: false,
    lat: 36.8987,
    lon: 30.8005,
    travelVibe: 'تفریحی، ساحلی و هتل‌های UALL',
    bestSeasons: 'بهار، تابستان و اوایل پاییز',
    highlights: 'سواحل مدیترانه، هتل‌های ریزورت، کالیچی، پارک‌های آبی و آبشار دودن',
  },
  ANK: {
    cityName: 'آنکارا',
    airportName: 'فرودگاه بین‌المللی اسن‌بوغا آنکارا (ESB)',
    countryOrProvince: 'ترکیه',
    isDomestic: false,
    lat: 40.1281,
    lon: 32.9951,
    travelVibe: 'اداری، سفارتی، دانشگاهی و تجاری',
    bestSeasons: 'بهار و پاییز',
    highlights: 'پایتخت ترکیه، سفارتخانه‌ها، دانشگاه‌های معتبر و مراکز تجاری آنکارا',
  },
  IZM: {
    cityName: 'ازمیر',
    airportName: 'فرودگاه عدنان مندرس ازمیر (ADB)',
    countryOrProvince: 'ترکیه',
    isDomestic: false,
    lat: 38.2924,
    lon: 27.157,
    travelVibe: 'ساحلی، تفریحی و آرام',
    bestSeasons: 'بهار، تابستان و پاییز',
    highlights: 'سواحل دریای اژه، چشمه، آلاچاتی، کوش‌آداسی و شهر باستانی افسوس',
  },
  GYD: {
    cityName: 'باکو',
    airportName: 'فرودگاه بین‌المللی حیدر علی‌اف (GYD)',
    countryOrProvince: 'آذربایجان',
    isDomestic: false,
    lat: 40.4675,
    lon: 50.0467,
    travelVibe: 'گردشگری، مدرن و تاریخی',
    bestSeasons: 'بهار و پاییز',
    highlights: 'برج‌های شعله، ایچری‌شهر، بلوار ساحلی خزر و مرکز فرهنگی حیدر علی‌اف',
  },
  KWI: {
    cityName: 'کویت',
    airportName: 'فرودگاه بین‌المللی کویت (KWI)',
    countryOrProvince: 'کویت',
    isDomestic: false,
    lat: 29.2266,
    lon: 47.9689,
    travelVibe: 'کاری، تجاری و خانوادگی',
    bestSeasons: 'پاییز و زمستان',
    highlights: 'برج‌های کویت، مراکز خرید مدرن و پروازهای کوتاه به حاشیه خلیج فارس',
  },
  MOW: {
    cityName: 'مسکو',
    airportName: 'فرودگاه‌های بین‌المللی مسکو (SVO / VKO)',
    countryOrProvince: 'روسیه',
    isDomestic: false,
    lat: 55.9726,
    lon: 37.4146,
    travelVibe: 'گردشگری، تاریخی و تجاری',
    bestSeasons: 'بهار و تابستان',
    highlights: 'میدان سرخ، کاخ کرملین، کلیسای سنت باسیل، متروی تاریخی مسکو و خیابان آربات',
  },
  KUL: {
    cityName: 'کوالالامپور',
    airportName: 'فرودگاه بین‌المللی کوالالامپور (KUL)',
    countryOrProvince: 'مالزی',
    isDomestic: false,
    lat: 2.7456,
    lon: 101.7072,
    travelVibe: 'گردشگری، خانوادگی و بدون ویزا',
    bestSeasons: 'تمام فصول سال',
    highlights: 'برج‌های دوقلوی پتروناس، غار باتو، بوکیت بینتانگ و سفر بدون ویزا برای ایرانیان',
  },
  BKK: {
    cityName: 'بانکوک',
    airportName: 'فرودگاه بین‌المللی سووارنابومی (BKK)',
    countryOrProvince: 'تایلند',
    isDomestic: false,
    lat: 13.69,
    lon: 100.7501,
    travelVibe: 'گردشگری، تفریحی و خرید',
    bestSeasons: 'آبان تا اسفند',
    highlights: 'کاخ بزرگ بانکوک، بازارهای شناور، مراکز خرید مدرن و دسترسی به پاتایا و پوکت',
  },
  FRA: {
    cityName: 'فرانکفورت',
    airportName: 'فرودگاه بین‌المللی فرانکفورت (FRA)',
    countryOrProvince: 'آلمان',
    isDomestic: false,
    lat: 50.0379,
    lon: 8.5622,
    travelVibe: 'تجاری، تحصیلی و دروازه اروپا',
    bestSeasons: 'بهار و تابستان',
    highlights: 'مهم‌ترین هاب هوایی آلمان و مرکز مالی و نمایشگاهی اروپا',
  },
  LON: {
    cityName: 'لندن',
    airportName: 'فرودگاه‌های بین‌المللی لندن (LHR / LGW)',
    countryOrProvince: 'انگلستان',
    isDomestic: false,
    lat: 51.47,
    lon: -0.4543,
    travelVibe: 'تحصیلی، تجاری، خانوادگی و گردشگری',
    bestSeasons: 'بهار و تابستان',
    highlights: 'بیگ بن، برج لندن، موزه بریتانیا، هاید پارک و دانشگاه‌های برتر جهان',
  },
  PAR: {
    cityName: 'پاریس',
    airportName: 'فرودگاه بین‌المللی شارل دوگل پاریس (CDG)',
    countryOrProvince: 'فرانسه',
    isDomestic: false,
    lat: 49.0097,
    lon: 2.5479,
    travelVibe: 'گردشگری، هنری و فرهنگی',
    bestSeasons: 'بهار و پاییز',
    highlights: 'برج ایفل، موزه لوور، خیابان شانزه‌لیزه و رود سن',
  },
  AMS: {
    cityName: 'آمستردام',
    airportName: 'فرودگاه اسخیپول آمستردام (AMS)',
    countryOrProvince: 'هلند',
    isDomestic: false,
    lat: 52.3105,
    lon: 4.7683,
    travelVibe: 'گردشگری، تحصیلی و کاری',
    bestSeasons: 'بهار و تابستان',
    highlights: 'کانال‌های تاریخی، موزه ون‌گوگ، میدان دام و یکی از بهترین فرودگاه‌های اروپا',
  },
  VIE: {
    cityName: 'وین',
    airportName: 'فرودگاه بین‌المللی وین (VIE)',
    countryOrProvince: 'اتریش',
    isDomestic: false,
    lat: 48.1103,
    lon: 16.5697,
    travelVibe: 'فرهنگی، تحصیلی و گردشگری',
    bestSeasons: 'بهار و پاییز',
    highlights: 'کاخ شون‌برون، اپرای دولتی وین، معماری کلاسیک اروپایی و کیفیت بالای زندگی',
  },
  ROM: {
    cityName: 'رم',
    airportName: 'فرودگاه فیومیچینو رم (FCO)',
    countryOrProvince: 'ایتالیا',
    isDomestic: false,
    lat: 41.8003,
    lon: 12.2389,
    travelVibe: 'تاریخی، هنری و تحصیلی',
    bestSeasons: 'بهار و پاییز',
    highlights: 'کولوسئوم، واتیکان، فواره تروی و تاریخ غنی امپراتوری روم',
  },
  MIL: {
    cityName: 'میلان',
    airportName: 'فرودگاه مالپنسا میلان (MXP)',
    countryOrProvince: 'ایتالیا',
    isDomestic: false,
    lat: 45.63,
    lon: 8.7231,
    travelVibe: 'تجاری، تحصیلی، مد و گردشگری',
    bestSeasons: 'بهار و پاییز',
    highlights: 'کلیسای جامع دوئومو، گالری ویتوریو امانوئله و پایتخت مد و طراحی اروپا',
  },
  YTO: {
    cityName: 'تورنتو',
    airportName: 'فرودگاه بین‌المللی پیرسون تورنتو (YYZ)',
    countryOrProvince: 'کانادا',
    isDomestic: false,
    lat: 43.6777,
    lon: -79.6248,
    travelVibe: 'خانوادگی، تحصیلی و مهاجرتی',
    bestSeasons: 'بهار، تابستان و اوایل پاییز',
    highlights: 'برج CN، آبشار نیاگارا و بزرگ‌ترین جامعه ایرانیان در کانادا',
  },
  YVR: {
    cityName: 'ونکوور',
    airportName: 'فرودگاه بین‌المللی ونکوور (YVR)',
    countryOrProvince: 'کانادا',
    isDomestic: false,
    lat: 49.1967,
    lon: -123.1815,
    travelVibe: 'خانوادگی، تحصیلی و طبیعت‌گردی',
    bestSeasons: 'بهار و تابستان',
    highlights: 'استنلی پارک، سواحل اقیانوس آرام و آب‌وهوای معتدل غرب کانادا',
  },
  DEL: {
    cityName: 'دهلی نو',
    airportName: 'فرودگاه بین‌المللی ایندیرا گاندی دهلی (DEL)',
    countryOrProvince: 'هند',
    isDomestic: false,
    lat: 28.5562,
    lon: 77.1,
    travelVibe: 'گردشگری، تجاری و فرهنگی',
    bestSeasons: 'پاییز و زمستان',
    highlights: 'قلعه سرخ، دروازه هند، دسترسی به تاج‌محل آگرا و بازارهای سنتی دهلی',
  },
  PEK: {
    cityName: 'پکن',
    airportName: 'فرودگاه بین‌المللی پکن (PEK)',
    countryOrProvince: 'چین',
    isDomestic: false,
    lat: 40.0799,
    lon: 116.6031,
    travelVibe: 'تجاری، نمایشگاهی و تاریخی',
    bestSeasons: 'بهار و پاییز',
    highlights: 'دیوار بزرگ چین، شهر ممنوعه و مرکز سیاسی و تجاری چین',
  },
  CAN: {
    cityName: 'گوانگژو',
    airportName: 'فرودگاه بین‌المللی بایون گوانگژو (CAN)',
    countryOrProvince: 'چین',
    isDomestic: false,
    lat: 23.3924,
    lon: 113.2988,
    travelVibe: 'تجاری و نمایشگاهی',
    bestSeasons: 'پاییز و بهار',
    highlights: 'نمایشگاه بین‌المللی کانتون و بزرگ‌ترین قطب بازرگانی و واردات در جنوب چین',
  },
};

function buildPairList(
  pairs: Array<[string, string, 1 | 2]>,
  bidirectional = false,
): CuratedRouteSeed[] {
  const result: CuratedRouteSeed[] = [];
  for (const [origin, destination, tier] of pairs) {
    result.push({ origin, destination, tier });
    if (bidirectional) {
      result.push({ origin: destination, destination: origin, tier });
    }
  }
  return result;
}

/**
 * Comprehensive catalog of Iran's most frequently searched & traveled
 * domestic and international flight routes for SEO landing pages (/flights/ORIGIN-DEST).
 */
export const POPULAR_FLIGHT_ROUTES: CuratedRouteSeed[] = (() => {
  const raw: CuratedRouteSeed[] = [
    // ── 1. Domestic: Tehran (THR) ↔ Major & Regional Cities (Bidirectional) ──
    ...buildPairList(
      [
        ['THR', 'MHD', 1],
        ['THR', 'KIH', 1],
        ['THR', 'SYZ', 1],
        ['THR', 'IFN', 1],
        ['THR', 'TBZ', 1],
        ['THR', 'AWZ', 1],
        ['THR', 'BND', 1],
        ['THR', 'GSM', 1],
        ['THR', 'AZD', 1],
        ['THR', 'KER', 1],
        ['THR', 'RAS', 1],
        ['THR', 'KSH', 2],
        ['THR', 'OMH', 2],
        ['THR', 'ZAH', 2],
        ['THR', 'BUZ', 2],
        ['THR', 'ABD', 2],
        ['THR', 'PGU', 2],
        ['THR', 'ZBR', 2],
        ['THR', 'ADU', 2],
        ['THR', 'SRY', 2],
        ['THR', 'GBT', 2],
        ['THR', 'XBJ', 2],
        ['THR', 'RZR', 2],
        ['THR', 'DEF', 2],
        ['THR', 'KHD', 2],
        ['THR', 'SDG', 2],
        ['THR', 'BJB', 2],
        ['THR', 'IIL', 2],
        ['THR', 'SYJ', 2],
        ['THR', 'LRR', 2],
      ],
      true,
    ),

    // ── 2. Domestic: Mashhad (MHD) Hub ↔ Major Cities (Bidirectional) ──
    ...buildPairList(
      [
        ['MHD', 'KIH', 1],
        ['MHD', 'SYZ', 1],
        ['MHD', 'IFN', 1],
        ['MHD', 'TBZ', 1],
        ['MHD', 'AWZ', 1],
        ['MHD', 'BND', 2],
        ['MHD', 'RAS', 2],
        ['MHD', 'GSM', 2],
        ['MHD', 'AZD', 2],
        ['MHD', 'KER', 2],
        ['MHD', 'SRY', 2],
        ['MHD', 'KSH', 2],
        ['MHD', 'ABD', 2],
        ['MHD', 'BUZ', 2],
        ['MHD', 'ZAH', 2],
      ],
      true,
    ),

    // ── 3. Domestic: Kish (KIH) Hub ↔ Major Cities (Bidirectional) ──
    ...buildPairList(
      [
        ['SYZ', 'KIH', 1],
        ['IFN', 'KIH', 1],
        ['TBZ', 'KIH', 2],
        ['AWZ', 'KIH', 2],
        ['BND', 'KIH', 2],
        ['RAS', 'KIH', 2],
        ['AZD', 'KIH', 2],
      ],
      true,
    ),

    // ── 4. Domestic: Inter-city Major Corridors (Bidirectional) ──
    ...buildPairList(
      [
        ['SYZ', 'IFN', 2],
        ['SYZ', 'TBZ', 2],
        ['SYZ', 'AWZ', 2],
        ['SYZ', 'BND', 2],
        ['SYZ', 'GSM', 2],
        ['IFN', 'TBZ', 2],
        ['IFN', 'AWZ', 2],
        ['IFN', 'BND', 2],
        ['IFN', 'GSM', 2],
        ['TBZ', 'AWZ', 2],
      ],
      true,
    ),

    // ── 5. International: Tehran Imam Khomeini (IKA) ↔ Top World Destinations ──
    ...buildPairList(
      [
        ['IKA', 'IST', 1],
        ['IKA', 'DXB', 1],
        ['IKA', 'NJF', 1],
        ['IKA', 'TBS', 1],
        ['IKA', 'EVN', 1],
        ['IKA', 'DOH', 1],
        ['IKA', 'MCT', 1],
        ['IKA', 'AYT', 1],
        ['IKA', 'SAW', 1],
        ['IKA', 'SHJ', 2],
        ['IKA', 'BGW', 2],
        ['IKA', 'MOW', 2],
        ['IKA', 'FRA', 2],
        ['IKA', 'YTO', 2],
      ],
      true,
    ),
    ...buildPairList(
      [
        ['IKA', 'ANK', 2],
        ['IKA', 'IZM', 2],
        ['IKA', 'GYD', 2],
        ['IKA', 'KWI', 2],
        ['IKA', 'AUH', 2],
        ['IKA', 'KUL', 2],
        ['IKA', 'BKK', 2],
        ['IKA', 'LON', 2],
        ['IKA', 'PAR', 2],
        ['IKA', 'AMS', 2],
        ['IKA', 'VIE', 2],
        ['IKA', 'ROM', 2],
        ['IKA', 'MIL', 2],
        ['IKA', 'YVR', 2],
        ['IKA', 'DEL', 2],
        ['IKA', 'PEK', 2],
        ['IKA', 'CAN', 2],
      ],
      false,
    ),

    // ── 6. International: Regional Iranian Hubs ↔ Popular International Destinations ──
    ...buildPairList(
      [
        ['MHD', 'NJF', 1],
        ['MHD', 'IST', 1],
        ['MHD', 'DXB', 1],
        ['SYZ', 'DXB', 1],
        ['TBZ', 'IST', 1],
        ['KIH', 'DXB', 2],
      ],
      true,
    ),
    ...buildPairList(
      [
        ['MHD', 'KWI', 2],
        ['MHD', 'DOH', 2],
        ['MHD', 'BGW', 2],
        ['SYZ', 'IST', 2],
        ['SYZ', 'DOH', 2],
        ['SYZ', 'MCT', 2],
        ['SYZ', 'SHJ', 2],
        ['SYZ', 'NJF', 2],
        ['IFN', 'IST', 2],
        ['IFN', 'DXB', 2],
        ['IFN', 'NJF', 2],
        ['BND', 'DXB', 2],
      ],
      false,
    ),
  ];

  // Deduplicate preserving first occurrence
  const seen = new Set<string>();
  return raw.filter((item) => {
    const key = `${item.origin}-${item.destination}`;
    if (seen.has(key) || item.origin === item.destination) return false;
    seen.add(key);
    return true;
  });
})();

const CURATED_ROUTE_MAP = new Map<string, CuratedRouteSeed>(
  POPULAR_FLIGHT_ROUTES.map((r) => [`${r.origin}-${r.destination}`, r]),
);

const ALL_AIRPORTS_BY_CODE = new Map<
  string,
  { name: string; airport?: string; province?: string; isDomestic: boolean }
>();

for (const a of DOMESTIC_AIRPORTS_DATA) {
  ALL_AIRPORTS_BY_CODE.set(a.code.toUpperCase(), {
    name: a.name,
    airport: a.airport,
    province: a.province,
    isDomestic: true,
  });
}
for (const a of INTERNATIONAL_AIRPORTS_DATA) {
  const code = a.code.toUpperCase();
  if (!ALL_AIRPORTS_BY_CODE.has(code)) {
    ALL_AIRPORTS_BY_CODE.set(code, {
      name: a.name.split('،')[0].trim(),
      airport: a.airport,
      province: a.province,
      isDomestic: false,
    });
  }
}

export function getAirportSeoMeta(code: string): AirportSeoMeta | null {
  const upper = code.toUpperCase();
  const extra = AIRPORT_EXTRA[upper];
  if (extra) {
    return {
      code: upper,
      cityName: extra.cityName,
      countryOrProvince: extra.countryOrProvince ?? '',
      airportName: extra.airportName ?? `فرودگاه ${extra.cityName}`,
      isDomestic: extra.isDomestic,
      lat: extra.lat,
      lon: extra.lon,
      travelVibe: extra.travelVibe,
      bestSeasons: extra.bestSeasons,
      highlights: extra.highlights,
    };
  }

  const fallback = ALL_AIRPORTS_BY_CODE.get(upper);
  if (!fallback) return null;

  return {
    code: upper,
    cityName: fallback.name,
    countryOrProvince: fallback.province ?? '',
    airportName: fallback.airport ?? `فرودگاه ${fallback.name}`,
    isDomestic: fallback.isDomestic,
    lat: 35.6892,
    lon: 51.3134,
    travelVibe: 'کاری و گردشگری',
    bestSeasons: 'بهار و پاییز',
    highlights: `جاذبه‌های شهری و گردشگری ${fallback.name}`,
  };
}

function haversineKm(lat1: number, lon1: number, lat2: number, lon2: number): number {
  const R = 6371;
  const toRad = (deg: number) => (deg * Math.PI) / 180;
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return Math.max(150, Math.round(R * c));
}

function estimateFlightMinutes(distanceKm: number): number {
  // Average cruise speed ~760 km/h + ~25 min takeoff/landing/taxi overhead, rounded to nearest 5 min
  const raw = Math.round((distanceKm / 760) * 60 + 25);
  return Math.max(45, Math.round(raw / 5) * 5);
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

function getRouteAirlines(origin: AirportSeoMeta, destination: AirportSeoMeta, isInternational: boolean): string[] {
  if (!isInternational) {
    return ['ماهان', 'ایران‌ایر', 'آسمان', 'کیش‌ایر', 'قشم‌ایر', 'زاگرس', 'آتا', 'کاسپین', 'سپهران', 'تابان'];
  }

  const codes = new Set([origin.code, destination.code]);
  if (codes.has('IST') || codes.has('SAW') || codes.has('AYT') || codes.has('ANK') || codes.has('IZM')) {
    return ['ترکیش ایرلاینز', 'پگاسوس', 'ماهان', 'ایران‌ایر', 'قشم‌ایر', 'آتا', 'معراج', 'ایران‌ایرتور'];
  }
  if (codes.has('DXB') || codes.has('SHJ') || codes.has('AUH')) {
    return ['فلای‌دبی', 'امارات', 'ایرعربیا', 'ماهان', 'ایران‌ایر', 'قشم‌ایر'];
  }
  if (codes.has('DOH')) {
    return ['قطر ایرویز', 'ایران‌ایر', 'ماهان'];
  }
  if (codes.has('MCT')) {
    return ['عمان‌ایر', 'سلام‌ایر', 'قشم‌ایر', 'کارون'];
  }
  if (codes.has('NJF') || codes.has('BGW')) {
    return ['العراقیه', 'ماهان', 'ایران‌ایر', 'زاگرس', 'آتا', 'معراج', 'تابان'];
  }
  if (codes.has('TBS') || codes.has('EVN') || codes.has('GYD')) {
    return ['ایران‌ایرتور', 'قشم‌ایر', 'وارش', 'سپهران', 'فلای ارمنستان', 'آتا'];
  }
  if (codes.has('MOW')) {
    return ['آئروفلوت', 'ماهان', 'ایران‌ایر', 'نوردویند'];
  }
  return ['ترکیش ایرلاینز', 'قطر ایرویز', 'امارات', 'فلای‌دبی', 'ماهان', 'ایران‌ایر'];
}

function buildRouteFaqs(
  origin: AirportSeoMeta,
  destination: AirportSeoMeta,
  isInternational: boolean,
  durationLabel: string,
  distanceKm: number,
  airlines: string[],
): FAQ[] {
  const o = origin.cityName;
  const d = destination.cityName;
  const topAirlines = airlines.slice(0, 5).join('، ');
  const distanceFa = toPersianDigits(distanceKm.toLocaleString('en-US'));
  const baggageInfo = isInternational
    ? 'در پروازهای خارجی معمولاً بین ۲۰ تا ۳۰ کیلوگرم بار تحویلی در کلاس اکونومی (بسته به ایرلاین و کلاس نرخی) و ۵ تا ۷ کیلوگرم بار کابین مجاز است.'
    : 'در پروازهای داخلی معمولاً ۲۰ کیلوگرم بار تحویلی (در کلاس اکونومی) و ۵ کیلوگرم بار دستی داخل کابین مجاز است؛ البته برخی ایرلاین‌ها و کلاس‌های بیزینس تا ۳۰ کیلوگرم بار مجاز دارند.';
  const excessBaggageInfo = isInternational
    ? 'جریمه اضافه بار در پروازهای خارجی بسته به ایرلاین و کلاس پروازی متفاوت است و معمولاً به‌صورت درصدی از نرخ بلیط یا مبلغ ثابت به ازای هر کیلوگرم (یا هر چمدان اضافه) در فرودگاه محاسبه می‌شود.'
    : 'جریمه اضافه بار در پروازهای داخلی به‌طور معمول معادل ۱ درصد از قیمت بلیط در همان مسیر به ازای هر کیلوگرم بار اضافه است و در کانتر پذیرش فرودگاه دریافت می‌شود.';

  return [
    {
      question: `قیمت بلیط هواپیمای ${o} ${d} چقدر است؟`,
      answer: `قیمت بلیط هواپیما ${o} به ${d} ثابت نیست و بر اساس تاریخ سفر، روز هفته، نوع بلیط (سیستمی یا چارتری)، کلاس پروازی و ایرلاین (مانند ${topAirlines}) تغییر می‌کند. در بالای همین صفحه می‌توانید لیست لحظه‌ای قیمت‌ها و ارزان‌ترین پرواز موجود را مشاهده و مقایسه کنید.`,
    },
    {
      question: `میزان بار مجاز در پرواز ${o} به ${d} چقدر است؟`,
      answer: `${baggageInfo} پیش از نهایی کردن خرید، میزان دقیق بار مجاز هر پرواز روی جزئیات بلیط درج می‌شود.`,
    },
    {
      question: `جریمه اضافه بار در پرواز ${o} ${d} چقدر است؟`,
      answer: excessBaggageInfo,
    },
    {
      question: `جریمه کنسلی (استرداد) بلیط هواپیمای ${o} ${d} چقدر است؟`,
      answer: `میزان جریمه کنسلی بلیط ${o} به ${d} به نوع بلیط (سیستمی یا چارتری)، قوانین ایرلاین، کلاس نرخی و زمان باقی‌مانده تا پرواز بستگی دارد. در بلیط‌های سیستمی هرچه زودتر اقدام به استرداد کنید درصد جریمه کمتر است، اما برخی بلیط‌های چارتری غیرقابل استرداد هستند یا جریمه بالاتری دارند.`,
    },
    {
      question: `برای خرید بلیط هواپیما ${o} ${d} ارزان چه باید کرد؟`,
      answer: `برای خرید ارزان‌ترین بلیط ${o} به ${d}، از نوار تقویم قیمتی در بالای صفحه استفاده کنید تا نرخ روزهای قبل و بعد را ببینید، فیلتر مرتب‌سازی را روی «ارزان‌ترین» بگذارید و در صورت امکان سفر خود را به روزهای میانی هفته یا ساعات کم‌تردد موکول کنید.`,
    },
    {
      question: `چه طور می‌توانم بلیط چارتر ${o} ${d} را بخرم؟`,
      answer: `در نتایج جستجوی همین صفحه، تمامی پروازهای سیستمی و چارتری مسیر ${o} به ${d} (از ${origin.airportName} به ${destination.airportName} با فاصله هوایی حدود ${distanceFa} کیلومتر و مدت پرواز حدود ${durationLabel}) به‌صورت یکجا نمایش داده می‌شوند و می‌توانید بلیط چارتر مناسب را انتخاب و رزرو کنید.`,
    },
    {
      question: `لیست قیمت بلیط هواپیما ${o} ${d} را چه طور پیدا کنیم؟`,
      answer: `در بالای همین صفحه، لیست کامل و به‌روز پروازهای ${o} به ${d} به همراه ساعت حرکت، نام ایرلاین و قیمت هر پرواز قابل مشاهده است. همچنین با انتخاب هر تاریخ در تقویم قیمتی، کمترین قیمت آن روز به‌صورت خودکار نمایش داده می‌شود.`,
    },
  ];
}

export interface ParsedRouteResult {
  status: 'ok' | 'redirect' | 'invalid';
  canonicalSlug?: string;
  origin?: string;
  destination?: string;
}

const DOMESTIC_CODES_SET = new Set(
  DOMESTIC_AIRPORTS_DATA.map((a) => a.code.toUpperCase()),
);

/**
 * Parse a `/flights/[route]` slug such as `THR-KIH` or `IKA-IST`.
 * - Normalizes lowercase slugs to uppercase via permanent redirect.
 * - Maps `THR` to `IKA` automatically when paired with an international destination (e.g. `THR-IST` -> `IKA-IST`)
 *   so users typing `flights/THR-IST` seamlessly land on the canonical international route.
 */
export function parseFlightRouteSlug(rawSlug: string): ParsedRouteResult {
  const cleaned = decodeURIComponent(rawSlug || '').trim();
  const match = /^([a-zA-Z]{3,5})-([a-zA-Z]{3,5})$/.exec(cleaned);
  if (!match) {
    return { status: 'invalid' };
  }

  let origin = match[1].toUpperCase();
  let destination = match[2].toUpperCase();

  if (origin === destination) {
    return { status: 'invalid' };
  }

  const originMeta = getAirportSeoMeta(origin);
  const destMeta = getAirportSeoMeta(destination);
  if (!originMeta || !destMeta) {
    return { status: 'invalid' };
  }

  const originIsDomestic = DOMESTIC_CODES_SET.has(origin);
  const destIsDomestic = DOMESTIC_CODES_SET.has(destination);
  const isInternational = !originIsDomestic || !destIsDomestic;

  // Normalize THR <-> IKA for international vs domestic Tehran flights
  if (isInternational) {
    if (origin === 'THR') origin = 'IKA';
    if (destination === 'THR') destination = 'IKA';
  } else {
    if (origin === 'IKA') origin = 'THR';
    if (destination === 'IKA') destination = 'THR';
  }

  if (origin === destination) {
    return { status: 'invalid' };
  }

  const canonicalSlug = `${origin}-${destination}`;
  if (cleaned !== canonicalSlug) {
    return {
      status: 'redirect',
      canonicalSlug,
      origin,
      destination,
    };
  }

  return {
    status: 'ok',
    canonicalSlug,
    origin,
    destination,
  };
}

export function getFlightRouteInfo(
  originCode: string,
  destinationCode: string,
): FlightRouteInfo | null {
  const origin = getAirportSeoMeta(originCode);
  const destination = getAirportSeoMeta(destinationCode);
  if (!origin || !destination || origin.code === destination.code) {
    return null;
  }

  const slug = `${origin.code}-${destination.code}`;
  const reverseSlug = `${destination.code}-${origin.code}`;
  const curated = CURATED_ROUTE_MAP.get(slug);
  const isInternational =
    !DOMESTIC_CODES_SET.has(origin.code) || !DOMESTIC_CODES_SET.has(destination.code);

  const distanceKm = haversineKm(origin.lat, origin.lon, destination.lat, destination.lon);
  const durationMinutes = estimateFlightMinutes(distanceKm);
  const durationLabel = formatDurationFa(durationMinutes);
  const airlines = getRouteAirlines(origin, destination, isInternational);
  const faqs = buildRouteFaqs(
    origin,
    destination,
    isInternational,
    durationLabel,
    distanceKm,
    airlines,
  );

  return {
    slug,
    originCode: origin.code,
    destinationCode: destination.code,
    origin,
    destination,
    isInternational,
    tier: curated?.tier ?? 2,
    distanceKm,
    durationMinutes,
    durationLabel,
    airlines,
    faqs,
    reverseSlug,
    hasReverseCurated: CURATED_ROUTE_MAP.has(reverseSlug),
  };
}

export function getRelatedRoutesFromOrigin(
  originCode: string,
  excludeDestCode: string,
  limit = 10,
): Array<{ slug: string; label: string; originCode: string; destCode: string }> {
  const upperOrigin = originCode.toUpperCase();
  const upperExclude = excludeDestCode.toUpperCase();
  return POPULAR_FLIGHT_ROUTES.filter(
    (r) => r.origin === upperOrigin && r.destination !== upperExclude,
  )
    .slice(0, limit)
    .map((r) => {
      const o = getAirportSeoMeta(r.origin);
      const d = getAirportSeoMeta(r.destination);
      return {
        slug: `${r.origin}-${r.destination}`,
        label: `بلیط هواپیما ${o?.cityName ?? r.origin} به ${d?.cityName ?? r.destination}`,
        originCode: r.origin,
        destCode: r.destination,
      };
    });
}

export function getRelatedRoutesToDestination(
  destCode: string,
  excludeOriginCode: string,
  limit = 10,
): Array<{ slug: string; label: string; originCode: string; destCode: string }> {
  const upperDest = destCode.toUpperCase();
  const upperExclude = excludeOriginCode.toUpperCase();
  return POPULAR_FLIGHT_ROUTES.filter(
    (r) => r.destination === upperDest && r.origin !== upperExclude,
  )
    .slice(0, limit)
    .map((r) => {
      const o = getAirportSeoMeta(r.origin);
      const d = getAirportSeoMeta(r.destination);
      return {
        slug: `${r.origin}-${r.destination}`,
        label: `بلیط هواپیما ${o?.cityName ?? r.origin} به ${d?.cityName ?? r.destination}`,
        originCode: r.origin,
        destCode: r.destination,
      };
    });
}

export function getAllStaticFlightRouteSlugs(): string[] {
  return POPULAR_FLIGHT_ROUTES.map((r) => `${r.origin}-${r.destination}`);
}

export function getFeaturedRoutesByCategory() {
  const domestic: Array<{ slug: string; label: string; origin: string; destination: string }> = [];
  const international: Array<{ slug: string; label: string; origin: string; destination: string }> = [];

  for (const r of POPULAR_FLIGHT_ROUTES) {
    const o = getAirportSeoMeta(r.origin);
    const d = getAirportSeoMeta(r.destination);
    if (!o || !d) continue;
    const item = {
      slug: `${r.origin}-${r.destination}`,
      label: `بلیط هواپیما ${o.cityName} به ${d.cityName}`,
      origin: o.cityName,
      destination: d.cityName,
    };
    const isIntl = !DOMESTIC_CODES_SET.has(r.origin) || !DOMESTIC_CODES_SET.has(r.destination);
    if (isIntl) {
      international.push(item);
    } else {
      domestic.push(item);
    }
  }

  return { domestic, international };
}

/**
 * Build a rich, varied internal-link pill cloud for the bottom of route pages
 * (similar to high-ranking travel portals) to maximize crawlability & internal PageRank flow.
 */
export function getSeoPillCloudLinks(
  currentSlug: string,
  isInternational: boolean,
): Array<{ href: string; label: string }> {
  const domesticPills: Array<{ href: string; label: string }> = [
    { href: '/flights', label: 'بلیط هواپیما' },
    { href: '/', label: 'بلیط هواپیما ارزان' },
    { href: '/flights/THR-MHD', label: 'بلیط هواپیما تهران مشهد' },
    { href: '/flights/MHD-THR', label: 'بلیط هواپیما مشهد تهران' },
    { href: '/flights/IFN-MHD', label: 'بلیط هواپیما اصفهان مشهد' },
    { href: '/flights/THR-SYZ', label: 'بلیط هواپیما تهران شیراز' },
    { href: '/flights/AWZ-MHD', label: 'بلیط هواپیما اهواز مشهد' },
    { href: '/flights/SYZ-THR', label: 'بلیط هواپیما شیراز تهران' },
    { href: '/flights/THR-TBZ', label: 'بلیط هواپیما تهران تبریز' },
    { href: '/flights/TBZ-THR', label: 'بلیط هواپیما تبریز تهران' },
    { href: '/flights/TBZ-MHD', label: 'بلیط هواپیما تبریز مشهد' },
    { href: '/flights/AWZ-THR', label: 'بلیط هواپیما اهواز تهران' },
    { href: '/flights/THR-AWZ', label: 'بلیط هواپیما تهران اهواز' },
    { href: '/flights/KSH-MHD', label: 'بلیط هواپیما کرمانشاه مشهد' },
    { href: '/flights/THR-KER', label: 'پرواز تهران کرمان' },
    { href: '/flights/OMH-THR', label: 'بلیط هواپیما ارومیه تهران' },
    { href: '/flights/ZAH-THR', label: 'بلیط هواپیما زاهدان تهران' },
    { href: '/flights/RAS-MHD', label: 'بلیط هواپیما رشت به مشهد' },
    { href: '/flights/AZD-THR', label: 'بلیط هواپیما یزد تهران' },
    { href: '/flights/KIH-THR', label: 'پرواز کیش به تهران' },
    { href: '/flights/ZBR-THR', label: 'بلیط هواپیما چابهار به تهران' },
    { href: '/flights/IIL-THR', label: 'بلیط هواپیما ایلام تهران' },
    { href: '/flights/MHD-KSH', label: 'بلیط هواپیما مشهد کرمانشاه' },
    { href: '/flights/SYZ-KIH', label: 'بلیط شیراز کیش' },
    { href: '/flights/KIH-IFN', label: 'بلیط کیش اصفهان' },
    { href: '/flights/THR-KIH', label: 'بلیط هواپیما تهران کیش' },
    { href: '/flights/THR-GSM', label: 'بلیط هواپیما تهران قشم' },
    { href: '/flights/THR-BND', label: 'بلیط هواپیما تهران بندرعباس' },
  ];

  const internationalPills: Array<{ href: string; label: string }> = [
    { href: '/flights', label: 'بلیط هواپیما خارجی' },
    { href: '/', label: 'بلیط هواپیما ارزان' },
    { href: '/flights/IKA-IST', label: 'بلیط هواپیما تهران استانبول' },
    { href: '/flights/IST-IKA', label: 'بلیط هواپیما استانبول تهران' },
    { href: '/flights/IKA-DXB', label: 'بلیط هواپیما تهران دبی' },
    { href: '/flights/DXB-IKA', label: 'بلیط هواپیما دبی تهران' },
    { href: '/flights/IKA-NJF', label: 'بلیط هواپیما تهران نجف' },
    { href: '/flights/NJF-IKA', label: 'پرواز نجف به تهران' },
    { href: '/flights/IKA-TBS', label: 'بلیط هواپیما تهران تفلیس' },
    { href: '/flights/IKA-EVN', label: 'بلیط هواپیما تهران ایروان' },
    { href: '/flights/IKA-DOH', label: 'بلیط هواپیما تهران دوحه' },
    { href: '/flights/IKA-MCT', label: 'بلیط هواپیما تهران مسقط' },
    { href: '/flights/IKA-AYT', label: 'بلیط هواپیما تهران آنتالیا' },
    { href: '/flights/IKA-SAW', label: 'پرواز تهران استانبول صبیحا' },
    { href: '/flights/IKA-BGW', label: 'بلیط هواپیما تهران بغداد' },
    { href: '/flights/IKA-SHJ', label: 'بلیط هواپیما تهران شارجه' },
    { href: '/flights/MHD-NJF', label: 'بلیط هواپیما مشهد نجف' },
    { href: '/flights/MHD-IST', label: 'بلیط هواپیما مشهد استانبول' },
    { href: '/flights/MHD-DXB', label: 'بلیط هواپیما مشهد دبی' },
    { href: '/flights/SYZ-DXB', label: 'بلیط هواپیما شیراز دبی' },
    { href: '/flights/TBZ-IST', label: 'بلیط هواپیما تبریز استانبول' },
    { href: '/flights/IKA-MOW', label: 'بلیط هواپیما تهران مسکو' },
    { href: '/flights/IKA-FRA', label: 'بلیط هواپیما تهران فرانکفورت' },
    { href: '/flights/IKA-YTO', label: 'بلیط هواپیما تهران تورنتو' },
    { href: '/flights/THR-KIH', label: 'بلیط هواپیما تهران کیش' },
    { href: '/flights/THR-MHD', label: 'بلیط هواپیما تهران مشهد' },
  ];

  const pool = isInternational ? internationalPills : domesticPills;
  const currentHref = `/flights/${currentSlug}`;
  return pool.filter((item) => item.href !== currentHref);
}

/**
 * Resolve a clean SEO route URL (`/flights/THR-KIH` or `/flights/IKA-IST`) for any origin/destination pair.
 */
export function buildFlightRoutePath(origin: string, destination: string): string {
  const parsed = parseFlightRouteSlug(`${origin}-${destination}`);
  if (parsed.canonicalSlug) {
    return `/flights/${parsed.canonicalSlug}`;
  }
  return `/flights?origin=${encodeURIComponent(origin)}&destination=${encodeURIComponent(destination)}`;
}
