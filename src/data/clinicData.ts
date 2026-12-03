export type LanguageCode = 'en' | 'ur' | 'ar';
export type CurrencyCode = 'PKR' | 'USD' | 'GBP' | 'AED';
export type TreatmentCategory =
  | 'all'
  | 'cosmetic'
  | 'orthodontics'
  | 'restorative'
  | 'preventive';

export interface CurrencyConfig {
  code: CurrencyCode;
  symbol: string;
  rateFromPKR: number;
  label: string;
}

export const CURRENCIES: Record<CurrencyCode, CurrencyConfig> = {
  PKR: { code: 'PKR', symbol: 'PKR ₨', rateFromPKR: 1, label: 'PKR ₨' },
  USD: { code: 'USD', symbol: '$', rateFromPKR: 1 / 278, label: 'USD $' },
  GBP: { code: 'GBP', symbol: '£', rateFromPKR: 1 / 352, label: 'GBP £' },
  AED: { code: 'AED', symbol: 'AED ', rateFromPKR: 1 / 75.7, label: 'AED د.إ' },
};

export function formatFee(pkrAmount: number, currency: CurrencyCode): string {
  const cfg = CURRENCIES[currency];
  if (currency === 'PKR') {
    return `PKR ${pkrAmount.toLocaleString('en-PK')}`;
  }
  const converted = Math.max(1, Math.round(pkrAmount * cfg.rateFromPKR));
  return `${cfg.symbol}${converted.toLocaleString('en-US')}`;
}

export const CLINIC_INFO = {
  name: "Lone's Dental Clinic",
  leadDentist: 'Dr. Saira Lone',
  qualifications: 'BDS, Gold Medalist — Punjab Medical College',
  tagline: 'Come for your smile makeover at the best rates.',
  phoneDisplay: '+92 312 1756752',
  phoneRaw: '+923121756752',
  whatsappNumber: '923121756752',
  address:
    'No. 2, Near Babar Chowk Main Rd, Block A, Peoples Colony No. 2, Faisalabad, 38090, Pakistan',
  shortAddress: 'Block A, Peoples Colony No. 2, Near Babar Chowk, Faisalabad',
  plusCode: '93XX+GG Faisalabad, Pakistan',
  coordinates: { lat: 31.3987586, lng: 73.0988147 },
  mapsUrl: 'https://maps.app.goo.gl/3KLRg3X1TLn8C6mS7',
  rating: 4.8,
  reviewCount: 248,
  consultationFeePKR: 500,
  hours: [
    { dayKey: 'sat', hours: '4:00 PM – 9:30 PM', open: true },
    { dayKey: 'sun', hours: '4:00 PM – 9:30 PM', open: true },
    { dayKey: 'mon', hours: '4:00 PM – 9:30 PM', open: true },
    { dayKey: 'tue', hours: '4:00 PM – 9:30 PM', open: true },
    { dayKey: 'wed', hours: '4:00 PM – 9:30 PM', open: true },
    { dayKey: 'thu', hours: '4:00 PM – 9:30 PM', open: true },
    { dayKey: 'fri', hours: 'Closed', open: false },
  ],
};

export interface TreatmentItem {
  id: string;
  category: Exclude<TreatmentCategory, 'all'>;
  image?: string;
  visualType?: 'scaling' | 'rct' | 'pediatric';
  durationMins: string;
  feePKR: number;
  title: Record<LanguageCode, string>;
  summary: Record<LanguageCode, string>;
  highlights: Record<LanguageCode, string[]>;
}

