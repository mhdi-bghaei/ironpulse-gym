export interface NavLink {
  href: string;
  label: string;
}

export interface WhyUsItem {
  id: string;
  title: string;
  description: string;
  metric: string;
  metricLabel: string;
  badge: string;
}

export interface ProgramItem {
  slug: string;
  title: string;
  category: "muscle" | "fatloss" | "coaching" | "functional";
  categoryLabel: string;
  level: string;
  duration: string;
  daysPerWeek: string;
  shortDesc: string;
  fullDesc: string;
  image: string;
  highlights: string[];
  focusAreas: string[];
}

export interface TrainerItem {
  id: string;
  name: string;
  role: string;
  experience: string;
  specialty: string;
  bio: string;
  certifications: string[];
  image: string;
}

export interface PricingPlan {
  id: "basic" | "pro" | "vip";
  name: string;
  sessionsLabel: string;
  monthlyPrice: number;
  quarterlyPrice: number; // قیمت ماهانه هنگام پرداخت ۳ ماهه (با تخفیف)
  featured?: boolean;
  badge?: string;
  summary: string;
  features: string[];
}

export interface ResultItem {
  id: string;
  name: string;
  age: number;
  duration: string;
  statChange: string;
  program: string;
  quote: string;
}

export interface AmenityItem {
  title: string;
  description: string;
  tag: string;
}

export interface MealTip {
  title: string;
  summary: string;
  metric: string;
}

export interface MealPlanSample {
  title: string;
  goal: "cut" | "bulk" | "maintain";
  goalLabel: string;
  calories: string;
  protein: string;
  carbs: string;
  fats: string;
  timing: string;
  ingredients: string[];
}

export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "خانه" },
  { href: "/about", label: "درباره باشگاه" },
  { href: "/programs", label: "برنامه‌ها" },
  { href: "/nutrition", label: "تغذیه" },
  { href: "/portal-demo", label: "دموی پنل" },
];

export const HERO_STATS = [
  { value: "۲,۴۰۰+", label: "ورزشکار فعال" },
  { value: "۸+", label: "سال سابقه تخصصی" },
  { value: "۴.۹", label: "رضایت اعضا از ۵" },
];

export const WHY_US_ITEMS: WhyUsItem[] = [
  {
    id: "equipment",
    title: "تجهیزات مدرن و استاندارد",
    description:
      "بیش از ۴۵ دستگاه بدنسازی و هوازی روز با ارگونومی استاندارد، دمبل‌های کامل از ۲ تا ۶۰ کیلوگرم و فضای تمرین بدون صف حتی در ساعت‌های اوج.",
    metric: "۴۵+",
    metricLabel: "دستگاه تخصصی",
    badge: "سالن اصلی ۱۲۰۰ متری",
  },
  {
    id: "coaches",
    title: "مربیان مجرب و باسابقه",
    description:
      "طراحی برنامه تمرینی کاملاً اختصاصی بر اساس آنالیز ترکیب بدنی (InBody)، سابقه آسیب‌دیدگی و هدف دقیق شما همراه با اصلاح فرم حین تمرین.",
    metric: "۱۲",
    metricLabel: "مربی دارای مدرک",
    badge: "پایش هفتگی پیشرفت",
  },
  {
    id: "nutrition",
    title: "تغذیه علمی و بوفه ورزشی",
    description:
      "برنامه غذایی متناسب با سفره ایرانی، محاسبه دقیق کالری و ماکروها و دسترسی به شیک‌های پروتئینی و وعده‌های رژیمی تازه در بوفه باشگاه.",
    metric: "۱۰۰٪",
    metricLabel: "برنامه شخصی‌سازی‌شده",
    badge: "هماهنگ با رژیم ایرانی",
  },
  {
    id: "portal",
    title: "پنل هوشمند پیگیری جلسات",
    description:
      "مشاهده لحظه‌ای تعداد جلسات باقی‌مانده، تاریخ انقضای اشتراک، کارت ورود QR و چک‌لیست برنامه تمرینی روزانه بدون نیاز به پرس‌وجو از پذیرش.",
    metric: "۲۴/۷",
    metricLabel: "دسترسی از موبایل",
    badge: "هشدار خودکار تمدید",
  },
];

