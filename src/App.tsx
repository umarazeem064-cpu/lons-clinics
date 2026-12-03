import React, { useEffect, useMemo, useState } from 'react';
import {
  Calendar,
  Check,
  Clock,
  ExternalLink,
  Globe,
  MapPin,
  Menu,
  MessageCircle,
  Moon,
  Phone,
  ShieldCheck,
  Star,
  Sun,
  X,
} from 'lucide-react';
import {
  CLINIC_INFO,
  CURRENCIES,
  CurrencyCode,
  GOOGLE_REVIEWS,
  LanguageCode,
  SMILE_CASES,
  TREATMENTS,
  TreatmentCategory,
  UI_COPY,
  formatFee,
} from './data/clinicData';
import {
  ClinicBrandMark,
  SmileComparisonVisual,
  TreatmentDiagram,
} from './components/ClinicalVisuals';

interface BookingPayload {
  fullName: string;
  phone: string;
  treatmentId: string;
  date: string;
  timeSlot: string;
  urgency: string;
}

const TIME_SLOTS = [
  '4:00 PM',
  '4:45 PM',
  '5:30 PM',
  '6:15 PM',
  '7:00 PM',
  '7:45 PM',
  '8:30 PM',
];

function getNextClinicDateISO(): string {
  const d = new Date();
  d.setDate(d.getDate() + 1);
  // Skip Friday (day === 5) since Lone's Dental Clinic is closed Fridays
  if (d.getDay() === 5) {
    d.setDate(d.getDate() + 1);
  }
  return d.toISOString().split('T')[0];
}

