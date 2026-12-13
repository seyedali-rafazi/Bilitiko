import type { City, FAQ, Destination, PopularFlight } from './types';

export const BANNER_IMAGES = {
  flight: '/banners/flight-domestic.webp',
  flightDomestic: '/banners/flight-domestic.webp',
  flightInternational: '/banners/flight-international.webp',
  bus: '/banners/bus-oneway.webp',
  busOneway: '/banners/bus-oneway.webp',
  busRoundtrip: '/banners/bus-roundtrip.webp',
  train: '/banners/train-oneway.webp',
  trainOneway: '/banners/train-oneway.webp',
  trainRoundtrip: '/banners/train-roundtrip.webp',
  hotel: '/banners/hotel-city.webp',
  hotelCity: '/banners/hotel-city.webp',
  hotelVilla: '/banners/hotel-villa.webp',
  support: '/banners/support-contact.webp',
  guide: '/banners/guide-travel.webp',
  terms: '/banners/terms-policy.webp',
} as const;

export const DOMESTIC_AIRPORTS: City[] = [
  { code: 'THR', name: 'تهران', airport: 'فرودگاه بین‌المللی مهرآباد' },
  { code: 'KIH', name: 'جزیره کیش', airport: 'فرودگاه بین‌المللی کیش' },
  { code: 'MHD', name: 'مشهد', airport: 'فرودگاه بین‌المللی مشهد (فرودگاه شهید هاشمی‌نژاد)' },
  { code: 'SYZ', name: 'شیراز', airport: 'فرودگاه بین‌المللی شیراز (فرودگاه شهید دستغیب)' },
  { code: 'IFN', name: 'اصفهان', airport: 'فرودگاه بین‌المللی شهید بهشتی اصفهان' },
  { code: 'TBZ', name: 'تبریز', airport: 'فرودگاه بین‌المللی شهید مدنی تبریز' },
  { code: 'AWZ', name: 'اهواز', airport: 'فرودگاه بین‌المللی اهواز' },
  { code: 'BND', name: 'بندرعباس', airport: 'فرودگاه بین‌المللی بندرعباس' },
  { code: 'RAS', name: 'رشت', airport: 'فرودگاه بین‌المللی سردار جنگل رشت' },
  { code: 'AZD', name: 'یزد', airport: 'فرودگاه بین‌المللی شهید صدوقی یزد' },
  { code: 'GSM', name: 'قشم', airport: 'فرودگاه بین‌المللی قشم' },
];

export const INTERNATIONAL_AIRPORTS: City[] = [
  { code: 'IKA', name: 'تهران، ایران', airport: 'فرودگاه بین المللی امام خمینی - IKA' },
  { code: 'IST', name: 'استانبول، ترکیه', airport: 'همه فرودگاه ها' },
  { code: 'NJF', name: 'نجف، عراق', airport: 'فرودگاه NJF - Al-Najaf Intl' },
  { code: 'DXB', name: 'دبی، امارات متحده عربی', airport: 'همه فرودگاه ها' },
  { code: 'TBS', name: 'تفلیس، گرجستان', airport: 'فرودگاه بین المللی تفلیس - TBS' },
  { code: 'KUL', name: 'کوالالامپور، مالزی', airport: 'همه فرودگاه ها' },
  { code: 'BKK', name: 'بانکوک، تایلند', airport: 'همه فرودگاه ها' },
  { code: 'PAR', name: 'پاریس، پلینزی فرانسه', airport: 'همه فرودگاه ها' },
  { code: 'FRA', name: 'فرانکفورت، آلمان', airport: 'همه فرودگاه ها' },
  { code: 'AMS', name: 'آمستردام، هلند', airport: 'همه فرودگاه ها' },
  { code: 'MOW', name: 'مسکو، روسیه', airport: 'همه فرودگاه ها' },
  { code: 'YVR', name: 'ونکوور، کانادا', airport: 'همه فرودگاه ها' },
  { code: 'YTO', name: 'تورنتو، کانادا', airport: 'همه فرودگاه ها' },
  { code: 'LAX', name: 'لس آنجلس، ایالات متحده آمریکا', airport: 'همه فرودگاه ها' },
];

export const CITIES: City[] = [
  ...DOMESTIC_AIRPORTS,
  ...INTERNATIONAL_AIRPORTS,
];

/** Domestic cities available for bus and train live crawling. */
export const TRANSPORT_CITIES = [
  'تهران',
  'مشهد',
  'اصفهان',
  'شیراز',
  'تبریز',
  'اهواز',
  'رشت',
  'یزد',
  'قم',
  'بندرعباس',
  'کرمان',
  'همدان',
] as const;