export const TRAINING_PROGRAMS: ProgramItem[] = [
  {
    slug: "bodybuilding-hypertrophy",
    title: "بدنسازی و هایپرتروفی",
    category: "muscle",
    categoryLabel: "عضله‌سازی",
    level: "مبتدی تا حرفه‌ای",
    duration: "۶۰ تا ۷۵ دقیقه",
    daysPerWeek: "۴ یا ۵ روز در هفته",
    shortDesc: "افزایش حجم عضلانی و قدرت پایه با سیستم‌های پیشرفته اضافه بار.",
    fullDesc:
      "این برنامه برای افزایش حجم خشک، تقارن عضلانی و بهبود رکورد در حرکات پایه طراحی شده است. تقسیم‌بندی روزها بر اساس توان ریکاوری هر ورزشکار تنظیم می‌شود.",
    image: "/images/program-bodybuilding.webp",
    highlights: [
      "ثبت رکورد و پیشرفت هفتگی وزنه‌ها",
      "آموزش تکنیک‌های تنش مکانیکی و دامنه کامل",
      "چک‌لیست ریکاوری و خواب بین جلسات",
    ],
    focusAreas: ["سینه و سرشانه", "زیربغل و پشت", "پا و همسترینگ", "بازو و هسته مرکزی"],
  },
  {
    slug: "hiit-fat-loss",
    title: "چربی‌سوزی و هوازی HIIT",
    category: "fatloss",
    categoryLabel: "چربی‌سوزی",
    level: "همه سطوح",
    duration: "۴۵ تا ۵۵ دقیقه",
    daysPerWeek: "۳ تا ۵ روز در هفته",
    shortDesc: "تمرینات اینتروال پرفشار با بتل‌روپ و کتل‌بل برای حداکثر کالری‌سوزی.",
    fullDesc:
      "ترکیب هوشمندانه‌ای از تمرینات مقاومتی دایره‌ای و اینتروال پرشدت که متابولیسم را تا ساعت‌ها پس از خروج از باشگاه بالا نگه می‌دارد و به حفظ بافت عضلانی کمک می‌کند.",
    image: "/images/program-cardio.webp",
    highlights: [
      "اثر پس‌سوزی بالا (EPOC) بعد از تمرین",
      "مدیریت ضربان قلب و بهبود استقامت قلبی",
      "حفظ توده عضلانی در دوران کات",
    ],
    focusAreas: ["بتل‌روپ", "استقامت قلبی", "کاهش سایز شکم", "چابکی"],
  },
  {
    slug: "vip-personal-coaching",
    title: "مربی خصوصی (VIP)",
    category: "coaching",
    categoryLabel: "خصوصی",
    level: "شخصی‌سازی کامل",
    duration: "۶۰ دقیقه اختصاصی",
    daysPerWeek: "۳ تا ۵ جلسه در هفته",
    shortDesc: "حضور مداوم مربی کنار شما از لحظه گرم‌کردن تا آخرین ست تمرین.",
    fullDesc:
      "مناسب ورزشکارانی که زمان محدودی دارند یا می‌خواهند با صفر کردن ریسک آسیب‌دیدگی و بیشترین بازدهی به فرم ایده‌آل خود برسند. شامل پایش تغذیه هفتگی است.",
    image: "/images/program-coaching.webp",
    highlights: [
      "اصلاح فرم لحظه‌به‌لحظه در تمام ست‌ها",
      "تنظیم زمان جلسه متناسب با برنامه کاری",
      "آنالیز ترکیب بدنی ماهانه و پشتیبانی پیام‌رسان",
    ],
    focusAreas: ["اصلاح فرم", "پایش تغذیه", "کاهش چربی سریع", "آماده‌سازی مسابقه‌ای"],
  },
  {
    slug: "functional-corrective",
    title: "فانکشنال و حرکات اصلاحی",
    category: "functional",
    categoryLabel: "اصلاحی",
    level: "مبتدی و متوسط",
    duration: "۵۰ تا ۶۰ دقیقه",
    daysPerWeek: "۳ روز در هفته",
    shortDesc: "افزایش قدرت کاربردی، بهبود تعادل و رفع ناهنجاری‌های نشیمن طولانی.",
    fullDesc:
      "ایده‌آل برای برنامه‌نویسان، کارمندان و ورزشکارانی که با قوز پشتی، ضعف عضلات عمقی یا محدودیت حرکتی شانه و لگن روبه‌رو هستند.",
    image: "/images/program-functional.webp",
    highlights: [
      "تقویت عضلات کور (Core) و پایداری ستون فقرات",
      "کار با کتل‌بل، TRX و تمرینات وزن بدن",
      "افزایش دامنه حرکتی مفاصل و کاهش کمردرد",
    ],
    focusAreas: ["ثبات مرکزی", "رفع قوز و گودی کمر", "کتل‌بل", "انعطاف و تعادل"],
  },
];

