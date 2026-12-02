import React, { useState } from 'react';
import {
  Search,
  ArrowRight,
  BookOpen,
  GraduationCap,
  Landmark,
  Briefcase,
  Megaphone,
  Gift,
  ClipboardCheck,
  ShieldCheck,
  Zap,
  ThumbsUp,
  Headphones,
  Mail,
  Check,
  Layers,
} from 'lucide-react';
import {
  CATEGORIES,
  getBundleProducts,
  NOTE_BUNDLES,
  NoteBundleItem,
  PRODUCTS,
  HERO_STUDENT_IMAGE,
  CategoryKey,
  CircularItem,
  PageId,
  ProductItem,
  getCircularSourceHost,
  getCircularStatus,
  sortCircularsByRecency,
} from '../data/exposeData';
import { useLanguage } from '../i18n/LanguageContext';

interface HomeViewProps {
  circulars: CircularItem[];
  onNavigate: (page: PageId) => void;
  onSelectCategory: (cat: CategoryKey) => void;
  onSearchSubmit: (query: string) => void;
  onOpenCircular: (circular: CircularItem) => void;
  onOpenProduct: (product: ProductItem) => void;
  onOpenBundle: (bundle: NoteBundleItem) => void;
  searchInputRef?: React.RefObject<HTMLInputElement | null>;
}

const CAT_LABELS_BN: Record<string, { title: string; subtitle: string }> = {
  primary: { title: 'প্রাথমিক', subtitle: '১ম–৫ম শ্রেণি' },
  school: { title: 'মাধ্যমিক', subtitle: '৬ষ্ঠ–১০ম শ্রেণি' },
  college: { title: 'কলেজ', subtitle: 'এইচএসসি' },
  university: { title: 'বিশ্ববিদ্যালয়', subtitle: 'ভর্তি প্রস্তুতি' },
  'job-prep': { title: 'চাকরি', subtitle: 'প্রস্তুতি' },
};