export const TREATMENTS: TreatmentItem[] = [
  {
    id: 'whitening',
    category: 'cosmetic',
    image: '/src/assets/images/smile_makeover_whitening_1796314181513.jpg',
    durationMins: '45 mins',
    feePKR: 15000,
    title: {
      en: 'Teeth Whitening & Smile Makeover',
      ur: 'دانتوں کی صفائی و چمک اور اسمائل میک اوور',
      ar: 'تبييض الأسنان وتجميل الابتسامة',
    },
    summary: {
      en: 'Enamel-safe in-clinic LED whitening, laser composite bonding, and custom porcelain veneers designed for natural brightness.',
      ur: 'اینامل کے لیے محفوظ ایل ای ڈی وائٹننگ، لیزر کمپوزٹ بانڈنگ اور قدرتی مسکراہٹ کے لیے کسٹم وینیرز۔',
      ar: 'تبييض آمن للمينا بتقنية LED، وحشوات تجميلية بالليزر، وعدسات خزفية مصممة لابتسامة طبيعية مشرقة.',
    },
    highlights: {
      en: ['3–5 shades brighter in 1 visit', 'Desensitizing fluoride finish'],
      ur: ['ایک ہی وزٹ میں نمایاں نکھار', 'حساسیت سے محفوظ فلورائیڈ فنش'],
      ar: ['تفتيح 3 إلى 5 درجات في زيارة واحدة', 'حماية للأسنان الحساسة بالفلورايد'],
    },
  },
  {
    id: 'aligners',
    category: 'orthodontics',
    image: '/src/assets/images/clear_aligners_orthodontics_1796314181005.jpg',
    durationMins: '30 mins consult',
    feePKR: 85000,
    title: {
      en: 'Braces & Clear Aligners',
      ur: 'بریسز اور شفاف کلیئر الائنرز',
      ar: 'تقويم الأسنان والمصففات الشفافة',
    },
    summary: {
      en: 'Discreet removable clear aligners alongside ceramic and metal orthodontic braces tailored for teens and adults.',
      ur: 'نوجوانوں اور بڑوں کے لیے آرام دہ شفاف الائنرز، سیرامک اور میٹل بریسز کے مکمل آرتھوڈونٹک علاج۔',
      ar: 'مصففات شفافة قابلة للإزالة وتقويم خزفي ومعدني مخصص للمراهقين والبالغين.',
    },
    highlights: {
      en: ['Digital bite & arch mapping', 'Flexible monthly installment plans'],
      ur: ['ڈیجیٹل جبڑے اور دانتوں کی پیمائش', 'آسان ماہانہ اقساط کی سہولت'],
      ar: ['تخطيط رقمي لإطباق الأسنان', 'خطط دفع شهرية ميسرة'],
    },
  },
  {
    id: 'implants',
    category: 'restorative',
    image: '/src/assets/images/dental_implants_crown_1796314181942.jpg',
    durationMins: '60 mins',
    feePKR: 55000,
    title: {
      en: 'Dental Implants & Zirconia Crowns',
      ur: 'ڈینٹل امپلانٹس اور زرکونیا کراؤنز / برجز',
      ar: 'زراعة الأسنان وتيجان الزيركونيا',
    },
    summary: {
      en: 'Biocompatible titanium implants and metal-free Zirconia or E-max crowns that restore natural chewing strength.',
      ur: 'قدرتی دانتوں جیسی مضبوطی کے لیے ٹائٹینیم امپلانٹس اور میٹل فری زرکونیا و ای میکس کراؤنز۔',
      ar: 'زرعات تيتانيوم متوافقة حيوياً وتيجان زيركونيا وإيماكس خالية من المعادن لاستعادة قوة المضغ الطبيعية.',
    },
    highlights: {
      en: ['Shade-matched ceramic finish', 'Long-term structural stability'],
      ur: ['قدرتی رنگ سے مکمل مطابقت', 'طویل المدت پائیدار مضبوطی'],
      ar: ['تطابق تام مع لون الأسنان الطبيعي', 'ثبات طويل الأمد'],
    },
  },
  {
    id: 'scaling',
    category: 'preventive',
    visualType: 'scaling',
    durationMins: '35 mins',
    feePKR: 4500,
    title: {
      en: 'Scaling & Polishing (Teeth Cleaning)',
      ur: 'اسکیلنگ اینڈ پالشنگ (دانتوں کی مکمل صفائی)',
      ar: 'تنظيف الأسنان وإزالة الجير والتلميع',
    },
    summary: {
      en: 'Gentle ultrasonic removal of plaque, tartar, and coffee or tea stains followed by smooth enamel polishing and gum care.',
      ur: 'الٹراسونک مشین کے ذریعے ٹارٹر، پلاک اور داغ دھبوں کی نرم و محفوظ صفائی اور مسوڑھوں کی حفاظت۔',
      ar: 'إزالة لطيفة للجير والبلاك وتصبغات القهوة والشاي بالموجات فوق الصوتية مع تلميع المينا.',
    },
    highlights: {
      en: ['Ultrasonic vibration, zero enamel wear', 'Prevents gum bleeding & bad breath'],
      ur: ['بغیر درد کے الٹراسونک صفائی', 'مسوڑھوں کی سوجن اور بدبو سے نجات'],
      ar: ['تنظيف لطيف دون خدش المينا', 'يقي من نزيف اللثة ورائحة الفم'],
    },
  },
  {
    id: 'rct',
    category: 'restorative',
    visualType: 'rct',
    durationMins: '45–60 mins',
    feePKR: 12000,
    title: {
      en: 'Painless Root Canal Treatment (RCT)',
      ur: 'بغیر درد کے روٹ کینال علاج (RCT)',
      ar: 'علاج عصب الأسنان بدون ألم',
    },
    summary: {
      en: 'Single- or two-visit rotary endodontic therapy under effective local anesthesia to relieve deep toothache and save natural teeth.',
      ur: 'مؤثر لوکل اینستھیزیا کے ساتھ روٹری روٹ کینال علاج جو دانت کے شدید درد کو ختم کرکے قدرتی دانت کو محفوظ رکھتا ہے۔',
      ar: 'علاج الجذور الدوار تحت تخدير موضعي فعال لتخفيف الألم العميق والحفاظ على السن الطبيعي.',
    },
    highlights: {
      en: ['Apex-locator precision measurement', 'Topical numbing gel before injection'],
      ur: ['ایپکس لوکیٹر سے درست پیمائش', 'انجیکشن سے پہلے سن کرنے والا جیل'],
      ar: ['قياس دقيق لطول الجذر إلكترونياً', 'جل مخدر موضعي قبل الإبرة'],
    },
  },
  {
    id: 'pediatric',
    category: 'preventive',
    visualType: 'pediatric',
    durationMins: '30–45 mins',
    feePKR: 5500,
    title: {
      en: 'Wisdom Tooth & Pediatric Dentistry',
      ur: 'عقل داڑھ کی سرجری اور بچوں کا دانتوں کا علاج',
      ar: 'خلع ضرس العقل وطب أسنان الأطفال',
    },
    summary: {
      en: 'Atraumatic impacted wisdom tooth extractions alongside calm, fear-free cavity fillings and fluoride protection for children.',
      ur: 'عقل داڑھ کا محفوظ نکالنا اور بچوں کے لیے خوف سے پاک ماحول میں فلنگ اور فلورائیڈ حفاظتی علاج۔',
      ar: 'خلع لطيف لضرس العقل المطمور إلى جانب حشوات آمنة وحماية بالفلورايد للأطفال.',
    },
    highlights: {
      en: ['Child-friendly gentle communication', 'Guided post-extraction recovery care'],
      ur: ['بچوں کے لیے دوستانہ اور پرسکون انداز', 'علاج کے بعد مکمل رہنمائی'],
      ar: ['تواصل لطيف مريح للأطفال', 'إرشادات متابعة دقيقة بعد الخلع'],
    },
  },
];