export const BUS_CITIES: City[] = [
  { code: 'تهران', name: 'تهران', airport: 'پایانه‌های آزادی، بیهقی، جنوب و شرق' },
  { code: 'مشهد', name: 'مشهد', airport: 'پایانه مسافربری امام رضا (ع)' },
  { code: 'اصفهان', name: 'اصفهان', airport: 'پایانه‌های کاوه و صفه' },
  { code: 'شیراز', name: 'شیراز', airport: 'پایانه مسافربری کاراندیش' },
  { code: 'تبریز', name: 'تبریز', airport: 'پایانه مرکزی تبریز' },
  { code: 'رشت', name: 'رشت', airport: 'پایانه مسافربری گیل' },
  { code: 'اهواز', name: 'اهواز', airport: 'پایانه مسافربری سیاحت و تپه' },
  { code: 'یزد', name: 'یزد', airport: 'پایانه مسافربری الغدیر یزد' },
  { code: 'قم', name: 'قم', airport: 'پایانه مسافربری قم' },
  { code: 'بندرعباس', name: 'بندرعباس', airport: 'پایانه خلیج فارس بندرعباس' },
  { code: 'کرمان', name: 'کرمان', airport: 'پایانه مسافربری آدینه کرمان' },
  { code: 'همدان', name: 'همدان', airport: 'پایانه مسافربری همدان' },
];

export const TRAIN_CITIES: City[] = [
  { code: 'تهران', name: 'تهران', airport: 'ایستگاه راه‌آهن مرکزی تهران' },
  { code: 'مشهد', name: 'مشهد', airport: 'ایستگاه راه‌آهن مشهد' },
  { code: 'اصفهان', name: 'اصفهان', airport: 'ایستگاه راه‌آهن اصفهان' },
  { code: 'شیراز', name: 'شیراز', airport: 'ایستگاه راه‌آهن شیراز' },
  { code: 'تبریز', name: 'تبریز', airport: 'ایستگاه راه‌آهن تبریز' },
  { code: 'یزد', name: 'یزد', airport: 'ایستگاه راه‌آهن یزد' },
  { code: 'قم', name: 'قم', airport: 'ایستگاه راه‌آهن قم' },
  { code: 'بندرعباس', name: 'بندرعباس', airport: 'ایستگاه راه‌آهن بندرعباس' },
  { code: 'کرمان', name: 'کرمان', airport: 'ایستگاه راه‌آهن کرمان' },
  { code: 'اهواز', name: 'اهواز', airport: 'ایستگاه راه‌آهن اهواز' },
];

export const HOTEL_CITIES: City[] = [
  { code: 'mashhad', name: 'مشهد', airport: 'هتل‌های نزدیک حرم و اقامتگاه‌های مشهد' },
  { code: 'kish', name: 'کیش', airport: 'هتل‌های ساحلی و ۵ ستاره جزیره کیش' },
  { code: 'tehran', name: 'تهران', airport: 'هتل‌های لوکس و اقتصادی پایتخت' },
  { code: 'shiraz', name: 'شیراز', airport: 'هتل‌ها و اقامتگاه‌های سنتی شیراز' },
  { code: 'isfahan', name: 'اصفهان', airport: 'هتل‌های تاریخی و مدرن نصف جهان' },
  { code: 'rasht', name: 'رشت', airport: 'هتل‌ها، ویلاها و بوم‌گردی‌های گیلان' },
  { code: 'tabriz', name: 'تبریز', airport: 'هتل‌های مرکز شهر و لوکس تبریز' },
  { code: 'qeshm', name: 'قشم', airport: 'هتل‌ها و بوم‌گردی‌های جزیره قشم' },
  { code: 'yazd', name: 'یزد', airport: 'هتل‌های سنتی و تاریخی یزد' },
  { code: 'ramsar', name: 'رامسر', airport: 'هتل‌های ساحلی، ویلا و کلبه جنگلی رامسر' },
  { code: 'chalus', name: 'چالوس', airport: 'ویلا و هتل‌های ساحلی و جنگلی چالوس' },
  { code: 'sari', name: 'ساری', airport: 'هتل‌ها و اقامتگاه‌های مازندران' },
  { code: 'bandar_abbas', name: 'بندرعباس', airport: 'هتل‌های ساحلی و تجاری بندرعباس' },
  { code: 'kerman', name: 'کرمان', airport: 'هتل‌ها و اقامتگاه‌های کرمان' },
];