export const HomeView: React.FC<HomeViewProps> = ({
  circulars,
  onNavigate,
  onSelectCategory,
  onSearchSubmit,
  onOpenCircular,
  onOpenProduct,
  onOpenBundle,
  searchInputRef,
}) => {
  const { lang, t } = useLanguage();
  const [searchText, setSearchText] = useState('');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const featuredProducts = PRODUCTS.filter((p) => p.featured).slice(0, 4);
  const admissionCirculars = sortCircularsByRecency(
    circulars.filter((c) => c.kind === 'admission' && getCircularStatus(c) !== 'expired'),
  ).slice(0, 3);
  const jobCirculars = sortCircularsByRecency(
    circulars.filter((c) => c.kind === 'job' && getCircularStatus(c) !== 'expired'),
  ).slice(0, 3);

  const renderCategoryIcon = (name: string, colorClass: string) => {
    const props = { className: `w-7 h-7 ${colorClass}` };
    switch (name) {
      case 'primary':
        return <BookOpen {...props} />;
      case 'school':
        return <GraduationCap {...props} />;
      case 'college':
        return <Layers {...props} />;
      case 'university':
        return <Landmark {...props} />;
      default:
        return <Briefcase {...props} />;
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit(searchText.trim());
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  return (
    <main className="bg-[#F8FAFC]">
      {/* Full-Width Single Hero Banner Image with Bilingual Website Text */}
      <section className="relative w-full overflow-hidden border-b border-[#E2ECF7] bg-gradient-to-b from-[#AED4F4] via-[#D7ECFC] to-[#EEF6FD] lg:bg-[#EBF4FD] lg:min-h-[430px] flex flex-col lg:flex-row lg:items-center">
        {/* Desktop Full-Bleed Background Image */}
        {!heroImgFailed && (
          <img
            src={HERO_STUDENT_IMAGE}
            alt="Expose educational hero banner"
            referrerPolicy="no-referrer"
            onError={() => setHeroImgFailed(true)}
            className="hidden lg:block absolute inset-0 w-full h-full object-cover object-center"
          />
        )}

        <div className="relative z-10 max-w-[1240px] w-full mx-auto px-4 sm:px-6 pt-9 pb-4 lg:py-14">
          <div className="max-w-xl mx-auto lg:mx-0 text-center lg:text-left space-y-4">
            <div className="space-y-2.5">
              <h1 className="font-display text-[28px] sm:text-[38px] lg:text-[44px] font-semibold text-[#233488] tracking-normal leading-[1.26] [text-wrap:balance]">
                {t('স্কুল থেকে ক্যারিয়ার', 'From School to Career')}
              </h1>
              <p className="font-display text-[19px] sm:text-[22px] lg:text-[24px] font-semibold text-[#C02080] leading-[1.35] max-w-md mx-auto lg:mx-0">
                {t(
                  'সেরা হ্যান্ডনোট ও পিডিএফ সংগ্রহ করুন এবং আপডেট থাকুন',
                  'Collect Handnotes & PDFs with top resources and updates',
                )}
              </p>
            </div>

            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-2 max-w-md mx-auto lg:max-w-none lg:mx-0">
              <button
                type="button"
                onClick={() => onNavigate('ebooks')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#C02080] hover:bg-[#9E1667] text-white text-sm font-medium shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>{t('ই-বুক দেখুন', 'Explore Ebooks')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => onNavigate('jobs')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-white hover:bg-[#C02080] text-[#C02080] hover:text-white border border-[#C02080]/45 hover:border-[#C02080] text-sm font-medium shadow-xs transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Briefcase className="w-4 h-4" />
                <span>{t('সর্বশেষ চাকরির বিজ্ঞপ্তি', 'Latest Job Circular')}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Mobile/Tablet Student Visual Below Buttons (No Text Overlap) */}
        {!heroImgFailed && (
          <div className="lg:hidden relative w-full h-[245px] sm:h-[290px] overflow-hidden mt-1">
            <img
              src={HERO_STUDENT_IMAGE}
              alt="Expose educational hero student"
              referrerPolicy="no-referrer"
              onError={() => setHeroImgFailed(true)}
              className="w-full h-full object-cover object-[78%_28%]"
            />
            <div
              aria-hidden="true"
              className="absolute inset-x-0 top-0 h-8 bg-gradient-to-b from-[#E5F2FC] to-transparent pointer-events-none"
            />
          </div>
        )}
      </section>

      {/* Floating Search Bar */}
      <div className="max-w-[920px] mx-auto px-4 sm:px-6 -mt-6 sm:-mt-7 relative z-20">
        <form
          onSubmit={handleSearch}
          className="bg-white rounded-2xl shadow-lg border border-[#E5E8F5] p-2 flex items-center gap-2"
        >
          <label htmlFor="home-search-input" className="sr-only">
            {t('ই-বুক, নোটস বা চাকরির বিজ্ঞপ্তি খুঁজুন', 'Search ebooks, handnotes, or job circulars')}
          </label>
          <Search className="w-4 h-4 text-[#2540C8] ml-3 shrink-0" />
          <input
            id="home-search-input"
            ref={searchInputRef}
            type="text"
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            placeholder={t(
              'আপনি কী খুঁজছেন? ই-বুক, নোটস, চাকরির বিজ্ঞপ্তি...',
              'What are you looking for? Ebook, Handnotes, Job Circular...',
            )}
            className="flex-1 min-w-0 py-2 px-2 text-xs sm:text-sm text-[#1F243D] placeholder:text-[#5A5F76] focus:outline-none"
          />
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Search className="w-3.5 h-3.5" />
            <span>{t('খুঁজুন', 'Search')}</span>
          </button>
        </form>
      </div>

      {/* Section 1: Category Grid */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-10 pb-6">
        <div className="flex items-center justify-center gap-4 mb-6">
          <span className="hidden sm:block h-[2px] w-28 bg-gradient-to-r from-transparent to-[#2540C8]/50" />
          <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#233488] text-center">
            {t(
              'আপনার প্রয়োজন অনুযায়ী বিভাগ বেছে নিন',
              'Choose Your Category by Study Goal',
            )}
          </h2>
          <span className="hidden sm:block h-[2px] w-28 bg-gradient-to-l from-transparent to-[#2540C8]/50" />
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-4">
          {CATEGORIES.map((cat) => {
            const bn = CAT_LABELS_BN[cat.id];
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => onSelectCategory(cat.id)}
                className={`${cat.bgClass} rounded-xl p-4 border border-[#EAEFF7] hover:border-[#C02080]/45 hover:-translate-y-0.5 hover:shadow-md transition-all flex flex-col items-center text-center gap-2 cursor-pointer`}
              >
                <div className="w-11 h-11 rounded-xl flex items-center justify-center">
                  {renderCategoryIcon(cat.iconName, cat.iconColorClass)}
                </div>
                <div>
                  <p className="font-display text-sm font-bold text-[#1F243D]">
                    {lang === 'BN' ? bn.title : cat.title}
                  </p>
                  <p className="text-[11px] font-medium text-[#5A5F76] mt-0.5">
                    {lang === 'BN' ? bn.subtitle : cat.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Section 2: Popular Ebooks & Handnotes */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 py-6">
        <div className="flex items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-2.5">
            <span className="w-1 h-5 rounded-full bg-[#2540C8]" />
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#233488]">
              {t('জনপ্রিয় ই-বুক ও হ্যান্ডনোটস', 'Popular Ebooks & Handnotes')}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onNavigate('ebooks')}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#2540C8] hover:text-[#C02080] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <span>{t('সবগুলো দেখুন', 'View All')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
          {featuredProducts.map((product) => {
            const discountPct = Math.max(
              0,
              Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100),
            );
            return (
              <article
                key={product.id}
                className="bg-white rounded-2xl border border-[#E5E8F5] shadow-xs p-3.5 hover:shadow-md transition-all flex flex-col h-full"
              >
                <button
                  type="button"
                  onClick={() => onOpenProduct(product)}
                  aria-label={t(`${product.title} বিস্তারিত দেখুন`, `View details for ${product.title}`)}
                  className="relative bg-[#F4F5FA] rounded-xl aspect-[3/4] overflow-hidden cursor-pointer block w-full"
                >
                  {discountPct > 0 && (
                    <span className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded-md bg-[#C02080] text-white text-[11px] font-bold tabular-nums">
                      -{discountPct}%
                    </span>
                  )}
                  <img
                    src={product.image}
                    alt={`${product.title} — ${product.type} cover`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    decoding="async"
                    className="w-full h-full object-cover transition-transform duration-150 hover:scale-[1.03]"
                  />
                </button>

                <div className="pt-3.5 flex-1 flex flex-col gap-2">
                  <div>
                    <p className="text-[11px] font-medium text-[#5A5F76] mb-1 truncate">
                      {product.type === 'Handnote'
                        ? t('হ্যান্ডনোট', 'Notes')
                        : product.type === 'Ebook'
                          ? t('ই-বুক', 'Ebook')
                          : t('হ্যান্ডবুক', product.type)}{' '}
                      · {product.classLabel}
                    </p>
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="text-left block w-full cursor-pointer"
                    >
                      <h3 className="font-display text-sm sm:text-[15px] font-bold text-[#1E2557] hover:text-[#C02080] transition-colors line-clamp-2 min-h-[2.6em] leading-snug">
                        {product.title}
                      </h3>
                    </button>
                  </div>

                  <div className="mt-auto pt-2.5 border-t border-[#ECEEF6] space-y-2.5">
                    <div className="flex items-baseline justify-between gap-2 tabular-nums">
                      <div className="flex items-baseline gap-2">
                        <span className="text-base font-extrabold text-[#2540C8]">
                          ৳{product.price}
                        </span>
                        {product.originalPrice > product.price && (
                          <span className="text-xs text-[#5A5F76] line-through">
                            ৳{product.originalPrice}
                          </span>
                        )}
                      </div>
                      <span className="text-[11px] text-[#5A5F76]">
                        {product.pages}p
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="w-full py-2.5 px-4 rounded-lg bg-[#2540C8] hover:bg-[#C02080] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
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
      </section>

      {/* Section 2B: Notes Bundles & Combo Packs */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 py-4">
        <div className="flex items-center justify-between gap-4 mb-5">
          <div className="flex items-center gap-2.5">
            <Layers className="w-5 h-5 text-[#C02080]" />
            <h2 className="font-display text-lg sm:text-xl font-extrabold text-[#233488]">
              {t('সাশ্রয়ী নোটস বান্ডিল ও কম্বো অফার', 'Curated Notes Bundles & Combo Packs')}
            </h2>
          </div>
          <button
            type="button"
            onClick={() => onSearchSubmit('bundles')}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#2540C8] hover:text-[#C02080] whitespace-nowrap shrink-0 cursor-pointer transition-colors"
          >
            <span>{t('সব বান্ডিল দেখুন', 'All Bundles')}</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {NOTE_BUNDLES.slice(0, 2).map((bundle) => {
            const items = getBundleProducts(bundle);
            const totalPages = items.reduce((s, p) => s + p.pages, 0);
            const savingsAmt = Math.max(0, bundle.originalTotalPrice - bundle.bundlePrice);
            const discountPct = Math.round(
              (savingsAmt / bundle.originalTotalPrice) * 100,
            );

            return (
              <article
                key={bundle.id}
                className="bg-white rounded-2xl border border-[#DCE4F0] hover:border-[#C02080]/45 shadow-xs hover:shadow-md transition-all p-5 flex flex-col justify-between gap-4"
              >
                <div className="flex items-start gap-4">
                  <button
                    type="button"
                    onClick={() => onOpenBundle(bundle)}
                    className="flex items-center -space-x-3 shrink-0 cursor-pointer"
                    aria-label={lang === 'BN' ? bundle.titleBn : bundle.titleEn}
                  >
                    {items.slice(0, 3).map((p) => (
                      <img
                        key={p.id}
                        src={p.image}
                        alt={p.title}
                        referrerPolicy="no-referrer"
                        className="w-14 h-20 object-cover rounded-lg border-2 border-white shadow-sm"
                      />
                    ))}
                  </button>

                  <div className="min-w-0 flex-1 space-y-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-bold">
                      <span className="text-[#2540C8]">
                        {lang === 'BN' ? bundle.levelLabelBn : bundle.levelLabelEn} ·{' '}
                        {items.length} {t('টি নোট', 'Notes')} · {totalPages}p
                      </span>
                      <span className="text-[#C02080] tabular-nums">
                        {t(`-${discountPct}% সাশ্রয়`, `-${discountPct}% OFF`)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenBundle(bundle)}
                      className="text-left block cursor-pointer"
                    >
                      <h3 className="font-display text-sm sm:text-base font-extrabold text-[#1E2557] hover:text-[#C02080] transition-colors leading-snug">
                        {lang === 'BN' ? bundle.titleBn : bundle.titleEn}
                      </h3>
                    </button>

                    <p className="text-xs text-[#5A5F76] line-clamp-2">
                      {lang === 'BN' ? bundle.subtitleBn : bundle.subtitleEn}
                    </p>
                  </div>
                </div>

                <div className="pt-3 border-t border-[#ECEEF6] flex items-center justify-between gap-3">
                  <div className="flex items-baseline gap-2 tabular-nums">
                    <span className="text-lg font-extrabold text-[#2540C8]">
                      ৳{bundle.bundlePrice}
                    </span>
                    <span className="text-xs text-[#5A5F76] line-through">
                      ৳{bundle.originalTotalPrice}
                    </span>
                    <span className="text-[11px] font-bold text-[#C02080]">
                      {t(`বাঁচান ৳${savingsAmt}`, `Save ৳${savingsAmt}`)}
                    </span>
                  </div>

                  <button
                    type="button"
                    onClick={() => onOpenBundle(bundle)}
                    className="px-4 py-2 rounded-lg bg-[#2540C8] hover:bg-[#C02080] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
                  >
                    <Zap className="w-3.5 h-3.5 shrink-0" />
                    <span>{t('প্রিভিউ ও কিনুন', 'Preview & Buy')}</span>
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Section 3: Latest Admission & Job Circulars Split */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 py-5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Admission Circulars */}
          <div className="bg-white rounded-2xl border border-[#E5E8F5] shadow-xs p-5 space-y-3">
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#ECEEF6]">
              <div className="flex items-center gap-2.5">
                <Megaphone className="w-5 h-5 text-[#2540C8]" />
                <h2 className="font-display text-base sm:text-lg font-extrabold text-[#233488]">
                  {t('সর্বশেষ ভর্তি বিজ্ঞপ্তি', 'Latest Admission Circulars')}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('admission')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#2540C8] hover:text-[#C02080] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t('সব দেখুন', 'View All')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-[#ECEEF6]">
              {admissionCirculars.map((item, idx) => {
                const status = getCircularStatus(item);
                const sourceHost = getCircularSourceHost(item.applyUrl);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onOpenCircular(item)}
                    className="w-full py-3 flex items-start justify-between gap-3 text-left hover:bg-[#FDF2F8] px-2 rounded-lg transition-colors cursor-pointer"
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span className="mt-0.5 shrink-0">
                        {idx === 0 && <GraduationCap className="w-4 h-4 text-[#2540C8]" />}
                        {idx === 1 && <Landmark className="w-4 h-4 text-[#C02080]" />}
                        {idx >= 2 && <BookOpen className="w-4 h-4 text-[#233488]" />}
                      </span>
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-xs sm:text-sm font-semibold text-[#1F243D] truncate">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-[#5A5F76] truncate">
                          {t('উৎস:', 'Source:')} {item.organization} · {sourceHost}
                        </p>
                        <p className="text-[11px] text-[#5A5F76] tabular-nums">
                          {t('প্রকাশ:', 'Published:')} {item.date} ·{' '}
                          <span className="font-semibold text-[#C02080]">
                            {t('শেষ:', 'Deadline:')} {item.deadline}
                          </span>
                        </p>
                      </div>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold whitespace-nowrap shrink-0 ${
                        status === 'upcoming'
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}
                    >
                      {status === 'upcoming' ? t('আসন্ন', 'Upcoming') : t('চলমান', 'Active')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Job Circulars */}
          <div className="bg-white rounded-2xl border border-[#E5E8F5] shadow-xs p-5 space-y-3">
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-[#ECEEF6]">
              <div className="flex items-center gap-2.5">
                <Briefcase className="w-5 h-5 text-[#233488]" />
                <h2 className="font-display text-base sm:text-lg font-extrabold text-[#233488]">
                  {t('সর্বশেষ চাকরির বিজ্ঞপ্তি', 'Latest Job Circulars')}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('jobs')}
                className="inline-flex items-center gap-1 text-xs font-bold text-[#2540C8] hover:text-[#C02080] whitespace-nowrap shrink-0 cursor-pointer"
              >
                <span>{t('সব দেখুন', 'View All')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="divide-y divide-[#ECEEF6]">
              {jobCirculars.map((item, idx) => {
                const status = getCircularStatus(item);
                const sourceHost = getCircularSourceHost(item.applyUrl);
                return (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => onOpenCircular(item)}
                    className="w-full py-3 flex items-start justify-between gap-3 text-left hover:bg-[#FDF2F8] px-2 rounded-lg transition-colors cursor-pointer"
                  >
                    <div className="flex items-start gap-2.5 min-w-0">
                      <span className="mt-0.5 shrink-0">
                        {idx === 0 && <Landmark className="w-4 h-4 text-[#233488]" />}
                        {idx === 1 && <Briefcase className="w-4 h-4 text-[#2540C8]" />}
                        {idx >= 2 && <GraduationCap className="w-4 h-4 text-[#C02080]" />}
                      </span>
                      <div className="min-w-0 space-y-0.5">
                        <p className="text-xs sm:text-sm font-semibold text-[#1F243D] truncate">
                          {item.title}
                        </p>
                        <p className="text-[11px] text-[#5A5F76] truncate">
                          {t('উৎস:', 'Source:')} {item.organization} · {sourceHost}
                        </p>
                        <p className="text-[11px] text-[#5A5F76] tabular-nums">
                          {t('প্রকাশ:', 'Published:')} {item.date} ·{' '}
                          <span className="font-semibold text-[#C02080]">
                            {t('শেষ:', 'Deadline:')} {item.deadline}
                          </span>
                        </p>
                      </div>
                    </div>
                    <span
                      className={`px-2 py-0.5 rounded-md text-[10px] font-bold whitespace-nowrap shrink-0 ${
                        status === 'upcoming'
                          ? 'bg-amber-50 text-amber-800 border border-amber-200'
                          : 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                      }`}
                    >
                      {status === 'upcoming' ? t('আসন্ন', 'Upcoming') : t('চলমান', 'Active')}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Free Resources & Online Model Test */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 py-5">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Free Resources Card */}
          <div className="rounded-2xl bg-[#F0FDF4] border border-[#E2E8F0] p-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center overflow-hidden">
            <div className="sm:col-span-7 space-y-4">
              <div className="flex items-start gap-2.5">
                <Gift className="w-6 h-6 text-[#16A34A] shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-display text-xl font-extrabold text-[#16A34A]">
                    {t('ফ্রি রিসোর্স', 'Free Resources')}
                  </h2>
                  <p className="text-xs font-semibold text-[#334155]">
                    {t(
                      'বিনামূল্যে পড়াশোনার উপকরণ সংগ্রহ করুন',
                      'Collect free study notes and guides',
                    )}
                  </p>
                </div>
              </div>

              <ul className="space-y-2 text-xs sm:text-sm text-[#1F243D]">
                {[
                  t('ফ্রি পিডিএফ নোটস', 'Free PDF Notes'),
                  t('বিগত বছরের প্রশ্নাবলি', 'Previous Year Questions'),
                  t('সিলেবাস ও সাজেশন', 'Syllabus & Suggestion'),
                  t('স্টাডি ম্যাটেরিয়ালস', 'Study Materials'),
                ].map((label) => (
                  <li key={label} className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-[#16A34A] text-white flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span className="font-medium">{label}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onNavigate('free-resources')}
                className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#16A34A] hover:bg-[#C02080] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>{t('ফ্রি রিসোর্স দেখুন', 'Explore Free Resources')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="sm:col-span-5 flex items-center justify-center">
              <svg
                viewBox="0 0 220 180"
                className="w-44 sm:w-full max-w-[200px] h-auto"
                aria-hidden="true"
              >
                <ellipse cx="110" cy="162" rx="80" ry="12" fill="#BBF7D0" opacity="0.7" />
                <rect x="40" y="132" width="136" height="22" rx="5" fill="#16A34A" />
                <rect x="46" y="136" width="118" height="14" rx="3" fill="#FFFFFF" opacity="0.88" />
                <rect x="48" y="108" width="124" height="22" rx="5" fill="#C02080" />
                <rect x="54" y="112" width="106" height="14" rx="3" fill="#FFFFFF" opacity="0.88" />
                <rect x="54" y="84" width="116" height="22" rx="5" fill="#D97706" />
                <rect x="60" y="88" width="98" height="14" rx="3" fill="#FFFFFF" opacity="0.88" />
                <rect x="62" y="62" width="102" height="20" rx="5" fill="#2540C8" />
                <rect x="68" y="66" width="84" height="12" rx="3" fill="#FFFFFF" opacity="0.88" />
                <polygon points="112,18 164,38 112,58 60,38" fill="#1E2557" />
                <rect x="86" y="45" width="52" height="14" rx="4" fill="#233488" />
                <line x1="156" y1="40" x2="156" y2="66" stroke="#D97706" strokeWidth="3" />
                <circle cx="156" cy="68" r="4" fill="#D97706" />
              </svg>
            </div>
          </div>

          {/* Online Model Test Card */}
          <div className="rounded-2xl bg-[#F5F3FF] border border-[#E5E8F5] p-6 grid grid-cols-1 sm:grid-cols-12 gap-4 items-center overflow-hidden">
            <div className="sm:col-span-7 space-y-4">
              <div className="flex items-start gap-2.5">
                <ClipboardCheck className="w-6 h-6 text-[#7C3AED] shrink-0 mt-0.5" />
                <div>
                  <h2 className="font-display text-xl font-extrabold text-[#7C3AED]">
                    {t('অনলাইন মডেল টেস্ট', 'Online Model Test')}
                  </h2>
                  <p className="text-xs font-semibold text-[#4B526E]">
                    {t(
                      'নিজেকে যাচাই করুন, প্রস্তুতি নিন আরও ভালোভাবে',
                      'Test yourself and prepare with instant evaluation',
                    )}
                  </p>
                </div>
              </div>

              <ul className="space-y-2 text-xs sm:text-sm text-[#1F243D]">
                {[
                  t('এসএসসি ও এইচএসসি মডেল টেস্ট', 'SSC & HSC Model Test'),
                  t('বিশ্ববিদ্যালয় ভর্তি পরীক্ষা', 'University Admission Test'),
                  t('বিসিএস ও ব্যাংক জব টেস্ট', 'BCS & Bank Job Test'),
                ].map((label) => (
                  <li key={label} className="flex items-center gap-2">
                    <span className="w-4 h-4 rounded-full bg-[#7C3AED] text-white flex items-center justify-center shrink-0">
                      <Check className="w-2.5 h-2.5 stroke-[3]" />
                    </span>
                    <span className="font-medium">{label}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => onNavigate('model-test')}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-lg bg-[#7C3AED] hover:bg-[#C02080] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                <span>{t('পরীক্ষা শুরু করুন', 'Start Test')}</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="sm:col-span-5 flex items-center justify-center">
              <svg
                viewBox="0 0 220 180"
                className="w-44 sm:w-full max-w-[200px] h-auto"
                aria-hidden="true"
              >
                <rect x="34" y="40" width="144" height="96" rx="10" fill="#1E2557" />
                <rect x="42" y="48" width="128" height="80" rx="4" fill="#FFFFFF" />
                <rect x="52" y="58" width="44" height="62" rx="4" fill="#EBF4FD" />
                <path d="M58 70 l4 4 l7 -7" stroke="#2540C8" strokeWidth="2.5" fill="none" />
                <line x1="74" y1="70" x2="90" y2="70" stroke="#93C5FD" strokeWidth="3" />
                <path d="M58 86 l4 4 l7 -7" stroke="#2540C8" strokeWidth="2.5" fill="none" />
                <line x1="74" y1="86" x2="90" y2="86" stroke="#93C5FD" strokeWidth="3" />
                <path d="M58 102 l4 4 l7 -7" stroke="#2540C8" strokeWidth="2.5" fill="none" />
                <line x1="74" y1="102" x2="90" y2="102" stroke="#93C5FD" strokeWidth="3" />
                <line x1="106" y1="68" x2="156" y2="68" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
                <line x1="106" y1="84" x2="148" y2="84" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
                <line x1="106" y1="100" x2="152" y2="100" stroke="#CBD5E1" strokeWidth="4" strokeLinecap="round" />
                <path d="M18 136 h176 l-10 14 h-156 z" fill="#CBD5E1" />
                <rect x="86" y="136" width="40" height="4" rx="2" fill="#5A5F76" />
                <circle cx="172" cy="48" r="24" fill="#FFFFFF" stroke="#2540C8" strokeWidth="4" />
                <line x1="172" y1="48" x2="172" y2="34" stroke="#C02080" strokeWidth="3" strokeLinecap="round" />
                <line x1="172" y1="48" x2="183" y2="54" stroke="#2540C8" strokeWidth="3" strokeLinecap="round" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Why Choose Expose (#FFF7E3 / #F4E5BD) + Stay Updated (#10153A) */}
      <section className="max-w-[1240px] mx-auto px-4 sm:px-6 pt-6 pb-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-8 rounded-2xl bg-[#FFF7E3] border border-[#F4E5BD] p-6 flex flex-col justify-between space-y-5">
            <div className="flex items-center justify-center gap-4">
              <span className="hidden sm:block h-[2px] w-24 bg-gradient-to-r from-transparent to-[#233488]/40" />
              <h2 className="font-display text-lg font-extrabold text-[#233488]">
                {t('কেন Expose বেছে নেবেন?', 'Why Choose Expose?')}
              </h2>
              <span className="hidden sm:block h-[2px] w-24 bg-gradient-to-l from-transparent to-[#233488]/40" />
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {[
                {
                  icon: ShieldCheck,
                  title: t('মানসম্মত স্টাডি নোটস', 'Quality Study Materials'),
                },
                {
                  icon: Zap,
                  title: t('যাচাইকৃত চাকরির তথ্য', 'Verified Job Information'),
                },
                {
                  icon: ThumbsUp,
                  title: t('সাশ্রয়ী ডিজিটাল বই', 'Affordable Digital Books'),
                },
                {
                  icon: Headphones,
                  title: t('সহজ ডাউনলোড সিস্টেম', 'Easy Download System'),
                },
              ].map(({ icon: Icon, title }) => (
                <div
                  key={title}
                  className="bg-white rounded-2xl border border-[#EAEFF7] p-4 flex flex-col items-center text-center gap-3 shadow-xs"
                >
                  <div className="w-11 h-11 rounded-full bg-[#EBF4FD] text-[#2540C8] flex items-center justify-center">
                    <Icon className="w-5 h-5" />
                  </div>
                  <p className="text-xs font-bold text-[#1E2557] leading-snug">{title}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Stay Updated Deep Indigo Card */}
          <div className="lg:col-span-4 rounded-2xl bg-[#10153A] text-white p-6 relative overflow-hidden flex flex-col justify-between gap-4">
            <svg
              viewBox="0 0 120 70"
              className="w-24 h-14 absolute top-3 right-3 opacity-85 pointer-events-none"
              aria-hidden="true"
            >
              <path
                d="M5 55 Q 45 50 75 24"
                stroke="#F472B6"
                strokeWidth="1.5"
                strokeDasharray="4 4"
                fill="none"
              />
              <polygon points="78,20 112,8 92,38 86,26" fill="#EBF4FD" />
            </svg>

            <div className="flex items-start gap-3 pr-14">
              <div className="w-10 h-10 rounded-xl bg-[#233488] flex items-center justify-center shrink-0">
                <Mail className="w-5 h-5 text-[#F472B6]" />
              </div>
              <div>
                <h3 className="font-display text-lg font-extrabold">
                  {t('আপডেট থাকুন', 'Stay Updated')}
                </h3>
                <p className="text-[11px] text-slate-300 mt-0.5 leading-relaxed">
                  {t(
                    'সর্বশেষ চাকরির বিজ্ঞপ্তি, ভর্তি নোটিশ ও নতুন নোটস পান!',
                    'Get latest job circular, admission notice and more!',
                  )}
                </p>
              </div>
            </div>

            {subscribed ? (
              <div className="p-3 rounded-lg bg-[#2540C8]/30 border border-[#F472B6]/40 text-xs text-white flex items-center gap-2">
                <Check className="w-4 h-4 text-[#F472B6] shrink-0" />
                <span>
                  {t(
                    'সাবস্ক্রাইব সম্পন্ন! আপনি Expose আপডেট পাবেন।',
                    'Subscribed! You will receive Expose updates.',
                  )}
                </span>
              </div>
            ) : (
              <form onSubmit={handleNewsletter} className="flex items-center">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder={t('আপনার ইমেইল লিখুন', 'Enter your email address')}
                  className="flex-1 min-w-0 px-3.5 py-2.5 rounded-l-lg bg-white text-[#1F243D] text-xs placeholder:text-[#5A5F76] focus:outline-none"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-r-lg bg-[#C02080] hover:bg-[#9E1667] text-white text-xs font-bold whitespace-nowrap shrink-0 cursor-pointer transition-colors"
                >
                  {t('সাবস্ক্রাইব', 'Subscribe')}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </main>
  );
};