export const TRAINERS: TrainerItem[] = [
  {
    id: "kazemi",
    name: "امیرحسین کاظمی",
    role: "سرمربی بدنسازی و هایپرتروفی",
    experience: "۱۱ سال سابقه",
    specialty: "حجم خشک و آماده سازی فیزیک",
    bio: "فارغ‌التحصیل فیزیولوژی ورزشی و مربی رسمی فدراسیون با سابقه هدایت بیش از ۴۰۰ ورزشکار در مسیر عضله‌سازی اصولی.",
    certifications: ["مربیگری درجه ۱ فدراسیون", "کارشناسی ارشد فیزیولوژی ورزش"],
    image: "/images/trainer-1.webp",
  },
  {
    id: "rahimi",
    name: "مانی رحیمی",
    role: "مربی قدرتی و استقامتی",
    experience: "۷ سال سابقه",
    specialty: "چربی‌سوزی HIIT و فانکشنال",
    bio: "متخصص تمرینات عملکردی، کار با کتل‌بل و طراحی برنامه‌های کاهش وزن پایدار بدون افت انرژی روزانه.",
    certifications: ["مربی تخصصی فانکشنال و TRX", "مدرک امداد و اصلاح فرم حرکتی"],
    image: "/images/trainer-2.webp",
  },
  {
    id: "sharifi",
    name: "سپهر شریفی",
    role: "مشاور تغذیه و فیتنس",
    experience: "۸ سال سابقه",
    specialty: "رژیم ورزشی ایرانی و ریکاوری",
    bio: "متمرکز بر تنظیم کالری و درشت‌مغذی‌ها با غذاهای در دسترس روزمره و کنترل اصولی مکمل‌های ورزشی.",
    certifications: ["گواهینامه تغذیه ورزشی", "تحلیل‌گر آنالیز ترکیب بدنی InBody"],
    image: "/images/trainer-3.webp",
  },
];

export const PRICING_PLANS: PricingPlan[] = [
  {
    id: "basic",
    name: "پلن پایه",
    sessionsLabel: "۱۲ جلسه در ماه (۳ روز در هفته)",
    monthlyPrice: 1850000,
    quarterlyPrice: 1570000,
    summary: "مناسب شروع منظم یا ترکیب بدنسازی با سایر ورزش‌ها.",
    features: [
      "استفاده آزاد از سالن بدنسازی و هوازی",
      "کمد اختصاصی هوشمند و دوش آب گرم",
      "دسترسی به پنل نمایش جلسات باقی‌مانده",
      "۱ جلسه آشنایی اولیه با دستگاه‌ها",
    ],
  },
  {
    id: "pro",
    name: "پلن حرفه‌ای",
    sessionsLabel: "۱۶ جلسه + برنامه اختصاصی",
    monthlyPrice: 2650000,
    quarterlyPrice: 2250000,
    featured: true,
    badge: "محبوب‌ترین انتخاب",
    summary: "بهترین تعادل بین نتیجه سریع، برنامه علمی و هزینه.",
    features: [
      "تمام امکانات پلن پایه",
      "برنامه تمرینی اختصاصی ماهانه",
      "۱ نوبت آنالیز ترکیب بدنی (InBody)",
      "امکان فریز (مرخصی) اشتراک تا ۵ روز در ماه",
      "پشتیبانی آنلاین مربی سالن",
    ],
  },
  {
    id: "vip",
    name: "پلن VIP اختصاصی",
    sessionsLabel: "۲۶ جلسه + مربی خصوصی",
    monthlyPrice: 4900000,
    quarterlyPrice: 4160000,
    summary: "برای حداکثر نتیجه با نظارت مستقیم مربی در تمام جلسات.",
    features: [
      "۱۲ جلسه تمرینی با مربی خصوصی در کنار تردد آزاد",
      "برنامه تغذیه و تمرین کاملاً شخصی‌سازی‌شده",
      "۲ نوبت آنالیز بدنی و پایش دور عضلات",
      "۱۰٪ تخفیف دائمی در بوفه ورزشی",
      "اولویت در رزرو ساعت تمرین و کمد ثابت",
    ],
  },
];