export const BUS_FAQS: FAQ[] = [
  {
    question: 'چگونه بلیط اتوبوس VIP و تخت‌شو رزرو کنیم؟',
    answer: 'پس از انتخاب مبدا، مقصد و تاریخ حرکت در صفحه بلیط اتوبوس بیلیتیکو، می‌توانید نوع اتوبوس (VIP ۲۵ نفره، مانیتوردار یا معمولی) و تعاونی‌های مختلف را به‌صورت زنده مقایسه کرده و صندلی دلخواه خود را رزرو کنید.',
  },
  {
    question: 'آیا امکان انتخاب صندلی هنگام خرید آنلاین بلیط اتوبوس وجود دارد؟',
    answer: 'بله، هنگام تکمیل خرید در سایت ارائه‌دهنده، نقشه صندلی‌های خالی اتوبوس نمایش داده می‌شود و می‌توانید صندلی ردیف جلو، تک‌نفره یا کنار پنجره را انتخاب نمایید.',
  },
  {
    question: 'شرایط کنسلی و استرداد بلیط اتوبوس چگونه است؟',
    answer: 'تا یک ساعت قبل از حرکت اتوبوس معمولاً امکان استرداد بلیط با کسر ۱۰ درصد جریمه وجود دارد و پس از حرکت یا کمتر از یک ساعت مانده به حرکت، جریمه کنسلی ۵۰ درصد خواهد بود.',
  },
  {
    question: 'چه شرکت‌های اتوبوسرانی در بیلیتیکو مقایسه می‌شوند؟',
    answer: 'تمامی تعاونی‌های معتبر کشور از جمله رویال سفر ایرانیان، همسفر، سیروسفر، ایران‌پیما، گیتی‌پیما، میهن‌نور، عدل و جوان‌سیر ایثار به‌صورت لحظه‌ای در نتایج جستجو نمایش داده می‌شوند.',
  },
  {
    question: 'میزان بار مجاز در سفرهای اتوبوسی چقدر است؟',
    answer: 'میزان بار مجاز رایگان برای هر مسافر در سفرهای بین‌شهری اتوبوس معمولاً ۲۰ کیلوگرم است و در صورت حمل بار اضافه، هزینه آن در پایانه بر اساس تعرفه تعاونی محاسبه می‌شود.',
  },
];

export const TRAIN_FAQS: FAQ[] = [
  {
    question: 'تفاوت قطارهای ۵ ستاره فدک، رجا و نورالرضا چیست؟',
    answer: 'قطارهای ۵ ستاره مانند فدک، زندگی (رجا) و نورالرضا دارای کوپه‌های ۴ تخته لوکس، پذیرایی کامل، سیستم صوتی و تصویری اختصاصی، تهویه مطبوع هوشمند و امکانات هتلی هستند؛ در حالی که قطارهای ۳ و ۴ ستاره اقتصادی‌ترند.',
  },
  {
    question: 'کوپه دربست و کوپه ویژه بانوان در بلیط قطار به چه صورت است؟',
    answer: 'در هنگام رزرو بلیط قطار می‌توانید گزینه کوپه ویژه بانوان یا کوپه دربست (برای خانواده‌ها و گروه‌ها) را انتخاب کنید تا کل ظرفیت کوپه در اختیار شما قرار گیرد.',
  },
  {
    question: 'چه زمانی پیش‌فروش بلیط قطار آغاز می‌شود؟',
    answer: 'پیش‌فروش بلیط قطارهای مسافربری معمولاً به‌صورت ماهانه و در اواسط هر ماه برای ماه آینده توسط راه‌آهن جمهوری اسلامی ایران اعلام و آغاز می‌شود.',
  },
  {
    question: 'شرایط استرداد و جریمه کنسلی بلیط قطار چقدر است؟',
    answer: 'تا ساعت ۱۲ ظهر روز قبل از حرکت ۱۰ درصد، از ساعت ۱۲ روز قبل تا ۳ ساعت مانده به حرکت ۳۰ درصد، و از ۳ ساعت قبل تا لحظه حرکت ۵۰ درصد از مبلغ بلیط به عنوان جریمه کسر می‌شود.',
  },
  {
    question: 'آیا به همراه داشتن کارت ملی در ایستگاه راه‌آهن الزامی است؟',
    answer: 'بله، برای سوار شدن به قطار و تطبیق مشخصات مسافر با بلیط، ارائه کارت ملی هوشمند یا شناسنامه معتبر در ایستگاه مبدا الزامی است.',
  },
];