export interface PatientReview {
  id: string;
  author: string;
  initials: string;
  rating: number;
  timeAgo: string;
  treatmentLabel: string;
  text: string;
}

export const GOOGLE_REVIEWS: PatientReview[] = [
  {
    id: 'rev-1',
    author: 'Abeer Fatima',
    initials: 'AF',
    rating: 5,
    timeAgo: '3 months ago',
    treatmentLabel: 'Clear Aligners',
    text: 'I’ve had a really great experience at Lones dental clinic. Everyone is very professional, and welcoming, and the whole process has been smooth and comfortable. I’m currently getting my aligners from here, and I’m really happy with the care and attention I’ve received so far. Everything is explained clearly, and they make sure you feel comfortable throughout the process. Highly recommended!',
  },
  {
    id: 'rev-2',
    author: 'Muhammad Afzal',
    initials: 'MA',
    rating: 5,
    timeAgo: '11 months ago',
    treatmentLabel: 'Laser Fillings & Smile Makeover',
    text: 'I got my laser fillings done at Lones dental clinic and the results are outstanding. I have had other dental experiences too but never had such amazing transformation. My smile is completely transformed, thanks to them! Doctors are highly cooperative and friendly. I didn’t feel a thing! Highly recommended.',
  },
  {
    id: 'rev-3',
    author: 'Yahya',
    initials: 'Y',
    rating: 5,
    timeAgo: '4 months ago',
    treatmentLabel: 'Restorative Care',
    text: 'Outstanding experience from beginning to end. The team was professional and made every visit comfortable. The results were excellent, and I’m extremely satisfied with the treatment and overall service. Highly recommended!',
  },
  {
    id: 'rev-4',
    author: 'Waqas Zahid',
    initials: 'WZ',
    rating: 5,
    timeAgo: '1 month ago',
    treatmentLabel: 'Dental Consultation',
    text: 'Very good dental clinic. Doctors are cooperative and professional, aur staff bhi friendly hai. Overall experience is good.',
  },
];

export interface SmileCase {
  id: string;
  title: Record<LanguageCode, string>;
  beforeLabel: Record<LanguageCode, string>;
  afterLabel: Record<LanguageCode, string>;
  duration: string;
  summary: Record<LanguageCode, string>;
  type: 'whitening' | 'aligners' | 'bonding';
}