export const TRANSFORMATION_RESULTS: ResultItem[] = [
  {
    id: "r1",
    name: "دانیال مرادی",
    age: 27,
    duration: "۱۶ هفته",
    statChange: "۱۲- کیلو چربی",
    program: "چربی‌سوزی HIIT + تغذیه",
    quote:
      "قبلاً همیشه وسط ماه انگیزه‌م رو از دست می‌دادم. وقتی تعداد جلسات باقی‌مانده و برنامه غذایی رو همیشه داخل گوشی می‌دیدم، نظمم کاملاً عوض شد.",
  },
  {
    id: "r2",
    name: "علیرضا رضایی",
    age: 31,
    duration: "۲۰ هفته",
    statChange: "۶+ کیلو عضله",
    program: "هایپرتروفی + مربی خصوصی",
    quote:
      "تجهیزات باکیفیت و اصلاح فرم دقیق آقای کاظمی باعث شد بدون درد شانه و مچ، بعد از سال‌ها دوباره رکوردهای پرس و اسکواتم بالا بره.",
  },
  {
    id: "r3",
    name: "کسری توکلی",
    age: 24,
    duration: "۱۲ هفته",
    statChange: "۹- سانت دور کمر",
    program: "فانکشنال + رژیم ایرانی",
    quote:
      "بهترین بخشش این بود که رژیمم برنج و مرغ و تخم‌مرغ خودمون بود؛ نه غذای عجیب‌غریب و گرون. کمردرد ناشی از کار پشت میز هم کامل برطرف شد.",
  },
];

export const GYM_AMENITIES: AmenityItem[] = [
  {
    title: "رختکن هوشمند و دوش اختصاصی",
    description: "کمدهای قفل الکترونیکی، تهویه مستقل، سشوار و محیط کاملاً بهداشتی و ضدعفونی‌شده.",
    tag: "رفاهی",
  },
  {
    title: "بوفه پروتئینی و کافه سلامت",
    description: "سرو شیک پروتئین، قهوه اسپرسو پیش از تمرین، تخم‌مرغ آب‌پز و باکس غذای رژیمی تازه.",
    tag: "تغذیه",
  },
  {
    title: "تهویه مطبوع و نورپردازی حرفه‌ای",
    description: "سیستم هواساز صنعتی با گردش هوای دائمی و نورپردازی مدرن برای تمرکز بیشتر در تمرین.",
    tag: "محیط",
  },
  {
    title: "آنالیز ترکیب بدنی (InBody)",
    description: "اندازه‌گیری دقیق درصد چربی، توده عضلانی، آب بدن و نرخ متابولیسم پایه پیش از شروع برنامه.",
    tag: "تخصصی",
  },
  {
    title: "دستگاه‌های هوازی و چمن فانکشنال",
    description: "تردمیل، الپتیکال، روئینگ، کتل‌بل و فضای اختصاصی برای تمرینات انفجاری و بتل‌روپ.",
    tag: "تجهیزات",
  },
  {
    title: "پارکینگ آسان و دسترسی سریع",
    description: "دسترسی راحت از بزرگراه نیایش و یادگار با فضای پارک مناسب برای مراجعین باشگاه.",
    tag: "دسترسی",
  },
];

export const NUTRITION_TIPS: MealTip[] = [
  {
    title: "پروتئین کافی در هر وعده",
    summary: "تقسیم پروتئین روزانه بین ۳ تا ۴ وعده (سینه مرغ، تخم‌مرغ، ماهی، لبنیات کم‌چرب) ریکاوری را به اوج می‌رساند.",
    metric: "۱.۶ تا ۲.۲ گرم / کیلو",
  },
  {
    title: "هیدراتاسیون هدفمند",
    summary: "کم‌آبی حتی به میزان ۲ درصد می‌تواند توان و تمرکز شما در ست‌های سنگین را به‌طور محسوسی کاهش دهد.",
    metric: "۳ تا ۴ لیتر در روز",
  },
  {
    title: "کربوهیدرات هوشمند پیرامون تمرین",
    summary: "قرار دادن برنج، سیب‌زمینی یا جو دوسر ۹۰ دقیقه قبل تمرین، انرژی پایداری برای ست‌های سنگین فراهم می‌کند.",
    metric: "۹۰ دقیقه قبل تمرین",
  },
  {
    title: "خواب عمیق برای عضله‌سازی",
    summary: "ترشح هورمون رشد و ترمیم فیبرهای عضلانی عمدتاً در خواب عمیق شبانه انجام می‌شود، نه داخل باشگاه.",
    metric: "۷ تا ۸ ساعت شبانه",
  },
];

