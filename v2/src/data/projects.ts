/**
 * نمونه‌کارها. هر پروژه یک کارت در صفحه و یک صفحهٔ جزئیات (با کشیدن از پایین) دارد.
 * تصاویر در public/work هستند.
 * Projects, in both languages: l('فارسی', 'English'). Screenshots are the real (Persian) products.
 */

import { l, type L, type Localized } from '../i18n';

export type Category = 'site' | 'app' | 'panel' | 'bot';

export const categories: { id: Category | 'all'; label: L }[] = [
  { id: 'all', label: l('همه', 'All') },
  { id: 'site', label: l('سایت', 'Websites') },
  { id: 'app', label: l('اپلیکیشن', 'Apps') },
  { id: 'panel', label: l('پنل و CRM', 'Panels & CRM') },
  { id: 'bot', label: l('ربات و هوش مصنوعی', 'Bots & AI') },
];

export type FeatureIcon =
  | 'calendar'
  | 'sms'
  | 'phone'
  | 'users'
  | 'chart'
  | 'card'
  | 'pen'
  | 'shield'
  | 'video'
  | 'trophy'
  | 'excel'
  | 'kanban'
  | 'bell'
  | 'box'
  | 'layers'
  | 'code'
  | 'mic'
  | 'chat'
  | 'bolt'
  | 'sparkle'
  | 'filter'
  | 'drop'
  | 'search'
  | 'wallet';

export interface ScreenData {
  src: string;
  caption: L;
  device: 'desktop' | 'phone';
}

export interface ProjectData {
  slug: string;
  name: L;
  client: L;
  categories: Category[];
  /** Short label under the title */
  kind: L;
  /** One line on the card */
  pitch: L;
  year: L;
  logo: string;
  /** Brand color, used for tints and accents */
  color: string;
  /** Soft background tint for the card */
  tint: string;
  /** `text` is the button's label when the link isn't the live product (a paper, a repository). */
  link?: { href: string; label: string; text?: L };
  cover: { desktop?: string; phone?: string };
  summary: L;
  problem: L;
  solution: L;
  facts: { value: L; label: L }[];
  features: { icon: FeatureIcon; title: L; text: L }[];
  screens: ScreenData[];
  /** Live, interactive UI shown inside the case study instead of a screenshot */
  live?: 'telegram' | 'mili';
  /** Tool names; the few Persian ones are bilingual. */
  stack: (string | L)[];
  role: L;
}

/** A project in one language — what the components render. */
export type Project = Localized<ProjectData>;
export type Screen = Localized<ScreenData>;

const w = (name: string) => `work/${name}.jpg`;

// shared names, so every mention agrees
const ZARINPAL = l('زرین‌پال', 'Zarinpal');
const MILLIONAIRE_GROUP = l('گروه نرم‌افزاری میلیونر', 'Millionaire Software Group');