export const SMILE_CASES: SmileCase[] = [
  {
    id: 'case-whitening',
    type: 'whitening',
    duration: '1 Session (45 mins)',
    title: {
      en: 'LED Enamel Whitening (Shade B4 → A1)',
      ur: 'ایل ای ڈی دانتوں کی سفیدی (شیڈ B4 سے A1)',
      ar: 'تبييض المينا بتقنية LED (درجة B4 إلى A1)',
    },
    beforeLabel: { en: 'Before · Shade B4', ur: 'علاج سے پہلے', ar: 'قبل العلاج' },
    afterLabel: { en: 'After · Natural A1', ur: 'علاج کے بعد', ar: 'بعد العلاج' },
    summary: {
      en: 'Removed years of tea and coffee staining in one comfortable appointment with zero post-visit sensitivity.',
      ur: 'ایک ہی نشست میں چائے اور کافی کے پرانے داغ ختم کرکے قدرتی چمکدار مسکراہٹ حاصل کی گئی۔',
      ar: 'إزالة تصبغات الشاي والقهوة في جلسة واحدة مريحة دون حساسية بعد الزيارة.',
    },
  },
  {
    id: 'case-aligners',
    type: 'aligners',
    duration: '7 Months · Clear Trays',
    title: {
      en: 'Upper Arch Crowding Correction',
      ur: 'اوپری دانتوں کی ترتیب اور الائنرز علاج',
      ar: 'تصحيح ازدحام الفك العلوي بالمصففات الشفافة',
    },
    beforeLabel: { en: 'Before · Anterior Crowding', ur: 'علاج سے پہلے', ar: 'قبل العلاج' },
    afterLabel: { en: 'After · Aligned Arch', ur: 'علاج کے بعد', ar: 'بعد العلاج' },
    summary: {
      en: 'Gradual clear aligner progression resolved midline rotation and improved bite symmetry without metal brackets.',
      ur: 'میٹل بریسز کے بغیر شفاف الائنرز کے ذریعے دانتوں کی سیدھ اور مسکراہٹ کا توازن بحال کیا گیا۔',
      ar: 'تصحيح تراكب الأسنان الأمامية واستعادة تناسق الإطباق تدريجياً دون تقويم معدني.',
    },
  },
  {
    id: 'case-bonding',
    type: 'bonding',
    duration: '1 Visit (50 mins)',
    title: {
      en: 'Laser Composite Edge Restoration',
      ur: 'لیزر کمپوزٹ بانڈنگ سے دانت کی مرمت',
      ar: 'ترميم حواف الأسنان بالليزر والكمبوزت',
    },
    beforeLabel: { en: 'Before · Chipped Incisals', ur: 'علاج سے پہلے', ar: 'قبل العلاج' },
    afterLabel: { en: 'After · Seamless Polish', ur: 'علاج کے بعد', ar: 'بعد العلاج' },
    summary: {
      en: 'Micro-layered composite resin matched natural translucency to close spacing and repair worn incisal edges.',
      ur: 'دانتوں کے درمیان فاصلہ اور ٹوٹے ہوئے کنارے قدرتی رنگ کی لیزر فلنگ سے مکمل طور پر درست کیے گئے۔',
      ar: 'إغلاق الفراغات وإصلاح الحواف المتآكلة بطبقات كمبوزت متطابقة مع شفافية السن الطبيعي.',
    },
  },
];

export const UI_COPY: Record<
  LanguageCode,
  {
    nav: {
      treatments: string;
      specialists: string;
      gallery: string;
      reviews: string;
      contact: string;
      bookCta: string;
    };
    prefs: {
      themeLight: string;
      themeDark: string;
      language: string;
      currency: string;
      callNow: string;
      whatsappQuick: string;
    };
    hero: {
      trustLine: string;
      headline: string;
      subheadline: string;
      primaryCta: string;
      secondaryCta: string;
      statConsultation: string;
      statHours: string;
      statSterilization: string;
      statSterilizationVal: string;
      statDirect: string;
    };
    treatments: {
      eyebrow: string;
      heading: string;
      sub: string;
      filters: Record<TreatmentCategory, string>;
      startingFrom: string;
      bookBtn: string;
    };
    specialists: {
      eyebrow: string;
      heading: string;
      role: string;
      bio: string;
      standardsHeading: string;
      standards: { title: string; desc: string }[];
    };
    gallery: {
      eyebrow: string;
      heading: string;
      sub: string;
      sliderHint: string;
    };
    booking: {
      eyebrow: string;
      heading: string;
      sub: string;
      fullName: string;
      fullNamePh: string;
      phone: string;
      phonePh: string;
      treatment: string;
      date: string;
      timeSlot: string;
      urgency: string;
      urgencies: { value: string; label: string }[];
      fridayWarning: string;
      submitBtn: string;
      modalTitle: string;
      modalSubtitle: string;
      sendWhatsappBtn: string;
      closeBtn: string;
    };
    reviews: {
      eyebrow: string;
      heading: string;
      verifiedGoogle: string;
      timingsTitle: string;
      days: Record<string, string>;
      directionsBtn: string;
    };
    footer: {
      rights: string;
      privacyBtn: string;
      privacyTitle: string;
      privacyBody: string;
      credit: string;
    };
  }