function ClinicalPhoto({
  src,
  alt,
  className = '',
  fallbackTitle,
}: {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 p-6 text-center ${className}`}
      >
        <ClinicBrandMark className="w-8 h-8 mb-2 text-teal-600 dark:text-teal-400" />
        <span className="text-sm font-medium">{fallbackTitle}</span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className={className}
    />
  );
}

export default function App() {
  const [preloaderVisible, setPreloaderVisible] = useState(true);
  const [preloaderFading, setPreloaderFading] = useState(false);

  const [darkMode, setDarkMode] = useState(false);
  const [language, setLanguage] = useState<LanguageCode>('en');
  const [currency, setCurrency] = useState<CurrencyCode>('PKR');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const [activeCategory, setActiveCategory] = useState<TreatmentCategory>('all');
  const [activeCaseIndex, setActiveCaseIndex] = useState(0);
  const [sliderPosition, setSliderPosition] = useState(50);

  const [booking, setBooking] = useState<BookingPayload>({
    fullName: '',
    phone: '',
    treatmentId: TREATMENTS[0].id,
    date: getNextClinicDateISO(),
    timeSlot: TIME_SLOTS[2],
    urgency: 'Routine Checkup',
  });
  const [formError, setFormError] = useState<string | null>(null);
  const [confirmedBooking, setConfirmedBooking] = useState<BookingPayload | null>(null);
  const [privacyOpen, setPrivacyOpen] = useState(false);

  const copy = UI_COPY[language];
  const isRTL = language === 'ur' || language === 'ar';

  // Smooth-fading initial preloader
  useEffect(() => {
    const t1 = window.setTimeout(() => setPreloaderFading(true), 320);
    const t2 = window.setTimeout(() => setPreloaderVisible(false), 680);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, []);

  // Sync Tailwind v4 class-based dark mode on <html>
  useEffect(() => {
    const root = document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [darkMode]);

  // Sync RTL/LTR direction on document
  useEffect(() => {
    document.documentElement.dir = isRTL ? 'rtl' : 'ltr';
    document.documentElement.lang = language;
  }, [isRTL, language]);

  const filteredTreatments = useMemo(() => {
    if (activeCategory === 'all') return TREATMENTS;
    return TREATMENTS.filter((t) => t.category === activeCategory);
  }, [activeCategory]);

  const isSelectedFriday = useMemo(() => {
    if (!booking.date) return false;
    const parsed = new Date(`${booking.date}T12:00:00`);
    return parsed.getDay() === 5;
  }, [booking.date]);

  const handleBookTreatment = (treatmentId: string) => {
    setBooking((prev) => ({ ...prev, treatmentId }));
    setFormError(null);
    const el = document.getElementById('book');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleBookingSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const cleanedName = booking.fullName.trim();
    const digitsOnly = booking.phone.replace(/\D/g, '');

    if (cleanedName.length < 2) {
      setFormError('Please enter the patient’s full name.');
      return;
    }
    if (digitsOnly.length < 7) {
      setFormError('Please enter a valid phone or WhatsApp number.');
      return;
    }
    if (!booking.date) {
      setFormError('Please select a preferred appointment date.');
      return;
    }
    if (isSelectedFriday) {
      setFormError(copy.booking.fridayWarning);
      return;
    }

    setFormError(null);
    setConfirmedBooking({ ...booking, fullName: cleanedName });
  };

  const buildWhatsappHref = (customText?: string) => {
    const base = `https://wa.me/${CLINIC_INFO.whatsappNumber}`;
    if (!customText) {
      const defaultMsg =
        "Assalam-o-Alaikum, I would like to book a dental appointment at Lone's Dental Clinic, Faisalabad.";
      return `${base}?text=${encodeURIComponent(defaultMsg)}`;
    }
    return `${base}?text=${encodeURIComponent(customText)}`;
  };

  const buildConfirmedWhatsappUrl = (data: BookingPayload) => {
    const tr = TREATMENTS.find((t) => t.id === data.treatmentId);
    const treatmentName = tr ? tr.title.en : 'Dental Consultation';
    const message = [
      `Assalam-o-Alaikum Lone's Dental Clinic,`,
      `I would like to confirm my appointment:`,
      `• Patient Name: ${data.fullName}`,
      `• Phone / WhatsApp: ${data.phone}`,
      `• Treatment: ${treatmentName}`,
      `• Preferred Date: ${data.date}`,
      `• Preferred Time: ${data.timeSlot}`,
      `• Symptoms / Urgency: ${data.urgency}`,
    ].join('\n');
    return buildWhatsappHref(message);
  };

  const activeCase = SMILE_CASES[activeCaseIndex];

  return (
    <div className="min-h-screen bg-[#FAFBFD] text-slate-900 dark:bg-[#090D16] dark:text-slate-100 transition-colors duration-200">
      {/* Smooth-Fading Initial Preloader */}
      {preloaderVisible && (
        <div
          aria-hidden="true"
          className={`fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#FAFBFD] dark:bg-[#090D16] transition-opacity duration-300 ${
            preloaderFading ? 'opacity-0 pointer-events-none' : 'opacity-100'
          }`}
        >
          <ClinicBrandMark className="w-10 h-10 text-teal-600 dark:text-teal-400 mb-3" />
          <p className="font-display text-lg font-semibold tracking-tight text-slate-900 dark:text-slate-100">
            {CLINIC_INFO.name}
          </p>
          <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
            Peoples Colony No. 2 · Faisalabad
          </p>
        </div>
      )}

      {/* Top Navigation Bar — Strict 3-Zone Contract */}
      <header className="sticky top-0 z-40 bg-[#FAFBFD]/95 dark:bg-[#090D16]/95 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
          {/* Zone 1: Clean single-line brand wordmark */}
          <a
            href="#home"
            className="flex items-center gap-2.5 text-slate-900 dark:text-white font-display text-base sm:text-lg font-bold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-600 rounded-md"
          >
            <ClinicBrandMark className="w-6 h-6 text-teal-600 dark:text-teal-400 shrink-0" />
            <span>{CLINIC_INFO.name}</span>
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600 dark:text-slate-300"
          >
            <a
              href="#treatments"
              className="hover:text-teal-700 dark:hover:text-teal-400 hover:underline underline-offset-8 decoration-teal-600/60 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.nav.treatments}
            </a>
            <a
              href="#specialists"
              className="hover:text-teal-700 dark:hover:text-teal-400 hover:underline underline-offset-8 decoration-teal-600/60 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.nav.specialists}
            </a>
            <a
              href="#gallery"
              className="hover:text-teal-700 dark:hover:text-teal-400 hover:underline underline-offset-8 decoration-teal-600/60 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.nav.gallery}
            </a>
            <a
              href="#reviews"
              className="hover:text-teal-700 dark:hover:text-teal-400 hover:underline underline-offset-8 decoration-teal-600/60 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.nav.reviews}
            </a>
            <a
              href="#contact"
              className="hover:text-teal-700 dark:hover:text-teal-400 hover:underline underline-offset-8 decoration-teal-600/60 transition-colors whitespace-nowrap shrink-0"
            >
              {copy.nav.contact}
            </a>
          </nav>

          {/* Zone 3: 1 primary CTA + Mobile drawer trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="#book"
              className="hidden sm:inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-600"
            >
              {copy.nav.bookCta}
            </a>
            <button
              type="button"
              onClick={() => setMobileMenuOpen((v) => !v)}
              aria-label="Toggle navigation menu"
              aria-expanded={mobileMenuOpen}
              className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-lg border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0F172A] px-4 py-4 space-y-2">
            {[
              { href: '#treatments', label: copy.nav.treatments },
              { href: '#specialists', label: copy.nav.specialists },
              { href: '#gallery', label: copy.nav.gallery },
              { href: '#reviews', label: copy.nav.reviews },
              { href: '#contact', label: copy.nav.contact },
            ].map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileMenuOpen(false)}
                className="block py-2.5 px-3 rounded-lg text-sm font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#book"
              onClick={() => setMobileMenuOpen(false)}
              className="block w-full text-center py-2.5 px-4 rounded-lg text-sm font-semibold text-white bg-teal-700 dark:bg-teal-600"
            >
              {copy.nav.bookCta}
            </a>
          </div>
        )}
      </header>

      {/* Patient Preferences & Direct Access Toolbar */}
      <div className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0E1420]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2.5 flex flex-wrap items-center justify-between gap-3">
          {/* Quick Direct Contact Links */}
          <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-slate-600 dark:text-slate-300">
            <a
              href={`tel:${CLINIC_INFO.phoneRaw}`}
              className="inline-flex items-center gap-1.5 font-medium hover:text-teal-700 dark:hover:text-teal-400 transition-colors whitespace-nowrap"
            >
              <Phone className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
              <span className="font-mono-num">{CLINIC_INFO.phoneDisplay}</span>
            </a>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
              ·
            </span>
            <a
              href={buildWhatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 font-medium text-teal-700 dark:text-teal-400 hover:underline underline-offset-4 whitespace-nowrap"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{copy.prefs.whatsappQuick}</span>
            </a>
          </div>

          {/* Language, Currency & Theme Switcher */}
          <div className="flex flex-wrap items-center gap-2 sm:gap-3">
            <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
              <Globe className="w-3.5 h-3.5 text-slate-500 dark:text-slate-400" />
              <span className="sr-only">{copy.prefs.language}</span>
              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value as LanguageCode)}
                aria-label={copy.prefs.language}
                className="bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md px-2 py-1 text-xs font-medium text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600"
              >
                <option value="en">English</option>
                <option value="ur">اردو (Urdu)</option>
                <option value="ar">العربية (Arabic)</option>
              </select>
            </label>

            <label className="inline-flex items-center gap-1.5 text-xs text-slate-600 dark:text-slate-300">
              <span className="sr-only">{copy.prefs.currency}</span>
              <select
                value={currency}
                onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
                aria-label={copy.prefs.currency}
                className="font-mono-num bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-md px-2 py-1 text-xs font-medium text-slate-800 dark:text-slate-100 focus:outline-none focus:ring-2 focus:ring-teal-600"
              >
                {Object.values(CURRENCIES).map((c) => (
                  <option key={c.code} value={c.code}>
                    {c.label}
                  </option>
                ))}
              </select>
            </label>

            <button
              type="button"
              onClick={() => setDarkMode((prev) => !prev)}
              aria-label={darkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md border border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-xs font-medium text-slate-700 dark:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors whitespace-nowrap shrink-0"
            >
              {darkMode ? (
                <>
                  <Sun className="w-3.5 h-3.5 text-amber-400" />
                  <span>{copy.prefs.themeLight}</span>
                </>
              ) : (
                <>
                  <Moon className="w-3.5 h-3.5 text-slate-600" />
                  <span>{copy.prefs.themeDark}</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <main>
        {/* 1. HERO SECTION */}
        <section
          id="home"
          className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-12 lg:pt-14 lg:pb-16"
        >
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
            {/* Hero Editorial Proposition */}
            <div className="lg:col-span-6 flex flex-col justify-center">
              <p className="text-xs sm:text-sm font-medium text-teal-700 dark:text-teal-400 tracking-wide mb-4">
                {copy.hero.trustLine}
              </p>

              <h1
                className="font-display font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12] mb-5"
                style={{
                  fontSize: 'clamp(2.25rem, 3.8vw, 3.5rem)',
                  textWrap: 'balance',
                }}
              >
                {copy.hero.headline}
              </h1>

              <p className="text-base sm:text-lg text-slate-600 dark:text-slate-300 leading-relaxed max-w-xl mb-4">
                {copy.hero.subheadline}
              </p>

              <p className="text-sm font-medium text-slate-500 dark:text-slate-400 italic mb-8">
                “{CLINIC_INFO.tagline}”
              </p>

              <div className="flex flex-wrap items-center gap-3.5">
                <a
                  href="#book"
                  className="inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-teal-600"
                >
                  <Calendar className="w-4 h-4" />
                  <span>{copy.hero.primaryCta}</span>
                </a>
                <a
                  href={buildWhatsappHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 px-5 py-3.5 text-sm font-semibold text-slate-800 dark:text-slate-100 bg-white dark:bg-slate-900 border border-slate-300 dark:border-slate-700 hover:border-teal-600 dark:hover:border-teal-400 rounded-lg transition-colors whitespace-nowrap shrink-0"
                >
                  <MessageCircle className="w-4 h-4 text-teal-600 dark:text-teal-400" />
                  <span>{copy.hero.secondaryCta}</span>
                </a>
              </div>
            </div>

            {/* Hero Right Visual — Unique Image #1 */}
            <div className="lg:col-span-6">
              <div className="h-72 sm:h-96 lg:h-full min-h-[340px] w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                <ClinicalPhoto
                  src="/src/assets/images/hero_dental_suite_1796314180641.jpg"
                  alt="Modern bright treatment suite at Lone's Dental Clinic in Faisalabad"
                  fallbackTitle="Lone's Dental Clinic Treatment Suite"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          {/* Full-Width 4-Column Clinical Facts Strip below Hero Split */}
          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-slate-200 dark:border-slate-800 rounded-xl bg-white dark:bg-[#111827] divide-y sm:divide-y-0 sm:divide-x divide-slate-200 dark:divide-slate-800">
            <div className="p-5">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {copy.hero.statConsultation}
              </p>
              <p className="font-mono-num text-xl font-semibold text-slate-900 dark:text-white mt-1">
                {formatFee(CLINIC_INFO.consultationFeePKR, currency)}
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {copy.hero.statHours}
              </p>
              <p className="font-mono-num text-xl font-semibold text-slate-900 dark:text-white mt-1">
                4:00 PM – 9:30 PM
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {copy.hero.statSterilization}
              </p>
              <p className="text-lg font-semibold text-slate-900 dark:text-white mt-1">
                {copy.hero.statSterilizationVal}
              </p>
            </div>
            <div className="p-5">
              <p className="text-xs font-medium text-slate-500 dark:text-slate-400">
                {copy.hero.statDirect}
              </p>
              <a
                href={`tel:${CLINIC_INFO.phoneRaw}`}
                className="font-mono-num text-xl font-semibold text-teal-700 dark:text-teal-400 hover:underline mt-1 block"
              >
                {CLINIC_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </section>

        {/* 2. FILTERABLE DENTAL TREATMENTS MENU */}
        <section
          id="treatments"
          className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D131F] py-16 lg:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-8">
              <p className="text-xs font-semibold tracking-wider text-teal-700 dark:text-teal-400 mb-2">
                {copy.treatments.eyebrow}
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-3"
                style={{ textWrap: 'balance' }}
              >
                {copy.treatments.heading}
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {copy.treatments.sub}
              </p>
            </div>

            {/* Interactive Category Filter Buttons */}
            <div
              role="tablist"
              aria-label="Filter dental treatments by specialty"
              className="flex flex-wrap items-center gap-2 mb-10 p-1.5 rounded-xl bg-slate-100 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 w-fit max-w-full"
            >
              {(
                ['all', 'cosmetic', 'orthodontics', 'restorative', 'preventive'] as TreatmentCategory[]
              ).map((cat) => {
                const active = activeCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(cat)}
                    className={`px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-colors whitespace-nowrap shrink-0 ${
                      active
                        ? 'bg-white dark:bg-slate-800 text-teal-700 dark:text-teal-300 shadow-xs'
                        : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
                    }`}
                  >
                    {copy.treatments.filters[cat]}
                  </button>
                );
              })}
            </div>

            {/* Treatment Cards Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredTreatments.map((item) => (
                <article
                  key={item.id}
                  className="flex flex-col rounded-xl border border-slate-200 dark:border-slate-800 bg-[#FAFBFD] dark:bg-[#111827] overflow-hidden transition-colors"
                >
                  {/* Unique .jpg for photo-led procedures OR bespoke clinical SVG diagram */}
                  {item.image ? (
                    <div className="h-52 w-full overflow-hidden border-b border-slate-200/70 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                      <ClinicalPhoto
                        src={item.image}
                        alt={item.title[language]}
                        fallbackTitle={item.title[language]}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  ) : (
                    item.visualType && <TreatmentDiagram type={item.visualType} />
                  )}

                  <div className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center gap-2 text-xs text-slate-500 dark:text-slate-400 font-mono-num mb-2">
                      <span>{item.durationMins}</span>
                      <span aria-hidden="true">·</span>
                      <span>
                        {copy.treatments.startingFrom}{' '}
                        <strong className="text-slate-800 dark:text-slate-200 font-semibold">
                          {formatFee(item.feePKR, currency)}
                        </strong>
                      </span>
                    </div>

                    <h3 className="font-display text-lg font-semibold text-slate-900 dark:text-white mb-2.5">
                      {item.title[language]}
                    </h3>

                    <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-4">
                      {item.summary[language]}
                    </p>

                    <ul className="space-y-1.5 text-xs text-slate-600 dark:text-slate-300 mb-6">
                      {item.highlights[language].map((pt) => (
                        <li key={pt} className="flex items-start gap-2">
                          <Check className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="mt-auto pt-4 border-t border-slate-200 dark:border-slate-800">
                      <button
                        type="button"
                        onClick={() => handleBookTreatment(item.id)}
                        className="w-full inline-flex items-center justify-center px-4 py-2.5 text-sm font-semibold text-teal-800 dark:text-teal-300 bg-teal-50 hover:bg-teal-100 dark:bg-teal-950/60 dark:hover:bg-teal-900/70 border border-teal-200 dark:border-teal-800 rounded-lg transition-colors whitespace-nowrap"
                      >
                        {copy.treatments.bookBtn}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* 3. MEET OUR DENTAL SPECIALIST & STERILIZATION STANDARDS */}
        <section
          id="specialists"
          className="border-t border-slate-200 dark:border-slate-800 py-16 lg:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* Lead Dentist Profile */}
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                  <ClinicalPhoto
                    src="/src/assets/images/dentist_saira_lone_1796314183220.jpg"
                    alt="Dr. Saira Lone, Lead Dental Surgeon at Lone's Dental Clinic Faisalabad"
                    fallbackTitle="Dr. Saira Lone — Lead Dental Surgeon"
                    className="w-full h-full object-cover object-[50%_10%]"
                  />
                </div>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-semibold tracking-wider text-teal-700 dark:text-teal-400 mb-2">
                  {copy.specialists.eyebrow}
                </p>
                <h2
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-3"
                  style={{ textWrap: 'balance' }}
                >
                  {copy.specialists.heading}
                </h2>

                <div className="mt-6 pt-6 border-t border-slate-200 dark:border-slate-800">
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white">
                    {CLINIC_INFO.leadDentist}
                  </h3>
                  <p className="text-sm font-medium text-teal-700 dark:text-teal-400 mt-1">
                    {CLINIC_INFO.qualifications}
                  </p>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">
                    {copy.specialists.role}
                  </p>
                  <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed mt-4 max-w-2xl">
                    {copy.specialists.bio}
                  </p>
                </div>
              </div>
            </div>

            {/* Sterilization & Clinical Safety Standards */}
            <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center pt-8 border-t border-slate-200 dark:border-slate-800">
              <div className="lg:col-span-7 order-2 lg:order-1">
                <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900 dark:text-white mb-6">
                  {copy.specialists.standardsHeading}
                </h3>
                <div className="space-y-6">
                  {copy.specialists.standards.map((std, idx) => (
                    <div
                      key={std.title}
                      className="flex gap-4 pb-5 border-b border-slate-200/80 dark:border-slate-800 last:border-b-0 last:pb-0"
                    >
                      <span className="font-mono-num text-sm font-semibold text-teal-700 dark:text-teal-400 pt-0.5 shrink-0">
                        0{idx + 1}.
                      </span>
                      <div>
                        <h4 className="font-display text-base font-semibold text-slate-900 dark:text-white">
                          {std.title}
                        </h4>
                        <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mt-1">
                          {std.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 order-1 lg:order-2">
                <div className="aspect-[4/3] w-full overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900">
                  <ClinicalPhoto
                    src="/src/assets/images/sterilization_autoclave_room_1796314183525.jpg"
                    alt="Class-B autoclave sterilization bay and sealed instrument pouches at Lone's Dental Clinic"
                    fallbackTitle="100% Class-B Autoclave Sterilization Suite"
                    className="w-full h-full object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4. SMILE GALLERY — INTERACTIVE BEFORE / AFTER CASE VIEWER */}
        <section
          id="gallery"
          className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D131F] py-16 lg:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl mb-10">
              <p className="text-xs font-semibold tracking-wider text-teal-700 dark:text-teal-400 mb-2">
                {copy.gallery.eyebrow}
              </p>
              <h2
                className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-3"
                style={{ textWrap: 'balance' }}
              >
                {copy.gallery.heading}
              </h2>
              <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed">
                {copy.gallery.sub}
              </p>
            </div>

            <div className="grid lg:grid-cols-12 gap-8 items-start">
              {/* Case Selector List */}
              <div className="lg:col-span-5 space-y-3">
                {SMILE_CASES.map((c, idx) => {
                  const selected = idx === activeCaseIndex;
                  return (
                    <button
                      key={c.id}
                      type="button"
                      onClick={() => {
                        setActiveCaseIndex(idx);
                        setSliderPosition(50);
                      }}
                      className={`w-full text-start p-5 rounded-xl border transition-colors ${
                        selected
                          ? 'bg-teal-50/70 dark:bg-teal-950/40 border-teal-600 dark:border-teal-500'
                          : 'bg-[#FAFBFD] dark:bg-[#111827] border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 text-xs font-mono-num text-slate-500 dark:text-slate-400 mb-1">
                        <span>Case 0{idx + 1}</span>
                        <span>{c.duration}</span>
                      </div>
                      <p className="font-display text-base font-semibold text-slate-900 dark:text-white">
                        {c.title[language]}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-300 mt-1.5 leading-relaxed">
                        {c.summary[language]}
                      </p>
                    </button>
                  );
                })}
              </div>

              {/* Interactive Before / After Comparison Slider */}
              <div className="lg:col-span-7">
                <SmileComparisonVisual type={activeCase.type} splitPercent={sliderPosition} />

                <div className="mt-4 flex items-center justify-between text-xs font-medium text-slate-600 dark:text-slate-300">
                  <span>{activeCase.beforeLabel[language]}</span>
                  <span className="font-mono-num text-teal-700 dark:text-teal-400">
                    {copy.gallery.sliderHint} ({sliderPosition}%)
                  </span>
                  <span>{activeCase.afterLabel[language]}</span>
                </div>

                <input
                  type="range"
                  min={5}
                  max={95}
                  value={sliderPosition}
                  onChange={(e) => setSliderPosition(Number(e.target.value))}
                  aria-label="Compare before and after dental treatment state"
                  className="w-full mt-2 accent-teal-600 cursor-pointer"
                />
              </div>
            </div>
          </div>
        </section>

        {/* 5. INTERACTIVE APPOINTMENT BOOKING & WHATSAPP CONFIRMATION */}
        <section
          id="book"
          className="border-t border-slate-200 dark:border-slate-800 py-16 lg:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="grid lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="text-xs font-semibold tracking-wider text-teal-700 dark:text-teal-400 mb-2">
                  {copy.booking.eyebrow}
                </p>
                <h2
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white mb-4"
                  style={{ textWrap: 'balance' }}
                >
                  {copy.booking.heading}
                </h2>
                <p className="text-base text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
                  {copy.booking.sub}
                </p>

                <div className="p-5 rounded-xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] space-y-3 text-sm">
                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0 mt-0.5" />
                    <span className="text-slate-700 dark:text-slate-200">{CLINIC_INFO.address}</span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Clock className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                    <span className="text-slate-700 dark:text-slate-200 font-mono-num">
                      Sat – Thu · 4:00 PM – 9:30 PM (Friday Closed)
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <Phone className="w-4 h-4 text-teal-600 dark:text-teal-400 shrink-0" />
                    <a
                      href={`tel:${CLINIC_INFO.phoneRaw}`}
                      className="font-mono-num font-semibold text-teal-700 dark:text-teal-400 hover:underline"
                    >
                      {CLINIC_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <form
                  onSubmit={handleBookingSubmit}
                  className="p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] space-y-5"
                >
                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="patient-name"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                      >
                        {copy.booking.fullName}
                      </label>
                      <input
                        id="patient-name"
                        type="text"
                        required
                        value={booking.fullName}
                        onChange={(e) =>
                          setBooking((prev) => ({ ...prev, fullName: e.target.value }))
                        }
                        placeholder={copy.booking.fullNamePh}
                        className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="patient-phone"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                      >
                        {copy.booking.phone}
                      </label>
                      <input
                        id="patient-phone"
                        type="tel"
                        required
                        value={booking.phone}
                        onChange={(e) =>
                          setBooking((prev) => ({ ...prev, phone: e.target.value }))
                        }
                        placeholder={copy.booking.phonePh}
                        className="font-mono-num w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="treatment-select"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                    >
                      {copy.booking.treatment}
                    </label>
                    <select
                      id="treatment-select"
                      value={booking.treatmentId}
                      onChange={(e) =>
                        setBooking((prev) => ({ ...prev, treatmentId: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                    >
                      {TREATMENTS.map((tr) => (
                        <option key={tr.id} value={tr.id}>
                          {tr.title[language]} — {formatFee(tr.feePKR, currency)}
                        </option>
                      ))}
                    </select>
                  </div>

                  <div className="grid sm:grid-cols-2 gap-5">
                    <div>
                      <label
                        htmlFor="preferred-date"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                      >
                        {copy.booking.date}
                      </label>
                      <input
                        id="preferred-date"
                        type="date"
                        required
                        min={new Date().toISOString().split('T')[0]}
                        value={booking.date}
                        onChange={(e) =>
                          setBooking((prev) => ({ ...prev, date: e.target.value }))
                        }
                        className="font-mono-num w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="preferred-time"
                        className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                      >
                        {copy.booking.timeSlot}
                      </label>
                      <select
                        id="preferred-time"
                        value={booking.timeSlot}
                        onChange={(e) =>
                          setBooking((prev) => ({ ...prev, timeSlot: e.target.value }))
                        }
                        className="font-mono-num w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  {isSelectedFriday && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-amber-800 dark:text-amber-300 bg-amber-50 dark:bg-amber-950/50 border border-amber-200 dark:border-amber-800 rounded-lg px-3.5 py-2.5"
                    >
                      {copy.booking.fridayWarning}
                    </p>
                  )}

                  <div>
                    <label
                      htmlFor="urgency-level"
                      className="block text-xs font-semibold text-slate-700 dark:text-slate-200 mb-1.5"
                    >
                      {copy.booking.urgency}
                    </label>
                    <select
                      id="urgency-level"
                      value={booking.urgency}
                      onChange={(e) =>
                        setBooking((prev) => ({ ...prev, urgency: e.target.value }))
                      }
                      className="w-full px-3.5 py-2.5 rounded-lg border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 text-sm text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-teal-600"
                    >
                      {copy.booking.urgencies.map((u) => (
                        <option key={u.value} value={u.value}>
                          {u.label}
                        </option>
                      ))}
                    </select>
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="text-xs font-medium text-rose-700 dark:text-rose-300 bg-rose-50 dark:bg-rose-950/50 border border-rose-200 dark:border-rose-800 rounded-lg px-3.5 py-2.5"
                    >
                      {formError}
                    </p>
                  )}

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 px-6 py-3.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 rounded-lg transition-colors"
                  >
                    <Calendar className="w-4 h-4" />
                    <span>{copy.booking.submitBtn}</span>
                  </button>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* 6. VERIFIED GOOGLE PATIENT REVIEWS, TIMINGS & EMBEDDED MAP */}
        <section
          id="reviews"
          className="border-t border-slate-200 dark:border-slate-800 bg-white dark:bg-[#0D131F] py-16 lg:py-20"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
              <div className="max-w-2xl">
                <p className="text-xs font-semibold tracking-wider text-teal-700 dark:text-teal-400 mb-2">
                  {copy.reviews.eyebrow}
                </p>
                <h2
                  className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 dark:text-white"
                  style={{ textWrap: 'balance' }}
                >
                  {copy.reviews.heading}
                </h2>
              </div>

              <div className="flex items-center gap-3 text-sm font-medium text-slate-700 dark:text-slate-200">
                <div className="flex items-center gap-1 text-amber-500" aria-label="4.8 out of 5 stars">
                  {[0, 1, 2, 3, 4].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <span className="font-mono-num font-semibold">
                  {CLINIC_INFO.rating} / 5.0
                </span>
                <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
                  ·
                </span>
                <span className="text-slate-500 dark:text-slate-400">
                  {CLINIC_INFO.reviewCount} {copy.reviews.verifiedGoogle}
                </span>
              </div>
            </div>

            {/* Real Google Maps Patient Reviews */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-14">
              {GOOGLE_REVIEWS.map((rev) => (
                <article
                  key={rev.id}
                  className="p-6 rounded-xl border border-slate-200 dark:border-slate-800 bg-[#FAFBFD] dark:bg-[#111827] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between gap-3 mb-4">
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-teal-700 dark:bg-teal-600 text-white font-display text-sm font-bold flex items-center justify-center shrink-0">
                          {rev.initials}
                        </div>
                        <div>
                          <h3 className="font-display text-sm font-semibold text-slate-900 dark:text-white">
                            {rev.author}
                          </h3>
                          <p className="text-xs text-slate-500 dark:text-slate-400">
                            {rev.treatmentLabel} · {rev.timeAgo}
                          </p>
                        </div>
                      </div>

                      <div
                        className="flex items-center gap-0.5 text-amber-500 shrink-0"
                        aria-label={`${rev.rating} out of 5 stars`}
                      >
                        {Array.from({ length: rev.rating }).map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-current" />
                        ))}
                      </div>
                    </div>

                    <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                      “{rev.text}”
                    </p>
                  </div>
                </article>
              ))}
            </div>

            {/* Clinic Schedule & Embedded Interactive Map */}
            <div
              id="contact"
              className="grid lg:grid-cols-12 gap-8 items-stretch pt-8 border-t border-slate-200 dark:border-slate-800"
            >
              {/* Hours Table */}
              <div className="lg:col-span-5 p-6 sm:p-8 rounded-2xl border border-slate-200 dark:border-slate-800 bg-[#FAFBFD] dark:bg-[#111827] flex flex-col justify-between">
                <div>
                  <h3 className="font-display text-xl font-bold text-slate-900 dark:text-white mb-2">
                    {copy.reviews.timingsTitle}
                  </h3>
                  <p className="text-xs text-slate-500 dark:text-slate-400 mb-6">
                    {CLINIC_INFO.address}
                  </p>

                  <dl className="divide-y divide-slate-200 dark:divide-slate-800 text-sm">
                    {CLINIC_INFO.hours.map((row) => (
                      <div
                        key={row.dayKey}
                        className="py-3 flex items-center justify-between gap-4"
                      >
                        <dt className="font-medium text-slate-700 dark:text-slate-300">
                          {copy.reviews.days[row.dayKey]}
                        </dt>
                        <dd
                          className={`font-mono-num ${
                            row.open
                              ? 'text-slate-900 dark:text-white font-medium'
                              : 'text-rose-600 dark:text-rose-400 font-medium'
                          }`}
                        >
                          {row.hours}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>

                <div className="mt-6 pt-5 border-t border-slate-200 dark:border-slate-800 flex flex-wrap gap-3">
                  <a
                    href={CLINIC_INFO.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 px-4 py-2.5 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 rounded-lg transition-colors"
                  >
                    <MapPin className="w-4 h-4" />
                    <span>{copy.reviews.directionsBtn}</span>
                    <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                  </a>
                </div>
              </div>

              {/* Embedded Google Maps Location */}
              <div className="lg:col-span-7 overflow-hidden rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-100 dark:bg-slate-900 min-h-[340px]">
                <iframe
                  title="Lone's Dental Clinic — Google Maps Location in Faisalabad"
                  src={`https://maps.google.com/maps?q=${CLINIC_INFO.coordinates.lat},${CLINIC_INFO.coordinates.lng}&z=16&output=embed`}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full min-h-[360px] border-0"
                />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 dark:border-slate-800 bg-[#FAFBFD] dark:bg-[#090D16] py-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 font-display text-base font-bold text-slate-900 dark:text-white">
              <ClinicBrandMark className="w-5 h-5 text-teal-600 dark:text-teal-400" />
              <span>{CLINIC_INFO.name}</span>
            </div>
            <p className="text-xs text-slate-600 dark:text-slate-400 mt-1.5 max-w-md">
              {CLINIC_INFO.address}
            </p>
            <p className="text-xs text-slate-500 dark:text-slate-500 mt-1">
              © {new Date().getFullYear()} {copy.footer.rights}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-5 text-xs font-medium text-slate-600 dark:text-slate-300">
            <a
              href={`tel:${CLINIC_INFO.phoneRaw}`}
              className="font-mono-num hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
            >
              {CLINIC_INFO.phoneDisplay}
            </a>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
              ·
            </span>
            <a
              href={buildWhatsappHref()}
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-teal-700 dark:hover:text-teal-400 transition-colors"
            >
              WhatsApp Desk
            </a>
            <span aria-hidden="true" className="text-slate-300 dark:text-slate-700">
              ·
            </span>
            <button
              type="button"
              onClick={() => setPrivacyOpen(true)}
              className="hover:text-teal-700 dark:hover:text-teal-400 underline underline-offset-4 transition-colors"
            >
              {copy.footer.privacyBtn}
            </button>
          </div>
        </div>
      </footer>

      {/* Appointment Confirmation Modal */}
      {confirmedBooking && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="booking-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-7 shadow-xl">
            <div className="flex items-start justify-between gap-4 mb-4">
              <div className="flex items-center gap-2.5 text-teal-700 dark:text-teal-400">
                <ShieldCheck className="w-6 h-6" />
                <h3
                  id="booking-modal-title"
                  className="font-display text-lg font-bold text-slate-900 dark:text-white"
                >
                  {copy.booking.modalTitle}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setConfirmedBooking(null)}
                aria-label="Close confirmation modal"
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-5">
              {copy.booking.modalSubtitle}
            </p>

            <dl className="rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900 p-4 space-y-2 text-xs sm:text-sm mb-6">
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500 dark:text-slate-400">Patient</dt>
                <dd className="font-medium text-slate-900 dark:text-white">
                  {confirmedBooking.fullName}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500 dark:text-slate-400">Phone</dt>
                <dd className="font-mono-num font-medium text-slate-900 dark:text-white">
                  {confirmedBooking.phone}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500 dark:text-slate-400">Treatment</dt>
                <dd className="font-medium text-slate-900 dark:text-white text-end">
                  {TREATMENTS.find((t) => t.id === confirmedBooking.treatmentId)?.title[language]}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500 dark:text-slate-400">Date &amp; Time</dt>
                <dd className="font-mono-num font-medium text-slate-900 dark:text-white">
                  {confirmedBooking.date} · {confirmedBooking.timeSlot}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-slate-500 dark:text-slate-400">Urgency</dt>
                <dd className="font-medium text-slate-900 dark:text-white">
                  {confirmedBooking.urgency}
                </dd>
              </div>
            </dl>

            <div className="flex flex-col sm:flex-row gap-3">
              <a
                href={buildConfirmedWhatsappUrl(confirmedBooking)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 inline-flex items-center justify-center gap-2 px-4 py-3 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 rounded-lg transition-colors"
              >
                <MessageCircle className="w-4 h-4" />
                <span>{copy.booking.sendWhatsappBtn}</span>
              </a>
              <button
                type="button"
                onClick={() => setConfirmedBooking(null)}
                className="px-4 py-3 text-sm font-semibold text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors"
              >
                {copy.booking.closeBtn}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Privacy Policy Modal */}
      {privacyOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-2xl border border-slate-200 dark:border-slate-800 bg-white dark:bg-[#111827] p-6 sm:p-7 shadow-xl">
            <div className="flex items-center justify-between gap-4 mb-4">
              <h3
                id="privacy-modal-title"
                className="font-display text-lg font-bold text-slate-900 dark:text-white"
              >
                {copy.footer.privacyTitle}
              </h3>
              <button
                type="button"
                onClick={() => setPrivacyOpen(false)}
                aria-label="Close privacy policy"
                className="p-1 rounded-lg text-slate-400 hover:text-slate-700 dark:hover:text-slate-200"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-300 leading-relaxed mb-6">
              {copy.footer.privacyBody}
            </p>
            <button
              type="button"
              onClick={() => setPrivacyOpen(false)}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-teal-700 hover:bg-teal-800 dark:bg-teal-600 dark:hover:bg-teal-500 rounded-lg transition-colors"
            >
              {copy.booking.closeBtn}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
