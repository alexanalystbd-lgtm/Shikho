import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Landmark,
  BookOpen,
  GraduationCap,
  Calendar,
  MapPin,
  Users,
  ExternalLink,
  CheckCircle2,
  ClipboardCheck,
  Award,
  ArrowRight,
  Sparkles,
  Clock,
  Globe,
  Zap,
} from 'lucide-react';
import {
  CircularItem,
  getBundleProducts,
  getCircularSourceHost,
  getCircularStatus,
  NOTE_BUNDLES,
  NoteBundleItem,
  PageId,
  PRODUCTS,
  ProductItem,
  sortCircularsByRecency,
} from '../data/exposeData';
import { useLanguage } from '../i18n/LanguageContext';

export type AdmissionTrackId =
  | 'all'
  | 'university'
  | 'college'
  | 'school';

interface AdmissionViewProps {
  circulars: CircularItem[];
  initialFocus?: string;
  onOpenProduct: (product: ProductItem) => void;
  onOpenBundle: (bundle: NoteBundleItem) => void;
  onOpenCircular: (circular: CircularItem) => void;
  onNavigate: (page: PageId) => void;
}

interface TrackCard {
  id: Exclude<AdmissionTrackId, 'all'>;
  bn: string;
  en: string;
  subBn: string;
  subEn: string;
  bgClass: string;
  iconColor: string;
  activeBorder: string;
  icon: React.ComponentType<{ className?: string }>;
}

const ADMISSION_TRACKS: TrackCard[] = [
  {
    id: 'university',
    bn: 'বিশ্ববিদ্যালয় ভর্তি',
    en: 'University',
    subBn: 'ঢাবি, জাবি, রাবি ও গুচ্ছ',
    subEn: 'DU, JU, RU & GST Cluster',
    bgClass: 'bg-[#F5F3FF]',
    iconColor: 'text-[#7C3AED]',
    activeBorder: 'border-[#7C3AED] ring-2 ring-[#7C3AED]/20',
    icon: Landmark,
  },
  {
    id: 'college',
    bn: 'কলেজ ভর্তি',
    en: 'College',
    subBn: 'নটর ডেম, হলি ক্রস ও XI',
    subEn: 'NDC, HCC & XI Central',
    bgClass: 'bg-[#F0FDF4]',
    iconColor: 'text-[#16A34A]',
    activeBorder: 'border-[#16A34A] ring-2 ring-[#16A34A]/20',
    icon: GraduationCap,
  },
  {
    id: 'school',
    bn: 'মাধ্যমিক ও স্কুল ভর্তি',
    en: 'Secondary School',
    subBn: 'ক্যাডেট ও সরকারি স্কুল',
    subEn: 'Cadet & Govt Schools',
    bgClass: 'bg-[#EFF6FF]',
    iconColor: 'text-[#2563EB]',
    activeBorder: 'border-[#2563EB] ring-2 ring-[#2563EB]/20',
    icon: BookOpen,
  },
];