export const projects: ProjectData[] = [
  {
    slug: 'zehnesabz',
    name: l('کلینیک ذهن سبز', 'Zehne Sabz Clinic'),
    client: l('کلینیک کاردرمانی و توان‌بخشی ذهن سبز، مشهد', 'Zehne Sabz occupational therapy & rehabilitation clinic, Mashhad'),
    categories: ['site', 'app', 'panel'],
    kind: l('سایت + اپلیکیشن + پنل مدیریت', 'Website + app + admin panel'),
    pitch: l(
      'از رزرو نوبت تا پیامک یادآوری و پرونده درمان؛ همهٔ کارهای یک کلینیک، آنلاین و خودکار.',
      'From booking to SMS reminders and therapy records — everything a clinic does, online and automatic.',
    ),
    year: l('۱۴۰۵', '2026'),
    logo: 'logos/zehnesabz.png',
    color: '#0B5E2E',
    tint: '#E8F4EC',
    link: { href: 'https://zehnesabz.com', label: 'zehnesabz.com' },
    cover: { desktop: w('zehnesabz-home'), phone: w('zehnesabz-app-dashboard') },
    summary: l(
      'ذهن سبز یک کلینیک کاردرمانی در مشهد است. برایش یک سامانهٔ کامل ساختم: سایتی که مراجع جدید از گوگل پیدایش می‌کند و آنلاین نوبت می‌گیرد، اپلیکیشنی که روی گوشی نصب می‌شود، و پنل‌های جدا برای مدیر، منشی و درمانگر.',
      'Zehne Sabz is an occupational therapy clinic in Mashhad. I built it a complete system: a website where new clients find it on Google and book online, an app that installs on their phone, and separate panels for the manager, the receptionist and the therapists.',
    ),
    problem: l(
      'نوبت‌ها تلفنی و دفتری ثبت می‌شد، مراجعان جلسه را فراموش می‌کردند و پرونده‌ها، فاکتورها و ارزیابی‌های درمانی هر کدام جای جدایی بود.',
      'Appointments were taken by phone and written in a notebook, clients forgot their sessions, and records, invoices and therapy assessments were each kept somewhere different.',
    ),
    solution: l(
      'حالا نوبت آنلاین ثبت می‌شود، پیامک تأیید و یادآوری خودکار می‌رود و مراجع برنامهٔ جلسات، تمرین‌های خانگی و وضعیت مالی‌اش را در اپلیکیشن می‌بیند. درمانگر فرم‌های ارزیابی را پر می‌کند و نمودار پیشرفت خودش ساخته می‌شود.',
      'Now bookings happen online, confirmation and reminder texts go out automatically, and clients see their session schedule, home exercises and balance in the app. Therapists fill in assessment forms, and the progress chart draws itself.',
    ),
    facts: [
      { value: l('۴ پنل', '4 panels'), label: l('مدیر، منشی، درمانگر و مراجع', 'Manager, receptionist, therapist and client') },
      { value: l('۶۳', '63'), label: l('صفحه و بخش', 'Pages and sections') },
      { value: l('۲ ساعت', '2 hours'), label: l('یادآوری پیامکی قبل از هر جلسه', 'SMS reminder before every session') },
    ],
    features: [
      {
        icon: 'calendar',
        title: l('رزرو آنلاین نوبت', 'Online booking'),
        text: l('مراجع از سایت، با تقویم شمسی و بدون تماس تلفنی نوبت می‌گیرد.', 'Clients book on the website, on the Persian calendar — no phone call needed.'),
      },
      {
        icon: 'sms',
        title: l('پیامک خودکار', 'Automatic SMS'),
        text: l('تأیید نوبت برای مراجع و درمانگر و یادآوری دو ساعت قبل از جلسه.', 'Booking confirmations for client and therapist, and a reminder two hours before each session.'),
      },
      {
        icon: 'phone',
        title: l('اپلیکیشن قابل نصب', 'Installable app'),
        text: l('روی اندروید و آیفون نصب می‌شود؛ ورود فقط با کد پیامکی.', 'Installs on Android and iPhone; signing in takes just an SMS code.'),
      },
      {
        icon: 'users',
        title: l('پنل برای هر نقش', 'A panel for every role'),
        text: l('مدیر، منشی، درمانگر و مراجع هر کدام فقط چیزی را می‌بینند که لازم دارند.', 'Manager, receptionist, therapist and client each see only what they need.'),
      },
      {
        icon: 'chart',
        title: l('ارزیابی و نمودار پیشرفت', 'Assessments & progress charts'),
        text: l('فرم‌های ارزیابی امتیازدار و نمودار روند درمان برای هر مراجع.', 'Scored assessment forms and a treatment progress chart for every client.'),
      },
      {
        icon: 'card',
        title: l('پرداخت آنلاین و کیف پول', 'Online payments & wallet'),
        text: l('پرداخت با زرین‌پال، فاکتور، بدهی و گزارش صندوق روزانه.', 'Zarinpal payments, invoices, outstanding balances and a daily cash report.'),
      },
      {
        icon: 'pen',
        title: l('امضای دیجیتال', 'Digital signatures'),
        text: l('رضایت‌نامهٔ درمان روی خود گوشی امضا می‌شود.', 'Treatment consent forms are signed right on the phone.'),
      },
      {
        icon: 'shield',
        title: l('گزارش و بک‌آپ', 'Reports & backups'),
        text: l(
          'درآمد هر درمانگر، نرخ غیبت، مراجعان در خطر ریزش و بک‌آپ شبانه.',
          'Revenue per therapist, no-show rates, clients at risk of dropping out, and nightly backups.',
        ),
      },
    ],
    screens: [
      { src: w('zehnesabz-home'), caption: l('صفحهٔ اصلی سایت', 'The website’s home page'), device: 'desktop' },
      { src: w('zehnesabz-app-dashboard'), caption: l('داشبورد مراجع در اپلیکیشن', 'Client dashboard in the app'), device: 'phone' },
      { src: w('zehnesabz-app-schedule'), caption: l('برنامهٔ جلسات و وضعیت هر نوبت', 'Sessions and the status of each booking'), device: 'phone' },
      { src: w('zehnesabz-app-login'), caption: l('ورود با کد پیامکی', 'Signing in with an SMS code'), device: 'phone' },
      { src: w('zehnesabz-app-install'), caption: l('راهنمای نصب اپلیکیشن', 'How to install the app'), device: 'phone' },
      { src: w('zehnesabz-home-m'), caption: l('سایت روی موبایل', 'The website on a phone'), device: 'phone' },
    ],
    stack: ['Next.js', 'TypeScript', 'Express', 'Prisma', 'Tailwind', 'PWA', ZARINPAL, l('ملی‌پیامک', 'Melipayamak')],
    role: l('طراحی رابط کاربری، برنامه‌نویسی کامل، راه‌اندازی سرور و نسخهٔ اندروید', 'Interface design, all the programming, server setup and the Android version'),
  },
  {
    slug: 'dongi',
    name: l('دنگی', 'Dongi'),
    client: l('محصول نرم‌افزاری برای اکیپ‌ها و خانواده‌ها', 'A software product for friend groups and families'),
    categories: ['app', 'site'],
    kind: l('اپلیکیشن تقسیم هزینه‌های گروهی', 'Group expense-splitting app'),
    pitch: l(
      'کی به کی چقدر بدهکاره؟ دنگی حساب اکیپ را با کمترین جابه‌جایی پول صاف می‌کند؛ با شمارهٔ کارت و یادآوری.',
      'Who owes whom, and how much? Dongi settles the group’s tab with the fewest possible transfers — card numbers and reminders included.',
    ),
    year: l('۱۴۰۵', '2026'),
    logo: 'logos/dongi.png',
    color: '#15756A',
    tint: '#E4F3F0',
    link: { href: 'https://dongi.softmiliac.com', label: 'dongi.softmiliac.com' },
    cover: { desktop: w('dongi-home'), phone: w('dongi-m-balances') },
    summary: l(
      'دنگی یک اپلیکیشن فارسی برای حساب‌وکتاب هزینه‌های مشترک است: سفر، خانهٔ دانشجویی، دورهمی یا خانواده. هرکس خرجی می‌کند ثبت می‌کند و دنگی می‌گوید دقیقاً چه کسی، چقدر و به چه کسی بدهد.',
      'Dongi is a Persian app for keeping track of shared expenses: trips, student houses, get-togethers or the family budget. Whoever pays logs it, and Dongi tells you exactly who should pay how much, and to whom.',
    ),
    problem: l(
      'حساب اکیپ همیشه روی کاغذ یا در گروه تلگرام گم می‌شد؛ یکی کل پول را داده، یکی نصفش را و آخر سفر هیچ‌کس نمی‌دانست کی به کی بدهکار است. واریزهای ضربدری هم کار را بدتر می‌کرد.',
      'The group’s accounts always got lost on paper or in a Telegram chat. One person paid for everything, another paid half, and by the end of the trip nobody knew who owed whom. Criss-crossing transfers only made it worse.',
    ),
    solution: l(
      'یک الگوریتم تسویه ساختم که به‌جای شش واریز، دو واریز پیشنهاد می‌دهد و با دادهٔ یکسان همیشه همان جواب را می‌دهد. کنار هر بدهی شمارهٔ کارت طلبکار با دکمهٔ کپی هست، یادآوری پیامکی دوستانه می‌رود و گزارش آمادهٔ تلگرام یا فاکتور PDF با یک لمس ساخته می‌شود.',
      'I built a settlement algorithm that suggests two transfers instead of six, and always gives the same answer for the same data. Next to every debt sits the creditor’s card number with a copy button; friendly SMS reminders go out, and a Telegram-ready summary or a PDF invoice is one tap away.',
    ),
    facts: [
      { value: l('۲ به‌جای ۶', '2 instead of 6'), label: l('واریز، با الگوریتم کمترین جابه‌جایی', 'Transfers, thanks to a fewest-transfers algorithm') },
      { value: l('۴ روش', '4 ways'), label: l('تقسیم: مساوی، دلخواه، وزنی، آیتمی', 'To split: equal, custom, weighted, by item') },
      { value: l('PWA', 'PWA'), label: l('نصب روی گوشی، با حالت شب', 'Installs on phones, with a dark mode') },
    ],
    features: [
      { icon: 'wallet', title: l('کمترین جابه‌جایی پول', 'The fewest possible transfers'), text: l('به‌جای واریزهای ضربدری، کوتاه‌ترین مسیر تسویه؛ نتیجه با دادهٔ یکسان همیشه ثابت است.', 'Instead of criss-crossing payments, the shortest route to settle up — and the same data always gives the same result.') },
      { icon: 'users', title: l('اکیپ، تیم و مهمان', 'Groups, teams and guests'), text: l('چند گروه با یک حساب، تیم خانوادگی با نمایندهٔ حساب، و مهمانی که حساب کاربری ندارد.', 'Several groups on one account, family teams with one person settling for all, and guests who don’t even need an account.') },
      { icon: 'layers', title: l('چهار مدل تقسیم', 'Four ways to split'), text: l('مساوی، دلخواه، وزنی و آیتمی؛ مالیات و سرویس فاکتور به نسبت سهم پخش می‌شود.', 'Equal, custom, weighted and by item; tax and service charges are shared out in proportion.') },
      { icon: 'card', title: l('کارت‌به‌کارت آسان', 'Easy card-to-card payments'), text: l('شمارهٔ کارت طلبکار کنار هر بدهی، با کپی مبلغ و ثبت رسید واریز.', 'The creditor’s card number next to every debt, with one-tap amount copying and payment receipts.') },
      { icon: 'sms', title: l('یادآوری پیامکی', 'SMS reminders'), text: l('یادآوری مودبانه به بدهکار، بدون اینکه رفاقت خراب شود؛ با چند سرویس پیامک ایرانی.', 'A polite nudge to whoever owes money, without spoiling the friendship; works with several Iranian SMS services.') },
      { icon: 'chart', title: l('نمودار و کارنامه', 'Charts and report cards'), text: l('سهم هر دسته از خرج‌ها، روند ماهانه و کارنامهٔ هر نفر.', 'Each spending category’s share, the monthly trend and a report card for every member.') },
      { icon: 'excel', title: l('گزارش، PDF و اکسل', 'Reports, PDF and Excel'), text: l('متن آمادهٔ تلگرام، عکس خلاصه، فاکتور PDF و خروجی اکسل فارسی.', 'A Telegram-ready summary, a snapshot image, a PDF invoice and a Persian Excel export.') },
      { icon: 'calendar', title: l('تقویم شمسی و میلادی', 'Persian and Gregorian calendars'), text: l('هر تاریخ به هر دو صورت نمایش داده می‌شود؛ هزینه‌های تکرارشونده با یک دکمه.', 'Every date is shown both ways; recurring expenses take a single button.') },
    ],
    screens: [
      { src: w('dongi-home'), caption: l('صفحهٔ معرفی دنگی', 'Dongi’s landing page'), device: 'desktop' },
      { src: w('dongi-m-balances'), caption: l('طلب و بدهی هر نفر', 'What each person is owed or owes'), device: 'phone' },
      { src: w('dongi-m-settle'), caption: l('صندوق مشترک و پرداخت‌ها', 'The shared fund and payments'), device: 'phone' },
      { src: w('dongi-m-expenses'), caption: l('فهرست هزینه‌ها با جست‌وجو و فیلتر', 'Expense list with search and filters'), device: 'phone' },
      { src: w('dongi-m-add'), caption: l('ثبت هزینه با تقویم شمسی', 'Adding an expense with the Persian calendar'), device: 'phone' },
      { src: w('dongi-m-charts'), caption: l('نمودار خرج‌ها و آمار اکیپ', 'Spending charts and group stats'), device: 'phone' },
      { src: w('dongi-home-m'), caption: l('صفحهٔ معرفی روی موبایل', 'The landing page on a phone'), device: 'phone' },
    ],
    stack: ['PHP', 'SQLite / MySQL', 'JavaScript', 'PWA', 'Web Push', l('پیامک ایرانی', 'Iranian SMS gateways'), 'PDF'],
    role: l('ایده، طراحی تجربهٔ کاربری، برنامه‌نویسی کامل و صفحهٔ معرفی', 'Idea, UX design, full development and the landing page'),
  },
  {
    slug: 'omrantorbat',
    name: l('عمران تربت', 'Omran Torbat'),
    client: l('معاونت شهرسازی و عمران شهرداری تربت حیدریه', 'Torbat-e Heydarieh Municipality, Urban Planning and Civil Works'),
    categories: ['site', 'app', 'panel'],
    kind: l('سامانهٔ گزارش‌های شهروندی', 'Citizen reporting system'),
    pitch: l(
      'شهروند چاله را روی نقشه نشان می‌دهد و تا پایان تعمیر با کد پیگیری دنبالش می‌کند؛ مدیر هم نقشهٔ خرابی‌های شهر را زنده می‌بیند.',
      'Citizens pin a pothole on the map and follow it by tracking code until it’s fixed, while managers see a live map of the city’s problems.',
    ),
    year: l('۱۴۰۵', '2026'),
    logo: 'logos/omran.png',
    color: '#14532D',
    tint: '#E8F1EA',
    cover: { desktop: w('omran-dashboard'), phone: w('omran-m-submit') },
    summary: l(
      'سامانه‌ای برای ثبت و پیگیری مشکلات معابر شهر: شهروند با شمارهٔ موبایل وارد می‌شود، محل را روی نقشه مشخص می‌کند و عکس، فیلم یا پیام صوتی می‌فرستد. گزارش به ناظر و واحد اجرایی می‌رسد و هر مرحله به شهروند پیامک می‌شود.',
      'A system for reporting and tracking street problems. Citizens sign in with their mobile number, mark the spot on a map and send photos, video or a voice message. The report goes to a supervisor and the works unit, and the citizen gets an SMS at each stage.',
    ),
    problem: l(
      'گزارش‌های تلفنی و حضوری نشانی دقیق و عکس نداشتند، یک خرابی چند بار ثبت می‌شد و شهروند نمی‌دانست کارش به کجا رسیده است.',
      'Reports made by phone or in person come without an exact location or a photo, the same damage gets logged several times, and citizens can’t tell what happened to their request.',
    ),
    solution: l(
      'یک گردش کار شش‌مرحله‌ای ساختم با سه پنل جدا برای شهروند، ناظر و مدیر. گزارش‌های مشابه تا شعاع ۵۰ متر یکی می‌شوند، محدودهٔ خدمات روی نقشه کنترل می‌شود و اگر شهروند در نظرسنجی پایانی ناراضی باشد، پرونده دوباره باز می‌شود.',
      'I built a six-step workflow with separate portals for citizens, supervisors and managers. Similar reports within 50 metres are merged, the service area is enforced on the map, and a poor score in the closing survey reopens the case.',
    ),
    facts: [
      { value: l('۶ مرحله', '6 steps'), label: l('از ثبت گزارش تا نظرسنجی', 'From report to survey') },
      { value: l('۳ پنل', '3 portals'), label: l('شهروند، ناظر و مدیر', 'Citizen, supervisor and manager') },
      { value: l('۵۰ متر', '50 metres'), label: l('شعاع تشخیص گزارش تکراری', 'Radius for spotting duplicates') },
    ],
    features: [
      { icon: 'search', title: l('محل دقیق روی نقشه', 'The exact spot on a map'), text: l('با موقعیت گوشی یا انتخاب دستی؛ فقط داخل محدودهٔ خدمات شهرداری.', 'From the phone’s location or by hand, and only inside the municipality’s service area.') },
      { icon: 'mic', title: l('عکس، فیلم و صدا', 'Photo, video and voice'), text: l('شهروند می‌تواند به‌جای نوشتن، مشکل را ضبط کند و بفرستد.', 'Citizens can record the problem instead of typing it out.') },
      { icon: 'sms', title: l('پیامک در چهار مرحله', 'SMS at four stages'), text: l('ثبت، ارجاع، اعتبار و پایان کار؛ پیامک ناموفق خودکار دوباره فرستاده می‌شود.', 'Received, referred, budgeted and finished; a failed message is retried automatically.') },
      { icon: 'chart', title: l('نقشهٔ حرارتی', 'Heatmap'), text: l('تمرکز خرابی‌ها در شهر و عملکرد هر واحد در یک نگاه.', 'Where problems cluster across the city, and how each unit is doing, at a glance.') },
      { icon: 'trophy', title: l('نظرسنجی ستاره‌ای', 'Star survey'), text: l('امتیاز یک یا دو ستاره پرونده را دوباره باز می‌کند.', 'One or two stars puts the case back in progress.') },
      { icon: 'excel', title: l('اکسل و برگهٔ کار', 'Excel and work orders'), text: l('خروجی با تاریخ شمسی و دستور کار A4 با کد QR برای اکیپ اجرایی.', 'Exports with Persian dates, and a printable A4 work order with a QR code for the crew.') },
      { icon: 'phone', title: l('نصب روی گوشی', 'Installs on phones'), text: l('مثل یک اپلیکیشن، بدون نیاز به فروشگاه.', 'Like an app, with no store needed.') },
      { icon: 'layers', title: l('آمادهٔ شهرهای دیگر', 'Ready for other cities'), text: l('نام، نقشه و واحدها تنظیم‌پذیرند و برای شهرداری دیگر هم به کار می‌آیند.', 'Name, map and units are configurable, so another municipality can use it too.') },
    ],
    screens: [
      { src: w('omran-dashboard'), caption: l('داشبورد مدیر با نقشهٔ حرارتی', 'Manager’s dashboard with the heatmap'), device: 'desktop' },
      { src: w('omran-m-submit'), caption: l('انتخاب محل روی گوشی', 'Choosing the spot on a phone'), device: 'phone' },
      { src: w('omran-submit'), caption: l('فرم ثبت گزارش', 'The report form'), device: 'desktop' },
      { src: w('omran-m-track'), caption: l('پیگیری روی گوشی', 'Tracking on a phone'), device: 'phone' },
      { src: w('omran-track'), caption: l('شش مرحلهٔ پیگیری و تاریخچه', 'The six tracking steps and history'), device: 'desktop' },
    ],
    stack: ['FastAPI', 'PostgreSQL / PostGIS', 'SQLAlchemy', 'JavaScript', 'Tailwind', 'Leaflet', 'PWA', 'Docker'],
    role: l('طراحی و برنامه‌نویسی کامل سامانه', 'Full design and development'),
  },
  {
    slug: 'dopingshimi',
    name: l('دوپینگ شیمی', 'Doping Shimi'),
    client: l('استاد جواد پرتویی، مدرس شیمی کنکور', 'Javad Partovi, chemistry teacher for Iran’s university entrance exam (Konkur)'),
    categories: ['site', 'app'],
    kind: l('سایت آموزشی + اپلیکیشن', 'Learning website + app'),
    pitch: l(
      'فروش ویدیوی آموزشی، آزمون آنلاین و رتبه‌بندی دانش‌آموزان برای یک مدرس کنکور.',
      'Video lessons for sale, online exams and student rankings for a chemistry exam-prep teacher.',
    ),
    year: l('۱۴۰۵', '2026'),
    logo: 'logos/doping.svg',
    color: '#7C3AED',
    tint: '#F1ECFE',
    link: { href: 'https://dopingshimi.ir', label: 'dopingshimi.ir' },
    cover: { desktop: w('doping-video'), phone: w('doping-m-video') },
    summary: l(
      'یک مدرس شیمی کنکور می‌خواست کلاس‌ها، همایش‌ها و ویدیوهایش را آنلاین بفروشد و پیشرفت دانش‌آموزانش را دنبال کند. نتیجه یک سایت پرانرژی و یک اپلیکیشن آموزشی شد.',
      'A chemistry teacher who prepares students for Iran’s university entrance exam wanted to sell his classes, seminars and videos online and keep track of how his students were doing. The result: a high-energy website and a learning app.',
    ),
    problem: l(
      'ویدیوهای پولی باید از دانلود و اشتراک‌گذاری محافظت می‌شدند، آزمون‌ها نیاز به تصحیح خودکار داشتند و دانش‌آموزان برای ادامه دادن به انگیزه نیاز داشتند.',
      'Paid videos had to be protected from downloading and sharing, exams needed marking automatically, and students needed a reason to keep going.',
    ),
    solution: l(
      'ویدیوها از ابر آروان با لینک امن و واترمارک متحرک (شمارهٔ خود دانش‌آموز) پخش می‌شوند. آزمون‌ها آنلاین برگزار و تصحیح می‌شوند و هر دانش‌آموز امتیاز، سطح و رتبه دارد؛ سطح‌ها به اسم عناصر جدول تناوبی‌اند.',
      'Videos stream from ArvanCloud through secure links, with a moving watermark showing the student’s own phone number. Exams are taken and marked online, and every student has points, a level and a rank — the levels are named after elements of the periodic table.',
    ),
    facts: [
      { value: l('H → Au', 'H → Au'), label: l('سطح‌بندی دانش‌آموزان با عناصر شیمی', 'Student levels named after chemical elements') },
      { value: l('۳۸', '38'), label: l('صفحه و بخش', 'Pages and sections') },
      { value: l('۲ روش', '2 ways'), label: l('پرداخت: زرین‌پال و کارت‌به‌کارت', 'To pay: Zarinpal or card-to-card') },
    ],
    features: [
      {
        icon: 'video',
        title: l('ویدیوی محافظت‌شده', 'Protected videos'),
        text: l(
          'لینک پخش شخصی و انقضادار، به‌همراه واترمارک متحرک با شمارهٔ دانش‌آموز.',
          'Personal playback links that expire, plus a moving watermark with the student’s number.',
        ),
      },
      {
        icon: 'bolt',
        title: l('آزمون آنلاین', 'Online exams'),
        text: l(
          'آزمون زمان‌دار با ذخیرهٔ خودکار پاسخ‌ها و تصحیح فوری با نمرهٔ منفی.',
          'Timed exams that save answers as you go and mark them instantly, negative marking included.',
        ),
      },
      {
        icon: 'excel',
        title: l('ورود نتایج از اکسل', 'Results from Excel'),
        text: l(
          'نتایج آزمون‌های بیرونی از فایل اکسل خوانده و به دانش‌آموزها وصل می‌شود.',
          'Results from outside exams are read from an Excel file and matched to each student.',
        ),
      },
      {
        icon: 'trophy',
        title: l('امتیاز، سطح و رتبه', 'Points, levels and ranks'),
        text: l(
          'داشبورد انگیزشی با امتیاز، رکورد روزانه و مقایسه با میانگین کلاس.',
          'A motivating dashboard with points, daily streaks and a comparison with the class average.',
        ),
      },
      {
        icon: 'card',
        title: l('فروش تکی و پکیج', 'Single lessons & bundles'),
        text: l(
          'دسترسی زمان‌دار یا دائمی؛ پرداخت آنلاین یا کارت‌به‌کارت با تأیید مدیر.',
          'Time-limited or lifetime access; pay online, or by card-to-card transfer approved by the admin.',
        ),
      },
      {
        icon: 'sms',
        title: l('پیامک به دانش‌آموز و والدین', 'SMS to students & parents'),
        text: l('خبر آزمون‌ها و نتیجه‌ها به خود دانش‌آموز و خانواده‌اش می‌رسد.', 'News about exams and results reaches both the student and their family.'),
      },
      {
        icon: 'sparkle',
        title: l('صفحهٔ اول سینمایی', 'A cinematic home page'),
        text: l(
          'انیمیشن مولکول‌ها و طراحی تیره و نئونی که با حال‌وهوای کنکوری‌ها جور است.',
          'Animated molecules and a dark, neon look that suits students cramming for the big exam.',
        ),
      },
      {
        icon: 'search',
        title: l('سئو و مقاله', 'SEO & articles'),
        text: l('بخش مقاله و ساختار استاندارد برای دیده شدن در گوگل.', 'An articles section and a clean structure, to get found on Google.'),
      },
    ],
    screens: [
      { src: w('doping-video'), caption: l('پنل دانش‌آموز: تماشای جلسهٔ درس', 'Student panel: watching a lesson'), device: 'desktop' },
      { src: w('doping-m-video'), caption: l('همان کلاس روی گوشی', 'The same class on a phone'), device: 'phone' },
      { src: w('doping-panel'), caption: l('داشبورد دانش‌آموز: پیشرفت، آزمون‌ها و رتبه', 'Student dashboard: progress, exams and rank'), device: 'desktop' },
      { src: w('doping-m-panel'), caption: l('پنل دانش‌آموز در اپلیکیشن', 'The student panel in the app'), device: 'phone' },
      { src: w('doping-home'), caption: l('صفحهٔ اصلی با انیمیشن مولکول‌ها', 'Home page with animated molecules'), device: 'desktop' },
      { src: w('doping-home-m'), caption: l('نسخهٔ موبایل و اپلیکیشن', 'Mobile site and app'), device: 'phone' },
    ],
    stack: ['Next.js', 'React', 'PostgreSQL', 'Prisma', 'Tailwind', 'PWA', l('ابر آروان', 'ArvanCloud'), ZARINPAL],
    role: l('طراحی، برنامه‌نویسی کامل و راه‌اندازی روی سرور', 'Design, all the programming and launch on the server'),
  },
  {
    slug: 'aiassistant',
    name: l('دستیار هوشمند حسابداری', 'Accounting AI Assistant'),
    client: l('گروه نرم‌افزاری میلیونر', 'Millionaire Software Group'),
    categories: ['bot', 'panel'],
    kind: l('گفت‌وگو با حسابداری + خواندن فاکتور', 'Chat with your books + invoice reading'),
    pitch: l(
      'مدیر به فارسی می‌پرسد «این ماه چقدر فروختیم؟» و جواب را با جدول و نمودار، از روی حسابداری خودش می‌گیرد.',
      'A manager asks “how much did we sell this month?” in Persian and gets the answer from their own books, with a table and a chart.',
    ),
    year: l('۱۴۰۵', '2026'),
    logo: 'logos/ai-assistant.svg',
    color: '#1E3A6E',
    tint: '#EAF0FA',
    link: { href: 'https://github.com/RaminOmrani/accounting-llm-assistant', label: 'github.com/RaminOmrani', text: l('نسخهٔ متن‌باز در گیتهاب', 'Open-source version on GitHub') },
    cover: { desktop: w('ai-chat'), phone: w('ai-m-chat') },
    summary: l(
      'دستیاری که به سؤال‌های مالی به زبان ساده جواب می‌دهد، خلاصهٔ صبحگاهی می‌سازد و فاکتور را از روی عکس می‌خواند. محصول هنوز در حال توسعه است؛ یک نسخهٔ متن‌باز با دادهٔ ساختگی هم از همین طراحی منتشر کرده‌ام.',
      'An assistant that answers financial questions in plain language, writes a morning brief and reads invoices from photos. The product is still in development; I’ve also published an open-source version of the design that runs on synthetic data.',
    ),
    problem: l(
      'مدل زبانی اگر آزاد باشد می‌تواند عدد اشتباه بسازد یا کوئری خطرناک بنویسد. در حسابداری هیچ‌کدام قابل قبول نیست.',
      'Left to itself, a language model can make up numbers or write a dangerous query. In accounting, neither is acceptable.',
    ),
    solution: l(
      'مدل در درجهٔ اول از میان عملیات ازپیش‌بررسی‌شده انتخاب می‌کند. اگر لازم شد خودش SQL بنویسد، کوئری از نظر ساختار بررسی می‌شود و فقط با اتصال خواندنی اجرا می‌شود. فاکتوری که از عکس خوانده شده هم تا تأیید یک نفر ثبت نمی‌شود.',
      'The model first picks from operations that have already been reviewed. If it has to write SQL itself, the query’s structure is checked and it runs only on a read-only connection. An invoice read from a photo isn’t booked until a person confirms it.',
    ),
    facts: [
      { value: l('۸ ابزار', '8 tools'), label: l('ازپیش‌بررسی‌شده در نسخهٔ متن‌باز', 'Pre-reviewed, in the open-source version') },
      { value: l('۳۲ سؤال', '32 questions'), label: l('برای سنجش دقت مدل‌ها', 'For measuring how accurate a model is') },
      { value: l('فقط خواندنی', 'Read-only'), label: l('اتصال دیتابیس هنگام پرسش', 'Database connection for questions') },
    ],
    features: [
      { icon: 'chat', title: l('پرسش به فارسی', 'Questions in Persian'), text: l('فروش، بدهی مشتری یا فاکتور سررسیدشده؛ با همان جمله‌ای که از حسابدار می‌پرسید.', 'Sales, customer balances or overdue invoices, asked the way you’d ask your accountant.') },
      { icon: 'chart', title: l('جواب با جدول و نمودار', 'Answers with tables and charts'), text: l('عددها از خود دیتابیس می‌آیند، نه از حافظهٔ مدل.', 'The numbers come from the database, not from the model’s memory.') },
      { icon: 'sparkle', title: l('خلاصهٔ صبحگاهی', 'Morning brief'), text: l('فروش دیروز، جمع ماه و کالاها و مشتریان برتر، اول صبح در یک صفحه.', 'Yesterday’s sales, the month so far, and the top products and customers, on one page each morning.') },
      { icon: 'pen', title: l('خواندن فاکتور از عکس', 'Invoices from photos'), text: l('جمع‌ها و مالیات کنترل می‌شود و پیش‌نویس برای تأیید می‌ماند.', 'Totals and tax are checked, and the draft waits for approval.') },
      { icon: 'shield', title: l('محافظ SQL', 'SQL guard'), text: l('فقط یک SELECT، فقط روی نماهای مجاز و با سقف تعداد ردیف.', 'One SELECT only, on approved views only, with a cap on rows.') },
      { icon: 'code', title: l('ثبت هزینه و سرعت', 'Cost and speed logged'), text: l('هر درخواست با هزینه و زمان پاسخش ثبت می‌شود تا بشود مدل‌ها را مقایسه کرد.', 'Each request is logged with its cost and response time, so models can be compared.') },
    ],
    screens: [
      { src: w('ai-chat'), caption: l('جواب با جدول و نمودار (دادهٔ نمونه)', 'An answer with a table and chart (sample data)'), device: 'desktop' },
      { src: w('ai-m-chat'), caption: l('گفت‌وگو روی گوشی', 'The chat on a phone'), device: 'phone' },
      { src: w('ai-brief'), caption: l('خلاصهٔ صبحگاهی (دادهٔ نمونه)', 'The morning brief (sample data)'), device: 'desktop' },
      { src: w('ai-m-welcome'), caption: l('صفحهٔ شروع روی گوشی', 'The start screen on a phone'), device: 'phone' },
    ],
    stack: ['FastAPI', 'React', 'TypeScript', 'SQL Server', 'LLM', 'Vision LLM', 'pytest'],
    role: l('طراحی و توسعهٔ دستیار، و نسخهٔ متن‌باز آن', 'Design and development of the assistant and its open-source version'),
  },
  {
    slug: 'crm',
    name: l('CRM میلیونر', 'Millionaire CRM'),
    client: MILLIONAIRE_GROUP,
    categories: ['panel'],
    kind: l('نرم‌افزار فروش و مدیریت مشتری', 'Sales & customer management software'),
    pitch: l(
      'قیف فروش، پیگیری خودکار و فاکتور؛ مستقیم وصل به نرم‌افزار حسابداری مشتری.',
      'Sales pipeline, automatic follow-ups and invoices — wired straight into the customer’s accounting software.',
    ),
    year: l('۱۴۰۵', '2026'),
    logo: 'logos/crm.svg',
    color: '#C81E1E',
    tint: '#FDECEC',
    cover: { desktop: w('crm-pipeline'), phone: w('crm-m') },
    summary: l(
      'یک CRM فارسی برای شرکت‌هایی که از نرم‌افزار حسابداری میلیونر استفاده می‌کنند. تیم فروش همهٔ مشتری‌ها، فرصت‌ها و پیگیری‌هایش را در یک جا می‌بیند و فاکتور را بدون ورود دوباره، مستقیم در حسابداری ثبت می‌کند.',
      'A Persian-language CRM for companies that use Millionaire accounting software. The sales team sees every customer, deal and follow-up in one place, and invoices go straight into accounting — no typing them in twice.',
    ),
    problem: l(
      'فروشنده‌ها پیگیری‌ها را در دفتر و اکسل نگه می‌داشتند، مدیر تصویر روشنی از فروش نداشت و هر فاکتور یک بار دیگر در حسابداری وارد می‌شد.',
      'Salespeople kept their follow-ups in notebooks and Excel, the manager had no clear picture of sales, and every invoice had to be entered into accounting a second time.',
    ),
    solution: l(
      'یک پنل تحت وب با قیف فروش کشیدنی، یادآورهای خودکار و تقویم شمسی که به‌صورت امن به دیتابیس حسابداری هر مشتری وصل می‌شود. داده‌های هر شرکت کاملاً جداست و هر نفر فقط بخش خودش را می‌بیند.',
      'A web panel with a drag-and-drop sales pipeline, automatic reminders and a Persian calendar, securely connected to each customer’s accounting database. Every company’s data is kept completely separate, and each person sees only their own part.',
    ),
    facts: [
      { value: l('چندشرکتی', 'Multi-company'), label: l('دادهٔ هر شرکت کاملاً جدا', 'Each company’s data kept fully separate') },
      { value: l('مستقیم', 'Direct'), label: l('ثبت فاکتور در حسابداری', 'Invoices posted to accounting') },
      { value: l('۲۰', '20'), label: l('ماژول تست خودکار', 'Automated test modules') },
    ],
    features: [
      {
        icon: 'kanban',
        title: l('قیف فروش کشیدنی', 'Drag-and-drop pipeline'),
        text: l(
          'هر فرصت فروش یک کارت است؛ با کشیدن، مرحله‌اش عوض می‌شود و برای «باخت» دلیل ثبت می‌شود.',
          'Every deal is a card: drag it to change its stage, and a lost deal gets its reason recorded.',
        ),
      },
      {
        icon: 'bell',
        title: l('پیگیری و یادآور خودکار', 'Follow-ups & automatic reminders'),
        text: l('کارهای امروز، یادآورها و تقویم شمسی تا هیچ مشتری‌ای فراموش نشود.', 'Today’s tasks, reminders and a Persian calendar, so no customer is forgotten.'),
      },
      {
        icon: 'excel',
        title: l('فاکتور مستقیم در حسابداری', 'Invoices straight into accounting'),
        text: l(
          'فاکتور فروش و مرجوعی بدون ورود دوباره در نرم‌افزار حسابداری ثبت می‌شود.',
          'Sales and return invoices are recorded in the accounting software without retyping.',
        ),
      },
      {
        icon: 'box',
        title: l('موجودی و قیمت لحظه‌ای', 'Live stock & prices'),
        text: l('فروشنده موجودی انبار، قیمت و مانده حساب مشتری را همان‌جا می‌بیند.', 'Salespeople see stock, prices and the customer’s balance right where they work.'),
      },
      {
        icon: 'users',
        title: l('نقش‌ها و دسترسی‌ها', 'Roles & permissions'),
        text: l('مدیر، مدیر فروش و ویزیتور؛ هر کدام با سطح دسترسی خودش.', 'Manager, sales manager and field rep — each with their own level of access.'),
      },
      {
        icon: 'pen',
        title: l('طراح قالب فاکتور', 'Invoice template designer'),
        text: l('ظاهر فاکتور را با پیش‌نمایش زنده، مطابق برند خودتان بچینید.', 'Lay out your invoices to match your brand, with a live preview.'),
      },
      {
        icon: 'code',
        title: l('فرم جذب مشتری برای سایت', 'Lead form for your website'),
        text: l(
          'فرمی که روی سایت شما قرار می‌گیرد و مشتری جدید را مستقیم وارد CRM می‌کند.',
          'A form that sits on your website and brings new customers straight into the CRM.',
        ),
      },
      {
        icon: 'chart',
        title: l('گزارش مدیریتی', 'Management reports'),
        text: l('نرخ تبدیل، عملکرد ویزیتورها و ارزش قیف فروش در یک نگاه.', 'Conversion rates, rep performance and pipeline value at a glance.'),
      },
    ],
    screens: [
      { src: w('crm-pipeline'), caption: l('قیف فروش با کارت‌های کشیدنی', 'The sales pipeline, with drag-and-drop cards'), device: 'desktop' },
      { src: w('crm-leads'), caption: l('فهرست مشتریان بالقوه با فیلتر کامل', 'Leads list with full filters'), device: 'desktop' },
      { src: w('crm-calendar'), caption: l('تقویم شمسی پیگیری‌ها', 'Follow-ups on the Persian calendar'), device: 'desktop' },
      { src: w('crm-reports'), caption: l('گزارش مدیریتی', 'Management reports'), device: 'desktop' },
      { src: w('crm-m'), caption: l('CRM روی موبایل', 'The CRM on a phone'), device: 'phone' },
    ],
    stack: ['FastAPI', 'Python', 'SQL Server', 'SQLAlchemy', 'JavaScript', 'Tailwind', 'pytest'],
    role: l('طراحی و برنامه‌نویسی کامل، از دیتابیس تا رابط کاربری', 'All the design and programming, from the database to the interface'),
  },
  {
    slug: 'kiosk',
    name: l('کیوسک سفارش غذا', 'Food Ordering Kiosk'),
    client: l('یک مجموعهٔ فست‌فود', 'A fast-food restaurant'),
    categories: ['app', 'panel'],
    kind: l('کیوسک لمسی + پنل مدیریت', 'Touch kiosk + admin panel'),
    pitch: l(
      'مشتری خودش سفارش می‌دهد و کارت می‌کشد؛ فاکتور و سند حسابداری خودکار ثبت می‌شود.',
      'Customers order and pay by card themselves; the invoice and the accounting entry are written automatically.',
    ),
    year: l('۱۴۰۵', '2026'),
    logo: 'logos/kiosk.png',
    color: '#C81E1E',
    tint: '#FDF0E6',
    cover: { desktop: w('kiosk-menu'), phone: w('kiosk-m-cart') },
    summary: l(
      'یک کیوسک سفارش‌گیری لمسی برای فست‌فود که مستقیم به نرم‌افزار حسابداری میلیونر و کارتخوان بانکی وصل است. مشتری منو را می‌بیند، سفارشش را شخصی می‌کند، پرداخت می‌کند و شمارهٔ نوبت می‌گیرد.',
      'A touch ordering kiosk for a fast-food restaurant, connected directly to Millionaire accounting software and the bank card reader. Customers browse the menu, customise their order, pay and get a queue number.',
    ),
    problem: l(
      'وقتی پول از کارت مشتری کم شده، سفارش نباید گم شود یا دو بار ثبت شود؛ حتی اگر همان لحظه ارتباط با حسابداری قطع باشد.',
      'Once a customer’s card has been charged, the order must never be lost or booked twice, even if the accounting connection is down at that moment.',
    ),
    solution: l(
      'منو روی خود کیوسک نگه داشته می‌شود و سفارش پرداخت‌شده در صفی محلی می‌ماند تا دقیقاً یک بار در حسابداری ثبت شود. برای کارتخوان‌ها و حسابداری هم پل‌های جداگانه‌ای نوشتم که در پس‌زمینهٔ ویندوز کار می‌کنند.',
      'The menu is kept on the kiosk itself, and paid orders wait in a local queue until they’re booked in accounting exactly once. I wrote separate bridges for the card readers and the accounting system that run in the background on Windows.',
    ),
    facts: [
      { value: l('دقیقاً یک بار', 'Exactly once'), label: l('ثبت هر سفارش در حسابداری', 'Each order booked in accounting') },
      { value: l('۳ شرکت', '3 providers'), label: l('کارتخوان: سامان کیش، آسان پرداخت، پارسیان', 'Of card readers: Saman Kish, Asan Pardakht, Parsian') },
      { value: l('۲ حالت', '2 layouts'), label: l('نمایشگر افقی و عمودی', 'Landscape and portrait screens') },
    ],
    features: [
      { icon: 'card', title: l('پرداخت با کارتخوان', 'Card reader payment'), text: l('مبلغ خودکار به دستگاه می‌رود؛ سامان کیش روی دستگاه واقعی آزموده شده است.', 'The amount goes to the reader automatically; Saman Kish has been tested on a real device.') },
      { icon: 'bolt', title: l('کار بدون شبکه', 'Works offline'), text: l('منو در دسترس می‌ماند و سفارش‌ها بعد از وصل شدن ثبت می‌شوند.', 'The menu stays available and orders are booked once the connection is back.') },
      { icon: 'filter', title: l('سفارش شخصی', 'Orders made to taste'), text: l('بدون پیاز، خوب پخته شود، همین‌جا یا بیرون‌بر؛ با توضیح برای هر غذا.', 'No onion, well done, eat in or take away, with a note on each item.') },
      { icon: 'excel', title: l('فاکتور و سند خودکار', 'Automatic invoices'), text: l('فاکتور فروش و سند حسابداری بدون دخالت صندوق‌دار نوشته می‌شود.', 'The sales invoice and accounting document are written without a cashier.') },
      { icon: 'chart', title: l('گزارش فروش', 'Sales reports'), text: l('فروش هر روز، هر ساعت و هر کالا، با خروجی اکسل از سفارش‌ها.', 'Sales by day, hour and item, with orders exported to Excel.') },
      { icon: 'pen', title: l('ظاهر قابل تنظیم', 'Adjustable look'), text: l('عکس غذاها، رنگ و گزینه‌ها از پنل عوض می‌شود؛ با حالت شب.', 'Food photos, colours and options change from the panel, with a dark mode.') },
      { icon: 'box', title: l('نصب با یک کلیک', 'One-click install'), text: l('همهٔ سرویس‌ها با یک نصب‌کنندهٔ ویندوز راه می‌افتند.', 'One Windows installer sets up every service.') },
    ],
    screens: [
      { src: w('kiosk-menu'), caption: l('منو روی نمایشگر افقی', 'The menu on a landscape screen'), device: 'desktop' },
      { src: w('kiosk-m-menu'), caption: l('منو روی نمایشگر عمودی', 'The menu on a portrait screen'), device: 'phone' },
      { src: w('kiosk-m-cart'), caption: l('سبد سفارش', 'The order basket'), device: 'phone' },
      { src: w('kiosk-m-done'), caption: l('پایان پرداخت و شمارهٔ نوبت', 'Payment done, with a queue number'), device: 'phone' },
      { src: w('kiosk-report'), caption: l('گزارش فروش در پنل (دادهٔ نمونه)', 'Sales report in the panel (sample data)'), device: 'desktop' },
      { src: w('kiosk-orders'), caption: l('فهرست سفارش‌ها (دادهٔ نمونه)', 'The order list (sample data)'), device: 'desktop' },
    ],
    stack: ['Node.js', 'JavaScript', 'SQLite', 'C#', 'SQL Server', l('کارتخوان بانکی', 'Bank card readers')],
    role: l('طراحی، برنامه‌نویسی کیوسک و پنل، و اتصال به حسابداری و کارتخوان', 'Design, the kiosk and panel, and the accounting and card reader integrations'),
  },
  {
    slug: 'support',
    name: l('پشتیبانی میلیونر + دستیار «میلی»', 'Millionaire Support + “Mili” assistant'),
    client: MILLIONAIRE_GROUP,
    categories: ['panel', 'bot'],
    kind: l('سامانهٔ تیکت + دستیار هوش مصنوعی', 'Ticketing system + AI assistant'),
    pitch: l(
      'تیکت آنلاین با پیام صوتی و دستیار هوشمندی که قبل از ثبت تیکت، خودش جواب را پیدا می‌کند.',
      'Online tickets with voice messages, and a smart assistant that finds the answer before a ticket is even opened.',
    ),
    year: l('۱۴۰۵', '2026'),
    logo: 'logos/millionaire.svg',
    color: '#8B0000',
    tint: '#FBEDEA',
    link: { href: 'https://support.softmiliac.com', label: 'support.softmiliac.com' },
    cover: { desktop: w('support-dashboard'), phone: w('support-m') },
    summary: l(
      'مشتریان چند برند نرم‌افزاری از یک مرکز پشتیبانی کمک می‌گیرند. سامانهٔ تیکت لحظه‌ای ساختم و کنارش «میلی»، دستیار هوش مصنوعی‌ای که از روی راهنماهای رسمی جواب می‌دهد تا خیلی از سؤال‌ها اصلاً به تیکت نرسند.',
      'Customers of several software brands get help from one support centre. I built a real-time ticketing system and, alongside it, “Mili” — an AI assistant that answers from the official manuals, so many questions never need a ticket at all.',
    ),
    problem: l(
      'یک تیم پشتیبانی جواب‌گوی چند برند بود و بیشتر پاسخ‌ها لای راهنماهای PDF طولانی و پر از اسکرین‌شات گم شده بود.',
      'One support team was answering for several brands, and most answers were buried in long PDF manuals full of screenshots.',
    ),
    solution: l(
      'تیکت‌ها به‌صورت خودکار به کم‌کارترین کارشناس می‌رسند، گفت‌وگو زنده است و مشتری می‌تواند پیام صوتی بفرستد. میلی قبل از ثبت تیکت جواب را از راهنماها پیدا می‌کند؛ حتی از داخل تصاویر.',
      'Tickets automatically go to the least busy agent, conversations are live, and customers can send voice messages. Before a ticket is opened, Mili looks for the answer in the manuals — even inside the images.',
    ),
    facts: [
      { value: l('۱۱۷ صفحه', '117 pages'), label: l('راهنمای PDF که میلی می‌خواند', 'Of PDF manuals that Mili reads') },
      { value: l('۵۹ صفحه', '59 pages'), label: l('که جوابشان فقط داخل تصویر است', 'Where the answer is only inside an image') },
      { value: l('زنده', 'Live'), label: l('تایپ و «خوانده شد» لحظه‌ای', 'Real-time typing and read receipts') },
    ],
    features: [
      {
        icon: 'sparkle',
        title: l('دستیار هوشمند میلی', 'Mili, the smart assistant'),
        text: l(
          'از روی راهنماهای رسمی جواب می‌دهد و متن داخل اسکرین‌شات‌ها را هم می‌خواند.',
          'Answers from the official manuals, and reads the text inside screenshots too.',
        ),
      },
      {
        icon: 'mic',
        title: l('پیام صوتی', 'Voice messages'),
        text: l(
          'مشتری مشکلش را همان‌جا ضبط می‌کند؛ عکس، فایل و ویدیو هم پیوست می‌شود.',
          'Customers record their problem right there; photos, files and videos can be attached too.',
        ),
      },
      {
        icon: 'chat',
        title: l('گفت‌وگوی زنده', 'Live chat'),
        text: l('نمایش «در حال تایپ» و «خوانده شد»، درست مثل پیام‌رسان‌ها.', '“Typing…” and “Read” indicators, just like a messaging app.'),
      },
      {
        icon: 'users',
        title: l('تخصیص خودکار', 'Automatic assignment'),
        text: l('هر تیکت به کارشناسی می‌رسد که کمترین کار را دارد.', 'Each ticket goes to the agent with the lightest workload.'),
      },
      {
        icon: 'bell',
        title: l('SLA بر اساس ساعت کاری', 'SLAs that follow business hours'),
        text: l('زمان پاسخ فقط در ساعت کاری شمرده می‌شود و تأخیرها مشخص است.', 'Response time only counts during working hours, and delays are clearly flagged.'),
      },
      {
        icon: 'chart',
        title: l('گزارش و رضایت مشتری', 'Reports & customer satisfaction'),
        text: l(
          'زمان اولین پاسخ، زمان حل مشکل، امتیاز رضایت و عملکرد هر کارشناس.',
          'Time to first reply, time to resolve, satisfaction scores and each agent’s performance.',
        ),
      },
      {
        icon: 'layers',
        title: l('چند شرکت، یک سامانه', 'Many companies, one system'),
        text: l('هر برند با لوگو، بخش‌ها و ساعت کاری خودش.', 'Each brand with its own logo, departments and working hours.'),
      },
      {
        icon: 'sms',
        title: l('ورود با کد', 'Sign in with a code'),
        text: l('ورود با کد پیامکی یا ایمیل، بدون نیاز به رمز عبور.', 'Sign in with a code by SMS or email — no password needed.'),
      },
    ],
    screens: [
      { src: w('support-dashboard'), caption: l('داشبورد کارشناس پشتیبانی', 'The support agent’s dashboard'), device: 'desktop' },
      { src: w('support-thread'), caption: l('گفت‌وگوی تیکت با پیام صوتی', 'A ticket conversation with a voice message'), device: 'desktop' },
      { src: w('support-new'), caption: l('ثبت تیکت جدید', 'Opening a new ticket'), device: 'desktop' },
      { src: w('support-reports'), caption: l('گزارش‌ها و آمار', 'Reports and statistics'), device: 'desktop' },
      { src: w('support-m'), caption: l('تیکت روی موبایل', 'A ticket on a phone'), device: 'phone' },
    ],
    live: 'mili',
    stack: ['React', 'Node.js', 'Socket.IO', 'SQLite', 'FastAPI', 'RAG', l('مدل بینایی', 'Vision LLM')],
    role: l('طراحی و برنامه‌نویسی کامل سامانهٔ تیکت و دستیار هوش مصنوعی', 'All the design and programming of the ticketing system and the AI assistant'),
  },
  {
    slug: 'forwardbot',
    name: l('فورواردبات', 'ForwardBot'),
    client: l('محصول نرم‌افزاری روی تلگرام', 'A software product on Telegram'),
    categories: ['bot'],
    kind: l('ربات تلگرام + پنل وب', 'Telegram bot + web panel'),
    pitch: l(
      'رباتی که پست‌ها را لحظه‌ای بین کانال‌ها منتقل می‌کند؛ با فیلتر تبلیغات، واترمارک و هوش مصنوعی.',
      'A bot that moves posts between channels in real time — with ad filtering, watermarks and AI.',
    ),
    year: l('۱۴۰۵', '2026'),
    logo: 'logos/forwardbot.png',
    color: '#2563EB',
    tint: '#EAF1FE',
    link: { href: 'https://forwardbot.softmiliac.com', label: 'forwardbot.softmiliac.com' },
    cover: { desktop: w('forwardbot-home') },
    summary: l(
      'فورواردبات یک ربات اشتراکی تلگرام است که مدیریت کانال را خودکار می‌کند: پست‌ها را لحظه‌ای منتقل می‌کند، تبلیغات را فیلتر می‌کند، واترمارک می‌زند و در صورت نیاز متن را با هوش مصنوعی خلاصه، بازنویسی یا ترجمه می‌کند.',
      'ForwardBot is a subscription Telegram bot that puts channel management on autopilot: it moves posts in real time, filters out ads, adds watermarks and, when needed, summarises, rewrites or translates the text with AI.',
    ),
    problem: l(
      'پردازش هوشمند تک‌تک پست‌ها برای هر مشترک باید سریع و ارزان می‌بود؛ اگر هر پست به مدل هوش مصنوعی می‌رفت، هزینه از خود اشتراک بیشتر می‌شد.',
      'Smart processing of every single post, for every subscriber, had to be fast and cheap — if every post went to an AI model, it would cost more than the subscription itself.',
    ),
    solution: l(
      'یک فیلتر دومرحله‌ای ساختم: اول امتیازدهی سریع با کلمات کلیدی و بعد فقط پست‌های مشکوک به هوش مصنوعی می‌رسند. همهٔ امکانات با دکمه‌های فارسی و ساده در خود تلگرام در دسترس است و فروش اشتراک، کیف پول و دعوت دوستان هم داخل ربات انجام می‌شود.',
      'I built a two-step filter: a quick keyword score first, and only suspicious posts are sent on to the AI. Everything works through simple Persian buttons right inside Telegram, and subscriptions, the wallet and inviting friends all happen inside the bot too.',
    ),
    facts: [
      { value: l('۸ دکمه', '8 buttons'), label: l('منوی اصلی ساده و فارسی', 'In a simple Persian main menu') },
      { value: l('۵ لحن', '5 tones'), label: l('بازنویسی متن با هوش مصنوعی', 'For rewriting text with AI') },
      { value: l('۳ روش', '3 ways'), label: l('پرداخت داخل ربات', 'To pay inside the bot') },
    ],
    features: [
      {
        icon: 'bolt',
        title: l('انتقال لحظه‌ای', 'Real-time copying'),
        text: l('متن، عکس، آلبوم، ویدیو و فایل؛ چند ثانیه بعد از انتشار در مبدا.', 'Text, photos, albums, videos and files — seconds after they’re posted at the source.'),
      },
      {
        icon: 'layers',
        title: l('چند کانال همزمان', 'Many channels at once'),
        text: l('انتشار در چند کانال، هرکدام با امضای اختصاصی خودش.', 'Publish to several channels, each with its own signature.'),
      },
      {
        icon: 'filter',
        title: l('فیلتر هوشمند تبلیغات', 'Smart ad filter'),
        text: l('سه سطح حساسیت و دکمهٔ «تست تنظیمات» قبل از فعال‌سازی.', 'Three sensitivity levels, and a “Test settings” button before you switch it on.'),
      },
      {
        icon: 'drop',
        title: l('واترمارک', 'Watermarks'),
        text: l('متن، ایموجی یا لوگو روی تصاویر؛ با پیش‌نمایش شش حالت آماده.', 'Text, emoji or a logo on images, with a preview of six ready-made styles.'),
      },
      {
        icon: 'sparkle',
        title: l('هوش مصنوعی', 'AI tools'),
        text: l('خلاصه، بازنویسی با ۵ لحن و ترجمه به ۵ زبان، با سیستم اعتبار.', 'Summaries, rewriting in 5 tones and translation into 5 languages, paid with credits.'),
      },
      {
        icon: 'wallet',
        title: l('فروش داخل ربات', 'Sales inside the bot'),
        text: l('اشتراک، کیف پول، دعوت دوستان، کد تخفیف و سه روش پرداخت.', 'Subscriptions, a wallet, invite-a-friend, discount codes and three ways to pay.'),
      },
      {
        icon: 'chat',
        title: l('پشتیبانی در ربات', 'Support in the bot'),
        text: l('کاربر مشکلش را همان‌جا تیکت می‌کند و جواب می‌گیرد.', 'Users open a ticket right there and get their answer.'),
      },
      {
        icon: 'chart',
        title: l('پنل مدیریت وب', 'Web admin panel'),
        text: l('طرح‌ها، کاربران و پرداخت‌ها از یک پنل تحت وب مدیریت می‌شوند.', 'Plans, users and payments are all managed from one web panel.'),
      },
    ],
    screens: [
      { src: w('forwardbot-home'), caption: l('سایت معرفی ربات', 'The bot’s website'), device: 'desktop' },
      { src: w('forwardbot-m'), caption: l('سایت روی موبایل', 'The website on a phone'), device: 'phone' },
    ],
    live: 'telegram',
    stack: ['Python', 'aiogram', 'Telethon', 'SQLAlchemy', l('هوش مصنوعی', 'AI'), ZARINPAL, 'Docker'],
    role: l('طراحی تجربهٔ کاربری ربات، برنامه‌نویسی کامل، سایت و پنل مدیریت', 'The bot’s user experience, all the programming, the website and the admin panel'),
  },
  {
    slug: 'zistino',
    name: l('زیستینو', 'Zistino'),
    client: l('سامانهٔ جمع‌آوری پسماند خشک', 'A dry-waste collection service'),
    categories: ['panel', 'app'],
    kind: l('بک‌اند + پنل مدیریت', 'Backend + admin panel'),
    pitch: l(
      'بازیافت در خانه: مشتری درخواست می‌دهد، راننده وزن می‌کند و کیف پول همان‌جا شارژ می‌شود.',
      'Recycling from home: the customer asks for a pickup, the driver weighs it and the wallet is credited on the spot.',
    ),
    year: l('۱۴۰۵', '2026'),
    logo: 'logos/zistino.png',
    color: '#5E9A1B',
    tint: '#EEF6E4',
    cover: { desktop: w('zistino-requests'), phone: w('zistino-m-requests') },
    summary: l(
      'زیستینو چرخهٔ کامل جمع‌آوری پسماند خشک را مدیریت می‌کند: از درخواست مشتری و مسیر راننده تا توزین، شارژ کیف پول، فروشگاه، قرعه‌کشی و رسید مرکز بازیافت.',
      'Zistino manages the whole dry-waste collection cycle, from the customer’s request and the driver’s route to weighing, wallet credit, the shop, the lottery and the recycling centre’s receipts.',
    ),
    problem: l(
      'پروژه از قبل یک بک‌اند، یک پنل و سه اپلیکیشن موبایل داشت، اما چرخهٔ کار کامل نبود و بخش‌هایی مثل رسید مرکز هنوز ساخته نشده بود.',
      'The project already had a backend, a panel and three mobile apps, but the cycle didn’t run from end to end, and parts such as the centre’s receipts hadn’t been built.',
    ),
    solution: l(
      'بک‌اند Django و پنل React را تحویل گرفتم و کامل کردم: انتخاب خودکار رانندهٔ همان منطقه، قیمت پلکانی بر اساس وزن، حساب دقیق کیف پول، رسید مرکز و ثبت درخواست تلفنی. اپلیکیشن‌های موبایل کار توسعه‌دهندهٔ قبلی است.',
      'I took over the Django backend and React panel and completed them: automatic choice of the zone’s driver, price tiers by weight, accurate wallet accounting, centre receipts and phone-in requests. The mobile apps are the previous developer’s work.',
    ),
    facts: [
      { value: l('خودکار', 'Automatic'), label: l('انتخاب راننده بر اساس منطقه', 'Driver chosen by zone') },
      { value: l('پلکانی', 'Tiered'), label: l('قیمت هر کالا بر اساس وزن', 'Pricing by weight for each material') },
      { value: l('یک پنل', 'One panel'), label: l('برای درخواست، انبار، فروشگاه و قرعه‌کشی', 'For requests, the centre, shop and lottery') },
    ],
    features: [
      { icon: 'calendar', title: l('درخواست جمع‌آوری', 'Pickup requests'), text: l('با انتخاب روز و ساعت؛ درخواست تلفنی را هم اپراتور ثبت می‌کند.', 'With a day and time slot; operators can also enter requests made by phone.') },
      { icon: 'users', title: l('منطقه و راننده', 'Zones and drivers'), text: l('هر درخواست خودکار به رانندهٔ همان منطقه می‌رسد.', 'Each request goes straight to that zone’s driver.') },
      { icon: 'wallet', title: l('کیف پول', 'Wallet'), text: l('بعد از توزین، مبلغ بر اساس وزن و نوع پسماند حساب می‌شود.', 'After weighing, the amount is worked out from the weight and type of waste.') },
      { icon: 'box', title: l('رسید مرکز', 'Centre receipts'), text: l('بار تحویلی راننده با وزن ثبت‌شده مقایسه و کسری مشخص می‌شود.', 'The load a driver hands in is compared with the recorded weight, and shortfalls show up.') },
      { icon: 'trophy', title: l('قرعه‌کشی و امتیاز', 'Lottery and points'), text: l('برای تشویق مشتری‌ها به بازیافت منظم.', 'To encourage customers to recycle regularly.') },
      { icon: 'sms', title: l('پیامک', 'SMS'), text: l('کد ورود و خبر هر مرحله برای مشتری و راننده.', 'Sign-in codes and updates for customers and drivers.') },
    ],
    screens: [
      { src: w('zistino-requests'), caption: l('درخواست‌های جمع‌آوری (دادهٔ نمونه)', 'Pickup requests (sample data)'), device: 'desktop' },
      { src: w('zistino-m-requests'), caption: l('پنل روی گوشی', 'The panel on a phone'), device: 'phone' },
      { src: w('zistino-receipts'), caption: l('رسید مرکز بازیافت', 'Recycling centre receipts'), device: 'desktop' },
      { src: w('zistino-prices'), caption: l('کالاها و قیمت‌ها', 'Materials and prices'), device: 'desktop' },
    ],
    stack: ['Django', 'Django REST Framework', 'PostgreSQL', 'React', 'TypeScript', 'Ant Design', l('پیامک ایرانی', 'Iranian SMS gateway')],
    role: l('تکمیل بک‌اند و پنل مدیریت (بدون اپلیکیشن‌های موبایل)', 'Completing the backend and admin panel (not the mobile apps)'),
  },
  {
    slug: 'superapp',
    name: l('سوپراپ میلیونر', 'Millionaire Super App'),
    client: l('هلدینگ نرم‌افزاری میلیونر', 'Millionaire Software Holding'),
    categories: ['site', 'app'],
    kind: l('پورتال + اپلیکیشن قابل نصب', 'Portal + installable app'),
    pitch: l(
      'یک اپلیکیشن برای پنج محصول یک هلدینگ؛ جست‌وجو، پشتیبانی و تعرفه‌ها در یک جا.',
      'One app for a holding company’s five products — search, support and pricing, all in one place.',
    ),
    year: l('۱۴۰۵', '2026'),
    logo: 'logos/millionaire.svg',
    color: '#980000',
    tint: '#F7EEEE',
    link: { href: 'https://app.softmiliac.com', label: 'app.softmiliac.com' },
    cover: { desktop: w('superapp-home'), phone: w('superapp-m') },
    summary: l(
      'هلدینگ میلیونر پنج محصول با سایت‌ها و دامنه‌های جدا داشت. یک پورتال قابل نصب ساختم که مشتری از همان‌جا به پنل، پشتیبانی و تعرفهٔ هر محصول برسد.',
      'Millionaire Holding had five products, each with its own website and domain. I built an installable portal where customers reach every product’s panel, support and pricing from one place.',
    ),
    problem: l(
      'مشتری برای رسیدن به پنل یا پشتیبانی هر محصول باید بین چند سایت مختلف می‌گشت.',
      'To reach a product’s panel or support, customers had to hunt around several different websites.',
    ),
    solution: l(
      'یک لانچر ساده با جست‌وجوی سریع، صفحهٔ اختصاصی هر محصول و پنل مدیریت محتوا تا تیم خودش تعرفه‌ها و بنرهای تبلیغاتی را بدون برنامه‌نویس عوض کند.',
      'A simple launcher with quick search, a page for each product, and a content panel so the team can change pricing and promo banners themselves, without a developer.',
    ),
    facts: [
      { value: l('۵ محصول', '5 products'), label: l('در یک اپلیکیشن', 'In one app') },
      { value: l('PWA', 'PWA'), label: l('نصب روی گوشی و کامپیوتر', 'Installs on phones and computers') },
      { value: l('CMS', 'CMS'), label: l('مدیریت محتوا بدون برنامه‌نویس', 'Content editing without a developer') },
    ],
    features: [
      {
        icon: 'search',
        title: l('لانچر جست‌وجومحور', 'Search-first launcher'),
        text: l('مشتری اسم محصول یا کارش را تایپ می‌کند و مستقیم می‌رسد.', 'Customers type a product name or what they need, and land right there.'),
      },
      {
        icon: 'phone',
        title: l('نصب مثل اپلیکیشن', 'Installs like an app'),
        text: l('روی گوشی و کامپیوتر نصب می‌شود؛ با حالت روشن و تیره.', 'Installs on phones and computers, with light and dark modes.'),
      },
      {
        icon: 'chat',
        title: l('درخواست مشاوره', 'Consultation requests'),
        text: l(
          'فرم مشاوره با پنل پیگیری، جست‌وجو و خروجی اکسل برای تیم فروش.',
          'A consultation form with a follow-up panel, search and Excel export for the sales team.',
        ),
      },
      {
        icon: 'pen',
        title: l('مدیریت محتوا', 'Content management'),
        text: l(
          'تعرفه‌ها و بنرهای زمان‌دار با پیش‌نمایش زنده، بدون نیاز به برنامه‌نویس.',
          'Pricing and scheduled banners with a live preview, no developer needed.',
        ),
      },
      {
        icon: 'chart',
        title: l('آمار بازدید', 'Visit stats'),
        text: l('نمودار ۳۰ روزه و گزارش ورودها.', 'A 30-day chart and a log of sign-ins.'),
      },
      {
        icon: 'shield',
        title: l('امن و سبک', 'Secure and light'),
        text: l('ورود مدیر محدودشده و راه‌اندازی با Docker.', 'Locked-down admin sign-in, deployed with Docker.'),
      },
    ],
    screens: [
      { src: w('superapp-home'), caption: l('صفحهٔ اصلی پورتال', 'The portal’s home page'), device: 'desktop' },
      { src: w('superapp-m'), caption: l('نسخهٔ موبایل', 'Mobile version'), device: 'phone' },
    ],
    stack: ['Next.js', 'React', 'TypeScript', 'Tailwind', 'SQLite', 'Docker'],
    role: l('طراحی و برنامه‌نویسی کامل، پنل مدیریت و راه‌اندازی', 'All the design and programming, the admin panel and deployment'),
  },
  {
    slug: 'covid',
    name: l('پیش‌بینی بار بیمارستان در کرونا', 'COVID-19 Hospital Forecasting'),
    client: l('پژوهش دانشگاهی', 'Academic research'),
    categories: ['bot'],
    kind: l('مقالهٔ علمی + کد متن‌باز', 'Published paper + open-source code'),
    pitch: l(
      'مدلی عصبی‌فازی که از روی هشت شاخص روزانه، نرخ بستری و مرگ‌ومیر را پیش‌بینی می‌کند؛ منتشرشده در یک ژورنال Springer.',
      'A neuro-fuzzy model that forecasts hospitalisation and death rates from eight daily indicators, published in a Springer journal.',
    ),
    year: l('۱۴۰۴', '2025'),
    logo: 'logos/covid.svg',
    color: '#0A6A73',
    tint: '#E3F3F4',
    link: { href: 'https://doi.org/10.1007/s41060-025-00813-z', label: 'doi.org/10.1007/s41060-025-00813-z', text: l('خواندن مقاله', 'Read the paper') },
    cover: { desktop: w('covid-paper') },
    summary: l(
      'دو پژوهش دربارهٔ پیش‌بینی نیاز به بیمارستان در همه‌گیری کرونا. اولی در International Journal of Data Science and Analytics منتشر شده و دومی، مقایسهٔ نُه مدل پیش‌بینی، در حال داوری است.',
      'Two studies on forecasting hospital demand during the COVID-19 pandemic. The first is published in the International Journal of Data Science and Analytics; the second, a comparison of nine forecasting models, is under review.',
    ),
    problem: l(
      'بیمارستان‌ها باید پیش از رسیدن موج بیماری بدانند چقدر تخت و نیرو لازم دارند، اما آب‌وهوا، سفر، واکسن و رفتار مردم هم‌زمان روی نتیجه اثر می‌گذارند.',
      'Hospitals need to know how many beds and staff they’ll need before a wave arrives, but weather, travel, vaccination and people’s behaviour all affect the outcome at once.',
    ),
    solution: l(
      'یک مدل ANFIS با هشت شاخص روزانه آموزش داده شد و با تحلیل حساسیت مشخص شد مدل به هر شاخص چقدر تکیه دارد. در پژوهش دوم، نُه مدل کلاسیک، درختی و یادگیری عمیق با یک روش یکسان مقایسه شدند.',
      'An ANFIS model was trained on eight daily indicators, and a sensitivity analysis showed how much it relies on each one. The second study compares nine classical, tree-based and deep-learning models under one shared protocol.',
    ),
    facts: [
      { value: l('۸ شاخص', '8 indicators'), label: l('آب‌وهوا، سفر، واکسن، ابتلا و پروتکل‌ها', 'Weather, travel, vaccination, infection and protocols') },
      { value: l('۱۰۱۰ روز', '1,010 days'), label: l('دادهٔ ملی (محرمانه)', 'Of national data (confidential)') },
      { value: l('۹ مدل', '9 models'), label: l('در مقایسهٔ پژوهش دوم', 'Compared in the second study') },
    ],
    features: [
      { icon: 'sparkle', title: l('مدل عصبی‌فازی', 'Neuro-fuzzy model'), text: l('ترکیب شبکهٔ عصبی با قاعده‌های فازی برای پیش‌بینی بستری و مرگ‌ومیر.', 'A neural network combined with fuzzy rules to forecast hospitalisations and deaths.') },
      { icon: 'filter', title: l('تحلیل حساسیت', 'Sensitivity analysis'), text: l('نشان می‌دهد مدل به هر شاخص چقدر وابسته است، نه اینکه آن شاخص علت بیماری است.', 'Shows how much the model depends on each indicator, not that the indicator is a cause.') },
      { icon: 'chart', title: l('مقایسهٔ منصفانه', 'A fair comparison'), text: l('همهٔ مدل‌ها با تقسیم زمانی یکسان و بدون نگاه به آینده سنجیده می‌شوند.', 'Every model is tested on the same split in time, with no look-ahead.') },
      { icon: 'code', title: l('کد متن‌باز', 'Open-source code'), text: l('پیاده‌سازی مستقل با دادهٔ ساختگی در گیتهاب؛ عددهای مقاله از دادهٔ محرمانه آمده‌اند.', 'An independent implementation on GitHub with synthetic data; the paper’s numbers come from the confidential data.') },
    ],
    screens: [
      { src: w('covid-paper'), caption: l('مقالهٔ منتشرشده و ساختار مدل', 'The published paper and the model’s structure'), device: 'desktop' },
      { src: w('covid-benchmark'), caption: l('نُه مدل پژوهش دوم', 'The nine models in the second study'), device: 'desktop' },
    ],
    stack: ['Python', 'PyTorch', 'scikit-learn', 'XGBoost', 'LightGBM', 'statsmodels'],
    role: l('پژوهشگر و نویسندهٔ اول مقاله', 'Researcher and first author'),
  },
];