export const NUTRITION_MEALS: MealPlanSample[] = [
  {
    title: "چلو سینه مرغ گریل و سبزیجات",
    goal: "maintain",
    goalLabel: "حفظ فرم / ورزشکاران",
    calories: "۶۲۰ کیلوکالری",
    protein: "۵۲ گرم",
    carbs: "۶۴ گرم",
    fats: "۱۶ گرم",
    timing: "ناهار یا وعده بعد از تمرین",
    ingredients: [
      "۱۸۰ گرم سینه مرغ گریل‌شده با زعفران و رزماری",
      "۱ پیمانه برنج کته کم‌روغن یا زعفرانی",
      "بروکلی بخارپز، گوجه‌گیلاسی و لیموترش تازه",
      "۵۰ گرم آووکادو یا ۱ قاشق روغن زیتون بکر",
    ],
  },
  {
    title: "املت سفیده و جو دوسر انرژی‌زا",
    goal: "cut",
    goalLabel: "دوره چربی‌سوزی",
    calories: "۳۸۰ کیلوکالری",
    protein: "۳۴ گرم",
    carbs: "۳۶ گرم",
    fats: "۱۰ گرم",
    timing: "صبحانه قبل از تمرین صبح",
    ingredients: [
      "۵ سفیده تخم‌مرغ + ۱ تخم‌مرغ کامل",
      "۴۰ گرم جو دوسر پرک یا ۲ برش نان جو",
      "اسفناج، قارچ و ادویه دلخواه",
      "۱ فنجان قهوه سیاه بدون شکر",
    ],
  },
  {
    title: "کاسه عضله‌سازی گوشت و سیب‌زمینی",
    goal: "bulk",
    goalLabel: "دوره حجم خشک",
    calories: "۷۸۰ کیلوکالری",
    protein: "۵۴ گرم",
    carbs: "۸۸ گرم",
    fats: "۲۲ گرم",
    timing: "وعده اصلی بعد از تمرین سنگین",
    ingredients: [
      "۲۰۰ گرم فیله گوساله یا راسته گریل‌شده",
      "۲۸۰ گرم سیب‌زمینی تنوری با آویشن",
      "سالاد فصل با سس ماست یونانی",
      "مغز گردو یا بادام درختی خردشده",
    ],
  },
];

export const PORTAL_MOCK_MEMBER = {
  fullName: "مهدی کریمی",
  memberCode: "IP-403-1182",
  planName: "پلن حرفه‌ای — ۱۶ جلسه",
  totalSessions: 16,
  usedSessions: 7,
  remainingSessions: 9,
  startDate: "۱۴۰۵/۰۹/۰۵",
  expiryDate: "۱۴۰۵/۱۰/۰۵",
  daysLeft: 10,
  freezeDaysLeft: 5,
  coachName: "امیرحسین کاظمی",
  weightHistory: [
    { week: "هفته ۱", weight: 88.4 },
    { week: "هفته ۲", weight: 87.6 },
    { week: "هفته ۳", weight: 86.9 },
    { week: "هفته ۴", weight: 86.1 },
    { week: "هفته ۵", weight: 85.2 },
    { week: "هفته ۶", weight: 84.5 },
  ],
  recentAttendance: [
    { date: "۱۴۰۵/۰۹/۲۳", day: "دوشنبه", time: "۱۸:۱۰", workout: "سینه و جلو بازو" },
    { date: "۱۴۰۵/۰۹/۲۱", day: "شنبه", time: "۱۷:۴۵", workout: "زیربغل و پشت بازو" },
    { date: "۱۴۰۵/۰۹/۱۹", day: "پنج‌شنبه", time: "۱۹:۰۰", workout: "پا و شکم" },
    { date: "۱۴۰۵/۰۹/۱۷", day: "سه‌شنبه", time: "۱۸:۲۰", workout: "سرشانه و هوازی HIIT" },
  ],
  todayWorkout: [
    { id: "ex1", name: "پرس سینه هالتر", sets: "۴ ست × ۸ تا ۱۰ تکرار", rest: "۹۰ ثانیه" },
    { id: "ex2", name: "بالاسینه دمبل شیبدار", sets: "۴ ست × ۱۰ تکرار", rest: "۷۵ ثانیه" },
    { id: "ex3", name: "کراس‌اور سیم‌کش", sets: "۳ ست × ۱۲ تا ۱۵ تکرار", rest: "۶۰ ثانیه" },
    { id: "ex4", name: "جلوبازو هالتر EZ", sets: "۳ ست × ۱۰ تکرار", rest: "۶۰ ثانیه" },
    { id: "ex5", name: "هوازی تردمیل شیبدار", sets: "۱۵ دقیقه اینتروال", rest: "—" },
  ],
};

export function toPersianDigits(input: string | number): string {
  const persian = ["۰", "۱", "۲", "۳", "۴", "۵", "۶", "۷", "۸", "۹"];
  return String(input).replace(/\d/g, (digit) => persian[Number(digit)]);
}

export function formatToman(amount: number): string {
  return toPersianDigits(amount.toLocaleString("en-US"));
}