export const HOTEL_FAQS: FAQ[] = [
  {
    question: 'چگونه بهترین قیمت رزرو هتل و اقامتگاه را در بیلیتیکو پیدا کنیم؟',
    answer: 'در صفحه هتل بیلیتیکو، قیمت‌های لحظه‌ای هتل‌ها، هتل‌آپارتمان‌ها، ویلاها و اقامتگاه‌های بوم‌گردی شهرهای مختلف ایران به‌صورت زنده کرال شده و با امکان فیلتر قیمت، امتیاز مهمانان و نوع اقامتگاه نمایش داده می‌شود.',
  },
  {
    question: 'ساعت تحویل (Check-in) و تخلیه (Check-out) اتاق در هتل‌ها چه ساعتی است؟',
    answer: 'در اکثر هتل‌های ایران ساعت تحویل اتاق ۱۴:۰۰ و ساعت تخلیه اتاق ۱۲:۰۰ ظهر است؛ برخی ویلاها و اقامتگاه‌ها ممکن است قوانین نیم‌شارژ یا ساعت تحویل متفاوتی داشته باشند که در صفحه رزرو درج شده است.',
  },
  {
    question: 'آیا برای رزرو هتل در مشهد، کیش و شمال امکان مشاهده نظرات مسافران وجود دارد؟',
    answer: 'بله، امتیاز واقعی مهمانان قبلی و تعداد نظرات ثبت‌شده برای هر هتل و اقامتگاه در کارت نتایج نمایش داده می‌شود تا با اطمینان کامل انتخاب کنید.',
  },
  {
    question: 'مدارک لازم هنگام پذیرش در هتل چیست؟',
    answer: 'ارائه کارت ملی هوشمند برای تمامی مهمانان و همچنین شناسنامه یا صیغه‌نامه معتبر با مهر برجسته برای زوجین هنگام پذیرش در هتل‌ها و اقامتگاه‌های رسمی الزامی است.',
  },
  {
    question: 'شرایط کنسلی رزرو هتل چگونه محاسبه می‌شود؟',
    answer: 'قوانین کنسلی هر هتل یا ویلا بسته به تاریخ سفر (ایام عادی یا پیک تعطیلات) و سیاست اقامتگاه متفاوت است و پیش از پرداخت نهایی به‌صورت شفاف نمایش داده می‌شود.',
  },
];

export const SEARCH_HISTORY = [
  'تهران به استانبول',
  'تهران به دبی',
  'تهران به شیراز',
  'شیراز به تهران',
  'شیراز به اصفهان',
  'تهران به استانبول',
];

export const POPULAR_FLIGHTS: PopularFlight[] = [
  { from: 'تهران', to: 'مشهد', fromCode: 'THR', toCode: 'MHD', price: '', image: '/destinations/mashhad.jpg' },
  { from: 'تهران', to: 'کیش', fromCode: 'THR', toCode: 'KIH', price: '', image: '/destinations/kish.jpg' },
  { from: 'تهران', to: 'شیراز', fromCode: 'THR', toCode: 'SYZ', price: '', image: '/destinations/shiraz.jpg' },
  { from: 'تهران', to: 'اصفهان', fromCode: 'THR', toCode: 'IFN', price: '', image: '/destinations/isfahan.jpg' },
  { from: 'مشهد', to: 'تهران', fromCode: 'MHD', toCode: 'THR', price: '', image: '/destinations/tehran.jpg' },
  { from: 'مشهد', to: 'کیش', fromCode: 'MHD', toCode: 'KIH', price: '', image: '/destinations/kish.jpg' },
  { from: 'مشهد', to: 'شیراز', fromCode: 'MHD', toCode: 'SYZ', price: '', image: '/destinations/shiraz.jpg' },
  { from: 'مشهد', to: 'اصفهان', fromCode: 'MHD', toCode: 'IFN', price: '', image: '/destinations/isfahan.jpg' },
  { from: 'اصفهان', to: 'تهران', fromCode: 'IFN', toCode: 'THR', price: '', image: '/destinations/tehran.jpg' },
  { from: 'اصفهان', to: 'مشهد', fromCode: 'IFN', toCode: 'MHD', price: '', image: '/destinations/mashhad.jpg' },
  { from: 'اصفهان', to: 'کیش', fromCode: 'IFN', toCode: 'KIH', price: '', image: '/destinations/kish.jpg' },
  { from: 'اصفهان', to: 'شیراز', fromCode: 'IFN', toCode: 'SYZ', price: '', image: '/destinations/shiraz.jpg' },
  { from: 'کیش', to: 'تهران', fromCode: 'KIH', toCode: 'THR', price: '', image: '/destinations/tehran.jpg' },
  { from: 'کیش', to: 'مشهد', fromCode: 'KIH', toCode: 'MHD', price: '', image: '/destinations/mashhad.jpg' },
  { from: 'کیش', to: 'شیراز', fromCode: 'KIH', toCode: 'SYZ', price: '', image: '/destinations/shiraz.jpg' },
  { from: 'کیش', to: 'اصفهان', fromCode: 'KIH', toCode: 'IFN', price: '', image: '/destinations/isfahan.jpg' },
];