const ADMISSION_RESULTS = [
  {
    id: 'res-du',
    titleBn: 'ঢাকা বিশ্ববিদ্যালয় ক ও খ ইউনিট ফলাফল',
    titleEn: 'Dhaka University Ka & Kha Unit Result',
    statusBn: '● প্রকাশিত',
    statusEn: '● PUBLISHED',
    statusTone: 'bg-emerald-50 text-emerald-700 border-emerald-200',
    metaBn: 'মেরিট পজিশন ও সাবজেক্ট চয়েস চলছে',
    metaEn: 'Merit list & subject choice active',
    url: 'https://admission.eis.du.ac.bd',
  },
  {
    id: 'res-gst',
    titleBn: 'GST গুচ্ছ বিশ্ববিদ্যালয় সমন্বিত মেধাতালিকা',
    titleEn: 'GST Cluster University Integrated Merit List',
    statusBn: '● সক্রিয়',
    statusEn: '● ACTIVE',
    statusTone: 'bg-blue-50 text-[#2540C8] border-blue-200',
    metaBn: '২৪টি সাধারণ ও বিজ্ঞান বিশ্ববিদ্যালয়ের বিষয় বরাদ্দ',
    metaEn: 'Subject allocation across 24 cluster universities',
    url: 'https://gstadmission.ac.bd',
  },
  {
    id: 'res-xi',
    titleBn: 'একাদশ শ্রেণি ভর্তি ১ম–৩য় ধাপের ফলাফল',
    titleEn: 'HSC Class XI Central Admission Phase 1–3',
    statusBn: '● সক্রিয়',
    statusEn: '● ACTIVE',
    statusTone: 'bg-blue-50 text-[#2540C8] border-blue-200',
    metaBn: 'নিশ্চিতকরণ ও কলেজ রিপোর্টিং নির্দেশিকা',
    metaEn: 'Confirmation & college reporting notice',
    url: 'https://xiclassadmission.gov.bd',
  },
  {
    id: 'res-gsa',
    titleBn: 'সরকারি মাধ্যমিক ও ক্যাডেট স্কুল ভর্তি ফলাফল',
    titleEn: 'Govt Secondary & Cadet School Admission Result',
    statusBn: '▲ আসন্ন',
    statusEn: '▲ UPCOMING',
    statusTone: 'bg-amber-50 text-amber-800 border-amber-200',
    metaBn: 'লটারি ও লিখিত মেধাতালিকা প্রকাশের সূচি',
    metaEn: 'Central lottery and merit list update',
    url: 'https://gsa.teletalk.com.bd',
  },
];