> = {
  en: {
    nav: {
      treatments: 'Treatments',
      specialists: 'Dentist',
      gallery: 'Smile Gallery',
      reviews: 'Reviews',
      contact: 'Location',
      bookCta: 'Book Appointment',
    },
    prefs: {
      themeLight: 'Light',
      themeDark: 'Dark',
      language: 'Language',
      currency: 'Currency',
      callNow: 'Call Clinic',
      whatsappQuick: 'WhatsApp',
    },
    hero: {
      trustLine: '4.8 ★ · 248 Google Reviews · Peoples Colony No. 2, Faisalabad',
      headline: 'Gentle, painless dental care for confident smiles in Faisalabad.',
      subheadline:
        'Led by Dr. Saira Lone (BDS, Gold Medalist), our clinic near Babar Chowk combines modern digital diagnostics, hospital-grade autoclave sterilization, and transparent treatment fees.',
      primaryCta: 'Book Dental Appointment',
      secondaryCta: 'Chat on WhatsApp',
      statConsultation: 'Consultation Fee',
      statHours: 'Sat – Thu Evening Hours',
      statSterilization: 'Hygiene Protocol',
      statSterilizationVal: '100% Class-B Autoclave',
      statDirect: 'Direct Clinic Line',
    },
    treatments: {
      eyebrow: 'Clinical & Cosmetic Menu',
      heading: 'Dental treatments built around comfort and clear pricing.',
      sub: 'Filter by specialty or select any treatment below to pre-fill your appointment request.',
      filters: {
        all: 'All Procedures',
        cosmetic: 'Whitening & Smile Design',
        orthodontics: 'Braces & Aligners',
        restorative: 'Implants, Crowns & RCT',
        preventive: 'Cleaning & Pediatric',
      },
      startingFrom: 'Starting from',
      bookBtn: 'Book This Treatment',
    },
    specialists: {
      eyebrow: 'Specialist Care & Hygiene',
      heading: 'Experienced hands with a calm, transparent approach.',
      role: 'Lead Dental Surgeon · Cosmetic & Restorative Dentistry',
      bio: 'A Gold Medalist graduate of Punjab Medical College, Dr. Saira Lone leads Lone’s Dental Clinic with an unhurried, patient-first philosophy—explaining every X-ray, clinical option, and cost upfront before treatment begins.',
      standardsHeading: 'Clinical Safety & Comfort Standards',
      standards: [
        {
          title: '100% Class-B Autoclave Sterilization',
          desc: 'Every handpiece and diagnostic instrument is individually pouched, vacuum-autoclaved, and opened fresh in front of each patient.',
        },
        {
          title: 'Painless Local Anesthesia Protocol',
          desc: 'Topical numbing gel is applied before any local anesthetic so root canals, fillings, and extractions remain comfortable.',
        },
        {
          title: 'Low-Dose Digital X-Ray Clarity',
          desc: 'High-precision digital radiographs reduce radiation exposure while allowing accurate diagnosis on chairside screens.',
        },
      ],
    },
    gallery: {
      eyebrow: 'Smile Transformations',
      heading: 'Real clinical improvements, visualized clearly.',
      sub: 'Drag the comparison slider to inspect how shade whitening, clear aligners, and laser composite bonding transform dental harmony.',
      sliderHint: 'Drag comparison handle',
    },
    booking: {
      eyebrow: 'Schedule Your Visit',
      heading: 'Reserve your chairside consultation in under a minute.',
      sub: 'Confirm your preferred evening slot between 4:00 PM and 9:30 PM (Saturday–Thursday), then send your summary directly to our clinic WhatsApp desk.',
      fullName: 'Patient Full Name',
      fullNamePh: 'e.g., Ayesha Tariq',
      phone: 'Phone / WhatsApp Number',
      phonePh: 'e.g., 0300 1234567',
      treatment: 'Select Dental Treatment',
      date: 'Preferred Date',
      timeSlot: 'Preferred Time Slot',
      urgency: 'Symptoms / Pain Level',
      urgencies: [
        { value: 'Routine Checkup', label: 'Routine Checkup & Consultation' },
        { value: 'Mild Discomfort', label: 'Mild Sensitivity or Discomfort' },
        { value: 'Urgent Toothache', label: 'Urgent Toothache / Swelling' },
      ],
      fridayWarning:
        'Note: Lone’s Dental Clinic is closed on Fridays. Please choose Saturday through Thursday.',
      submitBtn: 'Confirm Appointment Request',
      modalTitle: 'Appointment Request Ready',
      modalSubtitle:
        'Send this pre-filled confirmation to our front desk on WhatsApp for immediate slot confirmation.',
      sendWhatsappBtn: 'Send Appointment on WhatsApp',
      closeBtn: 'Done',
    },
    reviews: {
      eyebrow: 'Patient Feedback & Location',
      heading: 'Rated 4.8 out of 5 by 248 patients on Google Maps.',
      verifiedGoogle: 'Verified Google Maps Reviews',
      timingsTitle: 'Clinic Consultation Timings',
      days: {
        sat: 'Saturday',
        sun: 'Sunday',
        mon: 'Monday',
        tue: 'Tuesday',
        wed: 'Wednesday',
        thu: 'Thursday',
        fri: 'Friday',
      },
      directionsBtn: 'Get Directions on Google Maps',
    },
    footer: {
      rights: "Lone's Dental Clinic, Faisalabad. All rights reserved.",
      privacyBtn: 'Patient Privacy Policy',
      privacyTitle: 'Patient Privacy & Clinical Data Policy',
      privacyBody:
        'Appointment details entered on this website are formatted exclusively in your browser so you can transmit your booking directly to Lone’s Dental Clinic via WhatsApp (+92 312 1756752). No medical history or personal contact records are stored on third-party analytics servers.',
      credit: 'Block A, Peoples Colony No. 2 · Faisalabad',
    },
  },
  ur: {
    nav: {
      treatments: 'علاج',
      specialists: 'ڈاکٹر',
      gallery: 'اسمائل گیلری',
      reviews: 'تاثرات',
      contact: 'پتہ',
      bookCta: 'اپائنٹمنٹ بک کریں',
    },
    prefs: {
      themeLight: 'لائٹ',
      themeDark: 'ڈارک',
      language: 'زبان',
      currency: 'کرنسی',
      callNow: 'کال کریں',
      whatsappQuick: 'واٹس ایپ',
    },
    hero: {
      trustLine: '4.8 ★ · 248 گوگل ریویوز · پیپلز کالونی نمبر 2، فیصل آباد',
      headline: 'فیصل آباد میں پر اعتماد مسکراہٹ کے لیے بغیر درد اور جدید دانتوں کا علاج۔',
      subheadline:
        'ڈاکٹر سائرہ لون (BDS، گولڈ میڈلسٹ) کی زیر نگرانی بابر چوک کے قریب ہمارا کلینک جدید تشخیص، مکمل اسٹرلائزیشن اور واضح فیس کے ساتھ خدمات فراہم کرتا ہے۔',
      primaryCta: 'اپائنٹمنٹ بک کریں',
      secondaryCta: 'واٹس ایپ پر رابطہ کریں',
      statConsultation: 'معائنہ فیس',
      statHours: 'ہفتہ تا جمعرات شام کے اوقات',
      statSterilization: 'صفائی کا معیار',
      statSterilizationVal: '100% کلاس بی آٹوکلیو',
      statDirect: 'کلینک فون نمبر',
    },
    treatments: {
      eyebrow: 'علاج اور کاسمیٹک سروسز',
      heading: 'آرام دہ ماحول اور شفاف فیس کے ساتھ دانتوں کا مکمل علاج۔',
      sub: 'اپنی ضرورت کے مطابق علاج منتخب کریں اور براہ راست اپائنٹمنٹ فارم میں شامل کریں۔',
      filters: {
        all: 'تمام علاج',
        cosmetic: 'وائٹننگ اور اسمائل ڈیزائن',
        orthodontics: 'بریسز اور الائنرز',
        restorative: 'امپلانٹس، کراؤن اور RCT',
        preventive: 'صفائی اور بچوں کا علاج',
      },
      startingFrom: 'شروعاتی فیس',
      bookBtn: 'یہ علاج بک کریں',
    },
    specialists: {
      eyebrow: 'ماہر معالج اور صفائی کے اصول',
      heading: 'تجربہ کار ڈاکٹر اور مریض دوست رویہ۔',
      role: 'لیڈ ڈینٹل سرجن · کاسمیٹک اور ریسٹوریٹو ڈینٹسٹری',
      bio: 'پنجاب میڈیکل کالج سے گولڈ میڈلسٹ ڈاکٹر سائرہ لون ہر مریض کو تسلی بخش مشورہ، ایکس رے کی وضاحت اور مکمل علاج کی شفاف تفصیلات فراہم کرتی ہیں۔',
      standardsHeading: 'کلینیکل حفاظت اور بغیر درد کے اصول',
      standards: [
        {
          title: '100% کلاس بی آٹوکلیو اسٹرلائزیشن',
          desc: 'ہر آلہ علیحدہ پیک کرکے جراثیم سے پاک کیا جاتا ہے اور مریض کے سامنے کھولا جاتا ہے۔',
        },
        {
          title: 'بغیر درد کے لوکل اینستھیزیا',
          desc: 'انجیکشن سے پہلے سن کرنے والا جیل استعمال کیا جاتا ہے تاکہ علاج مکمل طور پر آرام دہ رہے۔',
        },
        {
          title: 'کم شعاعوں والا ڈیجیٹل ایکس رے',
          desc: 'جدید ڈیجیٹل ایکس رے کی مدد سے دانت کی جڑ کی درست تشخیص فوری اسکرین پر کی جاتی ہے۔',
        },
      ],
    },
    gallery: {
      eyebrow: 'اسمائل گیلری',
      heading: 'علاج سے پہلے اور بعد کی واضح تبدیلی۔',
      sub: 'سلائیڈر کو حرکت دے کر دانتوں کی چمک، ترتیب اور لیزر بانڈنگ کے نتائج کا موازنہ کریں۔',
      sliderHint: 'سلائیڈر کھینچیں',
    },
    booking: {
      eyebrow: 'اپائنٹمنٹ بُکنگ',
      heading: 'صرف ایک منٹ میں اپنی باری محفوظ کریں۔',
      sub: 'ہفتہ تا جمعرات شام 4:00 سے رات 9:30 بجے تک اپنا وقت منتخب کریں اور واٹس ایپ پر فوری تصدیق حاصل کریں۔',
      fullName: 'مریض کا مکمل نام',
      fullNamePh: 'مثال: عائشہ طارق',
      phone: 'فون / واٹس ایپ نمبر',
      phonePh: '0300 1234567',
      treatment: 'علاج منتخب کریں',
      date: 'پسندیدہ تاریخ',
      timeSlot: 'پسندیدہ وقت',
      urgency: 'علامات / تکلیف کی نوعیت',
      urgencies: [
        { value: 'Routine Checkup', label: 'معمول کا معائنہ اور مشورہ' },
        { value: 'Mild Discomfort', label: 'ہلکی حساسیت یا تکلیف' },
        { value: 'Urgent Toothache', label: 'شدید دانت درد / سوجن' },
      ],
      fridayWarning: 'نوٹ: جمعہ کے روز کلینک بند رہتا ہے۔ براہ کرم ہفتہ تا جمعرات کا دن منتخب کریں۔',
      submitBtn: 'اپائنٹمنٹ کی تصدیق کریں',
      modalTitle: 'اپائنٹمنٹ کی درخواست تیار ہے',
      modalSubtitle: 'فوری تصدیق کے لیے نیچے دیے گئے بٹن سے واٹس ایپ پر تفصیلات ارسال کریں۔',
      sendWhatsappBtn: 'واٹس ایپ پر اپائنٹمنٹ بھیجیں',
      closeBtn: 'بند کریں',
    },
    reviews: {
      eyebrow: 'مریضوں کے تاثرات اور لوکیشن',
      heading: 'گوگل میپس پر 248 مریضوں کی جانب سے 4.8 اسٹار ریٹنگ۔',
      verifiedGoogle: 'تصدیق شدہ گوگل میپس ریویوز',
      timingsTitle: 'کلینک کے اوقات کار',
      days: {
        sat: 'ہفتہ',
        sun: 'اتوار',
        mon: 'پیر',
        tue: 'منگل',
        wed: 'بدھ',
        thu: 'جمعرات',
        fri: 'جمعہ',
      },
      directionsBtn: 'گوگل میپس پر راستہ دیکھیں',
    },
    footer: {
      rights: 'لونز ڈینٹل کلینک، فیصل آباد۔ جملہ حقوق محفوظ ہیں۔',
      privacyBtn: 'پرائیویسی پالیسی',
      privacyTitle: 'مریض کی پرائیویسی پالیسی',
      privacyBody:
        'اس ویب سائٹ پر درج کی گئی اپائنٹمنٹ کی معلومات صرف آپ کے براؤزر میں تیار کی جاتی ہیں تاکہ آپ براہ راست واٹس ایپ (+92 312 1756752) کے ذریعے کلینک کو پیغام بھیج سکیں۔',
      credit: 'بلاک اے، پیپلز کالونی نمبر 2 · فیصل آباد',
    },
  },
  ar: {
    nav: {
      treatments: 'العلاجات',
      specialists: 'الطبيبة',
      gallery: 'معرض الابتسامة',
      reviews: 'التقييمات',
      contact: 'الموقع',
      bookCta: 'احجز موعداً',
    },
    prefs: {
      themeLight: 'فاتح',
      themeDark: 'داكن',
      language: 'اللغة',
      currency: 'العملة',
      callNow: 'اتصل بالعيادة',
      whatsappQuick: 'واتساب',
    },
    hero: {
      trustLine: '4.8 ★ · 248 تقييم على جوجل · بيبلز كولوني 2، فيصل آباد',
      headline: 'رعاية أسنان لطيفة بدون ألم لابتسامة واثقة في فيصل آباد.',
      subheadline:
        'بقيادة الدكتورة سائرة لون (BDS، الحائزة على الميدالية الذهبية)، تجمع عيادتنا قرب بابار تشوك بين التشخيص الرقمي الحديث والتعقيم الفائق والأسعار الواضحة.',
      primaryCta: 'احجز موعد أسنان',
      secondaryCta: 'تواصل عبر واتساب',
      statConsultation: 'رسوم الاستشارة',
      statHours: 'السبت – الخميس مساءً',
      statSterilization: 'معايير التعقيم',
      statSterilizationVal: '100% تعقيم فئة B',
      statDirect: 'الخط المباشر للعيادة',
    },
    treatments: {
      eyebrow: 'الخدمات العلاجية والتجميلية',
      heading: 'علاجات أسنان مصممة لراحتك مع تسعير شفاف.',
      sub: 'اختر التخصص أو اضغط على أي علاج لتحديد الموعد مباشرة في نموذج الحجز.',
      filters: {
        all: 'جميع العلاجات',
        cosmetic: 'التبييض وتصميم الابتسامة',
        orthodontics: 'التقويم والمصففات',
        restorative: 'الزراعة والتيجان والعصب',
        preventive: 'التنظيف وطب الأطفال',
      },
      startingFrom: 'تبدأ من',
      bookBtn: 'احجز هذا العلاج',
    },
    specialists: {
      eyebrow: 'الكادر الطبي ومعايير السلامة',
      heading: 'خبرة طبية موثوقة ونهج هادئ وشفاف.',
      role: 'طبيبة وجراحة أسنان · طب الأسنان التجميلي والترميمي',
      bio: 'خريجة كلية بنجاب الطبية والحائزة على الميدالية الذهبية، تقود الدكتورة سائرة لون العيادة بأسلوب يضع راحة المريض أولاً مع شرح كافة الخيارات والتكاليف بوضوح.',
      standardsHeading: 'معايير التعقيم والراحة بدون ألم',
      standards: [
        {
          title: 'تعقيم فئة B بنسبة 100%',
          desc: 'يتم تغليف وتعقيم كل أداة طبية بالبخار المضغوط وتُفتح أمام كل مريض لضمان أعلى درجات الأمان.',
        },
        {
          title: 'تخدير موضعي بدون ألم',
          desc: 'نستخدم جل مخدر موضعي قبل التخدير لضمان تجربة مريحة في علاج العصب والحشوات والخلع.',
        },
        {
          title: 'أشعة رقمية منخفضة الإشعاع',
          desc: 'صور أشعة رقمية دقيقة تقلل التعرض الإشعاعي وتساعد في التشخيص السريع على الشاشة.',
        },
      ],
    },
    gallery: {
      eyebrow: 'نتائج تجميل الابتسامة',
      heading: 'تحولات سريرية واضحة وموثوقة.',
      sub: 'اسحب مؤشر المقارنة لاستعراض نتائج تبييض المينا والمصففات الشفافة وترميم الليزر.',
      sliderHint: 'اسحب للمقارنة',
    },
    booking: {
      eyebrow: 'احجز زيارتك',
      heading: 'احجز موعدك المسائي في أقل من دقيقة.',
      sub: 'اختر الموعد المناسب بين 4:00 مساءً و9:30 مساءً (السبت إلى الخميس) وأرسل التأكيد مباشرة إلى واتساب العيادة.',
      fullName: 'الاسم الكامل للمريض',
      fullNamePh: 'مثال: عائشة طارق',
      phone: 'رقم الهاتف / واتساب',
      phonePh: '0300 1234567',
      treatment: 'اختر العلاج المطلوب',
      date: 'التاريخ المفضل',
      timeSlot: 'الوقت المفضل',
      urgency: 'الأعراض / مستوى الألم',
      urgencies: [
        { value: 'Routine Checkup', label: 'فحص دوري واستشارة' },
        { value: 'Mild Discomfort', label: 'حساسية خفيفة أو انزعاج' },
        { value: 'Urgent Toothache', label: 'ألم أسنان طارئ / تورم' },
      ],
      fridayWarning: 'ملاحظة: العيادة مغلقة يوم الجمعة. يرجى اختيار يوم بين السبت والخميس.',
      submitBtn: 'تأكيد طلب الموعد',
      modalTitle: 'طلب الموعد جاهز',
      modalSubtitle: 'أرسل تفاصيل الحجز الجاهزة إلى مكتب الاستقبال عبر واتساب للتأكيد الفوري.',
      sendWhatsappBtn: 'إرسال الموعد عبر واتساب',
      closeBtn: 'إغلاق',
    },
    reviews: {
      eyebrow: 'آراء المرضى والموقع',
      heading: 'تقييم 4.8 من 5 بناءً على 248 مراجعة في خرائط جوجل.',
      verifiedGoogle: 'مراجعات موثقة من خرائط جوجل',
      timingsTitle: 'ساعات عمل العيادة',
      days: {
        sat: 'السبت',
        sun: 'الأحد',
        mon: 'الإثنين',
        tue: 'الثلاثاء',
        wed: 'الأربعاء',
        thu: 'الخميس',
        fri: 'الجمعة',
      },
      directionsBtn: 'الحصول على الاتجاهات في خرائط جوجل',
    },
    footer: {
      rights: 'عيادة لون لطب الأسنان، فيصل آباد. جميع الحقوق محفوظة.',
      privacyBtn: 'سياسة الخصوصية',
      privacyTitle: 'سياسة خصوصية المريض',
      privacyBody:
        'يتم تنسيق بيانات الموعد المدخلة محلياً في متصفحك فقط لإرسالها مباشرة إلى عيادة لون لطب الأسنان عبر واتساب (+92 312 1756752). لا يتم تخزين أي سجلات طبية على خوادم خارجية.',
      credit: 'بلوك A، بيبلز كولوني 2 · فيصل آباد',
    },
  },
};