export const DESTINATIONS: Destination[] = [
  { title: 'بهترین فصل شنا', subtitle: 'خرید بلیط پرواز‌های کیش', image: '/kish.webp', destinationCode: 'KIH' },
  { title: 'سفر به ترکیه', subtitle: 'خرید بلیط پرواز‌های ترکیه', image: '/turkey.webp', destinationCode: 'IST' },
  { title: 'شگفتی در صحرا', subtitle: 'خرید بلیط پرواز‌های دبی', image: '/dubai.webp', destinationCode: 'DXB' },
];

export const FLIGHT_TYPE_OPTIONS = [
  { id: 'system', label: 'پرواز داخلی' },
  { id: 'international', label: 'پرواز خارجی' },
] as const;

export const FAQS: FAQ[] = [
  {
    question: 'در هر پرواز میزان بار مجاز چقدر است؟',
    answer: 'بلیط تمام خطوط هوایی دنیا در سایت بیلیتیکو موجود است، چه پروازهایی که مبدا یا مقصد آنها ایران است و چه پروازهای داخلی دورترین کشورهای دنیا.',
  },
  {
    question: 'نرخ بلیط هواپیما برای نوزادان و کودکان زیر 12سال چگونه است؟',
    answer: 'نرخ بلیط برای کودکان زیر 2 سال معمولاً 10 درصد قیمت بلیط بزرگسال و برای کودکان 2 تا 12 سال حدود 75 درصد قیمت بلیط بزرگسال است.',
  },
  {
    question: 'آیا پس از خرید اینترنتی بلیط هواپیما امکان استرداد آن وجود دارد؟',
    answer: 'بله، امکان استرداد بلیط با توجه به قوانین هر ایرلاین وجود دارد.',
  },
  {
    question: 'آیا پس از خرید بلیط هواپیما امکان تغییر نام یا نام خانوادگی وجود دارد؟',
    answer: 'خیر، امکان تغییر نام در بلیط هواپیما وجود ندارد.',
  },
  {
    question: 'هنگامی که از سایت خرید بلیط هواپیما رزرو بلیط را انجام می‌دهیم امکان انتخاب صندلی مورد نظرمان وجود دارد؟',
    answer: 'بله، در بیشتر پروازها امکان انتخاب صندلی وجود دارد.',
  },
  {
    question: 'بلیط پرواز چه کشورها ایرلاین‌هایی را می‌توانم‌ در سایت بیلیتیکو جستجو و خریداری کنم؟',
    answer: 'تمام ایرلاین‌های داخلی و بین‌المللی در بیلیتیکو قابل جستجو و خرید هستند.',
  },
];

export const ADVANTAGES = [
  {
    title: 'کمترین نرخ خرید بلیط',
    description: 'مقایسه لحظه‌ای قیمت‌ها بدون کارمزد پنهان',
  },
  {
    title: 'خدمات آنلاین',
    description: 'صدور آنی بلیط و استرداد اینترنتی در چند ثانیه',
  },
  {
    title: 'پاسخگویی ۲۴ ساعته',
    description: 'همراهی تیم پشتیبانی در تمام روزهای هفته',
  },
  {
    title: 'دسترسی آسان و راحت',
    description: 'رزرو پرواز، قطار، اتوبوس و هتل از یکجا',
  },
];

export const FOOTER_LINKS = [
  { label: 'درباره ما', href: '/about' },
  { label: 'تماس با ما', href: '/contact' },
  { label: 'راهنمای خرید بلیط', href: '/guide' },
  { label: 'قوانین و مقررات', href: '/terms' },
];

export const NAV_LINKS = [
  { label: 'بلیط هواپیما', href: '/' },
  { label: 'بلیط اتوبوس', href: '/bus' },
  { label: 'بلیط قطار', href: '/train' },
  { label: 'رزرو هتل', href: '/hotel' },
  { label: 'درباره ما', href: '/about' },
];

export function getClassLabel(classType: string | null): string {
  switch (classType) {
    case 'economy': return 'اقتصادی';
    case 'business': return 'بیزینس';
    case 'first': return 'فرست کلاس';
    default: return 'اقتصادی';
  }
}