export const AdmissionView: React.FC<AdmissionViewProps> = ({
  circulars,
  initialFocus,
  onOpenProduct,
  onOpenBundle,
  onOpenCircular,
  onNavigate,
}) => {
  const { lang, t } = useLanguage();
  const [activeTrack, setActiveTrack] = useState<AdmissionTrackId>('all');

  const circularsRef = useRef<HTMLElement | null>(null);
  const resultsRef = useRef<HTMLDivElement | null>(null);
  const guidelinesRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    if (!initialFocus) {
      setActiveTrack('all');
      return;
    }
    const lower = initialFocus.toLowerCase();
    if (
      lower === 'university' ||
      lower === 'college' ||
      lower === 'school'
    ) {
      setActiveTrack(lower);
    } else {
      setActiveTrack('all');
      setTimeout(() => {
        if (lower === 'circulars') {
          circularsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (lower === 'results') {
          resultsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        } else if (lower === 'guidelines') {
          guidelinesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }, 60);
    }
  }, [initialFocus]);

  const admissionCirculars = useMemo(() => {
    const base = sortCircularsByRecency(
      circulars.filter((c) => c.kind === 'admission' && getCircularStatus(c) !== 'expired'),
    );
    if (activeTrack === 'all') return base;
    const filtered = base.filter((c) =>
      c.category.toLowerCase().includes(activeTrack),
    );
    return filtered.length > 0 ? filtered : base;
  }, [circulars, activeTrack]);

  const admissionProducts = useMemo(() => {
    if (activeTrack === 'all') {
      return PRODUCTS.filter(
        (p) =>
          p.category === 'university' ||
          p.category === 'college' ||
          p.id === 'english-grammar-handbook',
      );
    }
    const matched = PRODUCTS.filter((p) => p.category === activeTrack);
    return matched.length > 0 ? matched : PRODUCTS.slice(0, 4);
  }, [activeTrack]);

  return (
    <div className="bg-[#F8FAFC] overflow-x-hidden">
      {/* 1. Compact Admission Hero Banner */}
      <section className="bg-gradient-to-br from-[#EBF4FD] via-[#D5E9FC] to-[#F5F9FE] border-b border-[#E2ECF7]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-7 sm:py-9 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 border border-[#DCEBFA] text-xs font-bold text-[#C02080]">
              <Sparkles className="w-3.5 h-3.5 text-[#C02080]" />
              <span>{t('এডমিশন কর্নার ২০২৬–২৭', 'Admission Portal · 2026–27 Cycle')}</span>
            </div>

            <h1 className="font-display text-2xl sm:text-[34px] font-extrabold text-[#1E2557] tracking-tight leading-[1.15] [text-wrap:balance]">
              {t(
                'বিশ্ববিদ্যালয়, কলেজ ও মাধ্যমিক ভর্তির পূর্ণাঙ্গ প্রস্তুতি',
                'Complete Admission Guide for University, College & School',
              )}
            </h1>

            <p className="text-sm text-[#4B526E] max-w-xl leading-relaxed">
              {t(
                'সর্বশেষ ভর্তি বিজ্ঞপ্তি, ফলাফল আপডেট, জিপিএ যোগ্যতা ও বিষয়ভিত্তিক হ্যান্ডনোট নিয়ে নিশ্চিত করুন আপনার কাঙ্ক্ষিত ক্যাম্পাসে আসন।',
                'Track official admission circulars, live merit results, GPA eligibility rules, and high-yield admission handnotes across University, College & Cadet tracks.',
              )}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() =>
                  circularsRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
                }
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t('ভর্তি বিজ্ঞপ্তি ও ফলাফল', 'Circulars & Results')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('model-test')}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#C02080] text-[#C02080] hover:text-white border border-[#C02080] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <ClipboardCheck className="w-4 h-4" />
                <span>{t('এডমিশন মডেল টেস্ট', 'Admission Mock Test')}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-gradient-to-br from-[#10153A] via-[#1E2557] to-[#2540C8] text-white p-5 shadow-md space-y-3.5">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-[#F472B6] uppercase tracking-wider">
                  {t('ভর্তি সেশন ২০২৬–২৭', 'Live Seat Snapshot')}
                </span>
                <Award className="w-5 h-5 text-[#FFF7E3]" />
              </div>
              <div className="grid grid-cols-2 gap-3">
                {[
                  { num: '5,965+', label: t('ঢাকা বিশ্ববিদ্যালয় আসন', 'DU Honors Seats') },
                  { num: '21,500+', label: t('গুচ্ছ বিশ্ববিদ্যালয় আসন', 'GST Cluster Seats') },
                  { num: 'XI Central', label: t('কলেজ ভর্তি পোর্টাল', 'College Portal') },
                  { num: '100%', label: t('অফিশিয়াল পোর্টাল লিংক', 'Verified Portals') },
                ].map((box) => (
                  <div
                    key={box.label}
                    className="rounded-xl bg-white/10 border border-white/15 p-3"
                  >
                    <p className="font-display text-lg font-extrabold text-white tabular-nums">
                      {box.num}
                    </p>
                    <p className="text-[11px] text-slate-200">{box.label}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 space-y-12">
        {/* 2. Admission Tracks */}
        <section className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#1E2557]">
              {t('ভর্তি ট্র্যাক নির্বাচন করুন', 'Choose Your Admission Track')}
            </h2>
            {activeTrack !== 'all' && (
              <button
                type="button"
                onClick={() => setActiveTrack('all')}
                className="text-xs font-semibold text-[#C02080] hover:text-[#9E1667] cursor-pointer"
              >
                {t('সবগুলো দেখুন', 'Show All Tracks')}
              </button>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {ADMISSION_TRACKS.map((track) => {
              const Icon = track.icon;
              const isSelected = activeTrack === track.id;
              return (
                <button
                  key={track.id}
                  type="button"
                  onClick={() => setActiveTrack(isSelected ? 'all' : track.id)}
                  className={`rounded-2xl p-4 bg-white border transition-all text-left flex flex-col gap-2.5 cursor-pointer hover:-translate-y-0.5 hover:shadow-md ${
                    isSelected
                      ? track.activeBorder
                      : 'border-[#E2E8F0] hover:border-[#C02080]/45'
                  }`}
                >
                  <span
                    className={`w-10 h-10 rounded-xl ${track.bgClass} ${track.iconColor} flex items-center justify-center`}
                  >
                    <Icon className="w-5 h-5" />
                  </span>
                  <div>
                    <h3 className="font-display text-sm font-bold text-[#1E2557]">
                      {lang === 'BN' ? track.bn : track.en}
                    </h3>
                    <p className="text-[11px] text-[#5A5F76] mt-0.5">
                      {lang === 'BN' ? track.subBn : track.subEn}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {/* 3. Live Admission Circulars + Admission Results */}
        <section ref={circularsRef} className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          <div className="lg:col-span-7 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-extrabold text-[#1E2557]">
                {t('সর্বশেষ ভর্তি বিজ্ঞপ্তিসমূহ', 'Live Admission Circulars')}
              </h2>
              <button
                type="button"
                onClick={() => onNavigate('jobs')}
                className="text-xs font-bold text-[#2540C8] hover:text-[#C02080] cursor-pointer"
              >
                {t('সব বিজ্ঞপ্তি →', 'Full Circular Board →')}
              </button>
            </div>

            <div className="space-y-4">
              {admissionCirculars.map((item) => {
                const status = getCircularStatus(item);
                const sourceHost = getCircularSourceHost(item.applyUrl);
                return (
                  <article
                    key={item.id}
                    className="bg-white rounded-2xl border border-[#E2E8F0] p-5 hover:shadow-md transition-all space-y-3.5"
                  >
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-bold text-[#2540C8] inline-flex items-center gap-1.5">
                          <GraduationCap className="w-4 h-4" />
                          <span>{item.category}</span>
                        </span>
                        <span
                          className={`inline-flex items-center gap-1 px-2 py-0.5 rounded-md border text-[11px] font-bold ${
                            status === 'upcoming'
                              ? 'bg-amber-50 text-amber-800 border-amber-200'
                              : 'bg-emerald-50 text-emerald-700 border-emerald-200'
                          }`}
                        >
                          {status === 'upcoming' ? (
                            <Clock className="w-3 h-3" />
                          ) : (
                            <CheckCircle2 className="w-3 h-3" />
                          )}
                          <span>
                            {status === 'upcoming'
                              ? t('আসন্ন', 'Upcoming')
                              : t('চলমান', 'Active')}
                          </span>
                        </span>
                      </div>
                      <span className="text-[#5A5F76] tabular-nums">
                        {t('প্রকাশ:', 'Published:')} {item.date}
                      </span>
                    </div>

                    <div>
                      <h3 className="font-display text-base sm:text-lg font-bold text-[#1E2557]">
                        {item.title}
                      </h3>
                      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 mt-0.5 text-xs sm:text-sm">
                        <span className="font-medium text-[#4B526E]">
                          {item.organization}
                        </span>
                        <span className="inline-flex items-center gap-1 text-xs text-[#2540C8] font-medium">
                          <Globe className="w-3.5 h-3.5 shrink-0" />
                          <span>{t('উৎস:', 'Source:')} {sourceHost}</span>
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-[#5A5F76] mt-1.5 line-clamp-2">
                        {item.summary}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 text-xs text-[#4B526E] pt-2 border-t border-[#ECEEF6]">
                      <span className="inline-flex items-center gap-1.5 tabular-nums">
                        <Users className="w-3.5 h-3.5 text-[#2540C8]" />
                        {item.vacancies}
                      </span>
                      <span className="inline-flex items-center gap-1.5 tabular-nums font-semibold text-[#C02080]">
                        <Calendar className="w-3.5 h-3.5" />
                        {t('শেষ তারিখ:', 'Deadline:')} {item.deadline}
                      </span>
                      <span className="inline-flex items-center gap-1.5 truncate">
                        <MapPin className="w-3.5 h-3.5 text-[#5A5F76]" />
                        {item.location}
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
                      <button
                        type="button"
                        onClick={() => onOpenCircular(item)}
                        className="px-4 py-2 rounded-xl bg-[#EBF4FD] hover:bg-[#C02080] text-[#2540C8] hover:text-white text-xs font-semibold transition-colors cursor-pointer"
                      >
                        {t('বিস্তারিত দেখুন', 'View Full Circular')}
                      </button>
                      <a
                        href={item.applyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E2557] hover:text-[#C02080]"
                      >
                        <span>{t('অফিশিয়াল পোর্টাল', 'Official Portal')}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Right Column: Admission Results & Merit Board */}
          <div ref={resultsRef} className="lg:col-span-5 space-y-4">
            <h2 className="font-display text-xl font-extrabold text-[#1E2557]">
              {t('ভর্তি ফলাফল ও মেরিট আপডেট', 'Admission Results & Merit Board')}
            </h2>

            <div className="bg-white rounded-2xl border border-[#E2E8F0] divide-y divide-[#ECEEF6]">
              {ADMISSION_RESULTS.map((res) => (
                <div key={res.id} className="p-4 sm:p-5 space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <h3 className="font-display text-sm font-bold text-[#1E2557] leading-snug">
                      {lang === 'BN' ? res.titleBn : res.titleEn}
                    </h3>
                    <span
                      className={`px-2 py-0.5 rounded-md border text-[10px] font-bold whitespace-nowrap shrink-0 ${res.statusTone}`}
                    >
                      {lang === 'BN' ? res.statusBn : res.statusEn}
                    </span>
                  </div>
                  <p className="text-xs text-[#5A5F76]">
                    {lang === 'BN' ? res.metaBn : res.metaEn}
                  </p>
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-[#2540C8] hover:text-[#C02080]"
                  >
                    <span>{t('ফলাফল চেক করুন', 'Check Result Portal')}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* 4. Admission Preparation Books & Handnotes */}
        <section className="space-y-5">
          <div className="flex items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E2557]">
                {t('এডমিশন প্রস্তুতির হ্যান্ডনোট ও গাইড', 'Admission Prep Ebooks & Handnotes')}
              </h2>
              <p className="text-xs sm:text-sm text-[#5A5F76] mt-0.5">
                {t(
                  'বিশ্ববিদ্যালয় ও কলেজ ভর্তি পরীক্ষার বিগত বছরের প্রশ্নব্যাংক ও শর্টকাট নোট',
                  'High-yield concept digests and solved archives tailored for university and college admissions',
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('ebooks')}
              className="text-xs sm:text-sm font-bold text-[#2540C8] hover:text-[#C02080] inline-flex items-center gap-1 cursor-pointer"
            >
              <span>{t('ই-বুক স্টোর', 'All Ebooks')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-5">
            {admissionProducts.map((product) => {
              const discountPct = Math.max(
                0,
                Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100),
              );
              return (
                <article
                  key={product.id}
                  className="group bg-white rounded-2xl border border-[#E2E8F0] p-3.5 hover:shadow-lg hover:border-[#2540C8]/35 transition-all flex flex-col h-full"
                >
                  <button
                    type="button"
                    onClick={() => onOpenProduct(product)}
                    className="relative w-full aspect-[3/4] rounded-xl bg-[#F4F5FA] overflow-hidden cursor-pointer block"
                  >
                    {discountPct > 0 && (
                      <span className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded-md bg-[#C02080] text-white text-[11px] font-bold tabular-nums shadow-xs">
                        -{discountPct}%
                      </span>
                    )}
                    <img
                      src={product.image}
                      alt={`${product.title} — ${product.type} cover`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-150"
                    />
                  </button>
                  <div className="pt-3.5 flex-1 flex flex-col gap-2">
                    <p className="text-[11px] font-semibold text-[#C02080] truncate">
                      {product.type} · {product.classLabel}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="text-left block w-full cursor-pointer"
                    >
                      <h3 className="font-display text-sm sm:text-base font-bold text-[#1E2557] group-hover:text-[#C02080] transition-colors line-clamp-2 min-h-[2.6em] leading-snug">
                        {product.title}
                      </h3>
                    </button>

                    <div className="mt-auto pt-2.5 border-t border-[#ECEEF6] space-y-2.5">
                      <div className="flex items-baseline gap-2 tabular-nums">
                        <span className="text-base font-extrabold text-[#2540C8]">
                          ৳{product.price}
                        </span>
                        {product.originalPrice > product.price && (
                          <span className="text-xs text-[#5A5F76]/70 line-through">
                            ৳{product.originalPrice}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => onOpenProduct(product)}
                        className="w-full py-2.5 px-3 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
                      >
                        <Zap className="w-3.5 h-3.5 shrink-0" />
                        <span>{t('এখনই কিনুন', 'Buy Now')}</span>
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>

          {(() => {
            const admissionBundle =
              NOTE_BUNDLES.find((b) =>
                activeTrack === 'school'
                  ? b.id === 'bundle-ssc-complete'
                  : b.id === 'bundle-university-admission',
              ) ?? NOTE_BUNDLES[2];
            const bundleItems = getBundleProducts(admissionBundle);
            const totalPages = bundleItems.reduce((s, p) => s + p.pages, 0);
            const savings = Math.max(
              0,
              admissionBundle.originalTotalPrice - admissionBundle.bundlePrice,
            );
            return (
              <div className="rounded-2xl bg-white border border-[#DCE4F0] p-5 sm:p-6 flex flex-col md:flex-row md:items-center justify-between gap-5 shadow-xs">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="flex items-center -space-x-3 shrink-0">
                    {bundleItems.slice(0, 3).map((p) => (
                      <img
                        key={p.id}
                        src={p.image}
                        alt={p.title}
                        referrerPolicy="no-referrer"
                        className="w-12 h-16 object-cover rounded-lg border-2 border-white shadow-sm"
                      />
                    ))}
                  </div>
                  <div className="min-w-0 space-y-1">
                    <p className="text-[11px] font-bold text-[#C02080] tabular-nums">
                      {t('এডমিশন মেগা বান্ডিল', 'Admission Combo Bundle')} ·{' '}
                      {bundleItems.length} {t('টি নোট', 'Notes')} · {totalPages}{' '}
                      {t('পৃষ্ঠা', 'Pages')}
                    </p>
                    <h3 className="font-display text-base sm:text-lg font-extrabold text-[#1E2557]">
                      {lang === 'BN' ? admissionBundle.titleBn : admissionBundle.titleEn}
                    </h3>
                    <p className="text-xs text-[#5A5F76] truncate">
                      {lang === 'BN'
                        ? admissionBundle.subtitleBn
                        : admissionBundle.subtitleEn}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap items-center gap-4 shrink-0">
                  <div className="tabular-nums">
                    <div className="flex items-baseline gap-2">
                      <span className="font-display text-xl font-extrabold text-[#2540C8]">
                        ৳{admissionBundle.bundlePrice}
                      </span>
                      <span className="text-xs text-[#5A5F76] line-through">
                        ৳{admissionBundle.originalTotalPrice}
                      </span>
                    </div>
                    <p className="text-[11px] font-bold text-[#C02080]">
                      {t(`সাশ্রয় ৳${savings}`, `Save ৳${savings}`)}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenBundle(admissionBundle)}
                    className="px-5 py-2.5 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Zap className="w-3.5 h-3.5" />
                    <span>{t('বান্ডিল প্রিভিউ ও কিনুন', 'Preview & Buy Bundle')}</span>
                  </button>
                </div>
              </div>
            );
          })()}
        </section>

        {/* 5. Admission Guidelines & GPA Eligibility Matrix */}
        <section
          ref={guidelinesRef}
          className="bg-white rounded-3xl border border-[#E2E8F0] p-6 sm:p-8 space-y-5"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
            <div>
              <p className="text-xs font-bold text-[#C02080] uppercase tracking-wider">
                {t('ভর্তি নির্দেশিকা ও যোগ্যতা', 'Admission Guidelines')}
              </p>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E2557] mt-0.5">
                {t(
                  'ন্যূনতম জিপিএ, মানবণ্টন ও নেগেটিভ মার্কিং তথ্য',
                  'Minimum GPA, Marks Pattern & Negative Marking Guide',
                )}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('free-resources')}
              className="px-4 py-2 rounded-xl bg-[#EBF4FD] hover:bg-[#C02080] text-[#2540C8] hover:text-white text-xs font-bold transition-colors cursor-pointer self-start sm:self-auto"
            >
              {t('ভর্তি রোডম্যাপ পিডিএফ ডাউনলোড', 'Download Roadmap PDF')}
            </button>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs sm:text-sm">
              <thead>
                <tr className="border-b border-[#E2E8F0] text-[#1E2557] bg-[#F8FAFC]">
                  <th className="py-3 px-4 font-bold">{t('ভর্তি পরীক্ষা', 'Exam Track')}</th>
                  <th className="py-3 px-4 font-bold">{t('ন্যূনতম জিপিএ', 'Min Combined GPA')}</th>
                  <th className="py-3 px-4 font-bold">{t('পরীক্ষার ধরন ও নম্বর', 'Exam Format')}</th>
                  <th className="py-3 px-4 font-bold">{t('নেগেটিভ মার্কিং', 'Negative Marking')}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#ECEEF6] text-[#4B526E]">
                {[
                  {
                    track: t('ঢাকা বিশ্ববিদ্যালয় (ক/খ/গ)', 'Dhaka University (Ka/Kha/Ga)'),
                    gpa: t('৮.০০ (বিজ্ঞান) / ৭.৫০ (মানবিক/ব্যবসা)', '8.00 (Science) / 7.50 (Arts/Bus)'),
                    format: t('MCQ (৬০) + Written (৪০) + GPA (২০)', 'MCQ (60) + Written (40) + GPA (20)'),
                    neg: t('প্রতি ভুল MCQ -০.২৫', '-0.25 per wrong MCQ'),
                  },
                  {
                    track: t('GST গুচ্ছ বিশ্ববিদ্যালয়', 'GST Cluster Universities'),
                    gpa: t('৮.০০ (বিজ্ঞান) / ৬.৫০–৭.০০ (অন্যান্য)', '8.00 (Science) / 6.50–7.00 (Others)'),
                    format: t('১০০ MCQ (১ ঘণ্টা), পাস ৩০', '100 MCQ (1 hr), Pass Mark 30'),
                    neg: t('প্রতি ভুল MCQ -০.২৫', '-0.25 per wrong MCQ'),
                  },
                  {
                    track: t('একাদশ শ্রেণি ও কলেজ ভর্তি', 'HSC Class XI & College Admission'),
                    gpa: t('এসএসসি / সমমান উত্তীর্ণ (বোর্ড নীতিমালা অনুযায়ী)', 'SSC / Equivalent Pass (Board Policy)'),
                    format: t('মেধা ও চয়েস অর্ডার / লিখিত (NDC/HCC)', 'Merit Choice / Written Test (NDC/HCC)'),
                    neg: t('প্রযোজ্য নয়', 'No Negative Marking'),
                  },
                ].map((row) => (
                  <tr key={row.track} className="hover:bg-[#F8FAFC]">
                    <td className="py-3.5 px-4 font-bold text-[#1E2557]">{row.track}</td>
                    <td className="py-3.5 px-4 tabular-nums">{row.gpa}</td>
                    <td className="py-3.5 px-4">{row.format}</td>
                    <td className="py-3.5 px-4 text-[#C02080] font-semibold">{row.neg}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="pt-2 flex flex-wrap items-center justify-between gap-3 text-xs text-[#5A5F76]">
            <span className="inline-flex items-center gap-1.5">
              <CheckCircle2 className="w-4 h-4 text-[#16A34A]" />
              <span>
                {t(
                  'প্রতিটি বিশ্ববিদ্যালয়ের সর্বশেষ সার্কুলার অনুযায়ী তথ্য যাচাই করে আবেদন করুন।',
                  'Always verify final cutoffs inside the official university prospectus before applying.',
                )}
              </span>
            </span>
            <button
              type="button"
              onClick={() => onNavigate('model-test')}
              className="font-bold text-[#2540C8] hover:text-[#C02080] cursor-pointer"
            >
              {t('এডমিশন মডেল টেস্ট প্র্যাকটিস করুন →', 'Practice Admission Mock Test →')}
            </button>
          </div>
        </section>
      </main>
    </div>
  );
};
