import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  FileText,
  Layers,
  Lock,
  PackageCheck,
  ShieldCheck,
  Sparkles,
  Star,
  User,
  Zap,
} from 'lucide-react';
import {
  CheckoutBundle,
  getBundleProducts,
  NOTE_BUNDLES,
  NoteBundleItem,
  PageId,
  ProductItem,
} from '../data/exposeData';
import { useLanguage } from '../i18n/LanguageContext';

export interface BundleDetailData {
  id: string;
  title: string;
  subtitle: string;
  levelLabel: string;
  author: string;
  description: string;
  products: ProductItem[];
  bundlePrice: number;
  originalTotalPrice: number;
  bonusItems: string[];
  rating: number;
  reviewCount: number;
  isCustom?: boolean;
}

interface BundleDetailsViewProps {
  bundle: BundleDetailData;
  backPageLabel?: string;
  onBack: () => void;
  onNavigate: (page: PageId) => void;
  onBuyBundle: (checkoutBundle: CheckoutBundle) => void;
  onOpenBundle: (bundle: NoteBundleItem) => void;
  onOpenProduct: (product: ProductItem) => void;
}

export const BundleDetailsView: React.FC<BundleDetailsViewProps> = ({
  bundle,
  backPageLabel,
  onBack,
  onNavigate,
  onBuyBundle,
  onOpenBundle,
  onOpenProduct,
}) => {
  const { lang, t } = useLanguage();
  const [selectedNoteIdx, setSelectedNoteIdx] = useState(0);
  const [activePageIndex, setActivePageIndex] = useState(0);
  const previewReaderRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setSelectedNoteIdx(0);
    setActivePageIndex(0);
  }, [bundle.id, bundle.products.length]);

  const totalPages = useMemo(
    () => bundle.products.reduce((sum, item) => sum + item.pages, 0),
    [bundle.products],
  );

  const individualSum = useMemo(
    () => bundle.products.reduce((sum, item) => sum + item.price, 0),
    [bundle.products],
  );

  const comparePrice = Math.max(bundle.originalTotalPrice, individualSum);
  const savingsAmount = Math.max(0, comparePrice - bundle.bundlePrice);
  const discountPct =
    comparePrice > 0 ? Math.round((savingsAmount / comparePrice) * 100) : 0;

  const activeNote = bundle.products[selectedNoteIdx] ?? bundle.products[0];
  const previewPages = activeNote?.previewPages || [];
  const currentPreviewPage = previewPages[activePageIndex] ?? previewPages[0];
  const isLastPreviewPage = activePageIndex === previewPages.length - 1;

  const checkoutPayload: CheckoutBundle = {
    id: bundle.id,
    title: bundle.title,
    subtitle: bundle.subtitle,
    products: bundle.products,
    bundlePrice: bundle.bundlePrice,
    originalTotalPrice: comparePrice,
    bonusItems: bundle.bonusItems,
    isCustom: bundle.isCustom,
  };

  const scrollToNotePreview = (noteIndex: number) => {
    setSelectedNoteIdx(noteIndex);
    setActivePageIndex(0);
    previewReaderRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const otherBundles = useMemo(
    () => NOTE_BUNDLES.filter((item) => item.id !== bundle.id).slice(0, 3),
    [bundle.id],
  );

  return (
    <div className="bg-[#F8FAFC] overflow-x-hidden">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-[#E5E8F5]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <nav
            aria-label={t('ব্রেডক্রাম্ব', 'Breadcrumb')}
            className="flex items-center gap-2 text-xs text-[#5A5F76] min-w-0"
          >
            <button
              type="button"
              onClick={() => onNavigate('home')}
              className="hover:text-[#C02080] transition-colors font-medium cursor-pointer shrink-0"
            >
              {t('হোম', 'Home')}
            </button>
            <span aria-hidden="true">/</span>
            <button
              type="button"
              onClick={() => onNavigate('ebooks')}
              className="hover:text-[#C02080] transition-colors font-medium cursor-pointer shrink-0"
            >
              {t('ই-বুক ও বান্ডিল', 'Ebooks & Bundles')}
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#1E2557] truncate">
              {bundle.title}
            </span>
          </nav>

          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2540C8] hover:text-[#C02080] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{backPageLabel || t('ই-বুক তালিকায় ফিরুন', 'Back to Store')}</span>
          </button>
        </div>
      </div>

      <main className="max-w-[1240px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-12">
        {/* Bundle Hero Details */}
        <section className="bg-white rounded-3xl border border-[#E2E8F0] shadow-xs p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Multi-Book Cover Showcase Column */}
            <div className="lg:col-span-5 space-y-3">
              <div className="relative rounded-2xl bg-gradient-to-br from-[#F4F5FA] via-[#EBF4FD] to-[#FDF2F8] border border-[#E5E8F5] p-6 sm:p-8">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="text-xs font-bold text-[#C02080] tabular-nums">
                    {bundle.products.length} {t('টি নোটস বান্ডিল', 'Notes Bundle')}
                    {discountPct > 0 && ` · -${discountPct}%`}
                  </span>
                  <span className="text-[11px] font-semibold text-[#2540C8] tabular-nums">
                    {totalPages} {t('পৃষ্ঠা', 'Pages')}
                  </span>
                </div>

                {/* Overlapping / Grid Stack of Included Covers */}
                <div className="flex items-center justify-center gap-2 sm:gap-3 py-2">
                  {bundle.products.slice(0, 4).map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => scrollToNotePreview(idx)}
                      title={item.title}
                      className="group relative w-24 sm:w-28 aspect-[3/4] rounded-xl overflow-hidden bg-white border-2 border-white shadow-md hover:-translate-y-1 transition-transform cursor-pointer shrink-0"
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="w-full h-full object-cover"
                      />
                    </button>
                  ))}
                </div>

                <p className="text-[11px] text-center text-[#5A5F76] mt-4">
                  {t(
                    'যেকোনো বইয়ের কভারে ক্লিক করে সরাসরি ভেতরের পেজ পড়ুন',
                    'Click any cover above to jump directly to its sample pages',
                  )}
                </p>
              </div>

              <button
                type="button"
                onClick={() => scrollToNotePreview(0)}
                className="w-full py-2.5 px-4 rounded-xl bg-[#FDF2F8] hover:bg-[#C02080] text-[#C02080] hover:text-white border border-[#C02080]/30 hover:border-[#C02080] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                <span>
                  {t(
                    'বান্ডিলের প্রতিটি নোটের স্যাম্পল পেজ পড়ুন',
                    'Preview Sample Pages From Every Note',
                  )}
                </span>
              </button>
            </div>

            {/* Bundle Details & Contiguous Purchase Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2.5">
                <p className="text-xs font-bold text-[#2540C8] tracking-wide">
                  {bundle.isCustom
                    ? t('কাস্টম নোটস বান্ডিল', 'Custom Notes Bundle')
                    : t('এক্সপোজ কম্বো বান্ডিল', 'Expose Combo Bundle')}{' '}
                  <span aria-hidden="true">·</span> {bundle.levelLabel}
                </p>

                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E2557] leading-tight [text-wrap:balance]">
                  {bundle.title}
                </h1>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#4B526E]">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <User className="w-4 h-4 text-[#2540C8]" />
                    <span>
                      {t('সংকলক:', 'Curated by')}{' '}
                      <strong className="text-[#1E2557]">{bundle.author}</strong>
                    </span>
                  </span>

                  <span aria-hidden="true" className="text-slate-300">|</span>

                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Star className="w-4 h-4 text-[#D97706] fill-[#D97706]" />
                    <strong className="text-[#1E2557]">{bundle.rating.toFixed(1)}</strong>
                    <span>
                      ({bundle.reviewCount} {t('রিভিউ', 'reviews')})
                    </span>
                  </span>
                </div>
              </div>

              {/* Price & Bundle Savings Box */}
              <div className="rounded-2xl bg-[#F4F5FA] border border-[#E5E8F5] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex flex-wrap items-baseline gap-3 tabular-nums">
                    <span className="font-display text-3xl font-extrabold text-[#2540C8]">
                      ৳{bundle.bundlePrice}
                    </span>
                    {comparePrice > bundle.bundlePrice && (
                      <>
                        <span className="text-base text-[#5A5F76] line-through">
                          ৳{comparePrice}
                        </span>
                        <span className="text-xs font-bold text-[#C02080]">
                          {t(
                            `সাশ্রয় ৳${savingsAmount} (${discountPct}% ছাড়)`,
                            `Save ৳${savingsAmount} (${discountPct}% off)`,
                          )}
                        </span>
                      </>
                    )}
                  </div>
                  <p className="text-[11px] text-[#5A5F76] tabular-nums">
                    {t(
                      `আলাদাভাবে কিনলে মূল্য হতো ৳${individualSum} — বান্ডিলে একসাথে আরও সাশ্রয়ী`,
                      `Individual discounted total is ৳${individualSum} — extra savings inside this bundle`,
                    )}
                  </p>
                </div>

                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16A34A]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{t('সবগুলো পিডিএফ একসাথে ডেলিভারি', 'All PDFs Delivered Instantly')}</span>
                </span>
              </div>

              {/* Description */}
              <p className="text-sm text-[#4B526E] leading-relaxed">
                {bundle.description}
              </p>

              {/* Bundle Specs */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5">
                  <p className="text-[11px] font-medium text-[#5A5F76]">
                    {t('অন্তর্ভুক্ত নোট', 'Included Notes')}
                  </p>
                  <p className="font-display text-sm font-bold text-[#1E2557] mt-0.5 inline-flex items-center gap-1.5 tabular-nums">
                    <Layers className="w-4 h-4 text-[#2540C8]" />
                    <span>
                      {bundle.products.length} {t('টি ই-বুক/নোট', 'Items')}
                    </span>
                  </p>
                </div>

                <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5">
                  <p className="text-[11px] font-medium text-[#5A5F76]">
                    {t('মোট পৃষ্ঠা', 'Total Pages')}
                  </p>
                  <p className="font-display text-sm font-bold text-[#1E2557] mt-0.5 tabular-nums inline-flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-[#2540C8]" />
                    <span>
                      {totalPages} {t('পৃষ্ঠা', 'Pages')}
                    </span>
                  </p>
                </div>

                <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5">
                  <p className="text-[11px] font-medium text-[#5A5F76]">
                    {t('ফরম্যাট', 'Format')}
                  </p>
                  <p className="font-display text-sm font-bold text-[#1E2557] mt-0.5 inline-flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-[#2540C8]" />
                    <span>PDF Pack</span>
                  </p>
                </div>
              </div>

              {/* Primary CTA Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => scrollToNotePreview(0)}
                  className="py-3.5 px-5 rounded-xl bg-white hover:bg-[#C02080] text-[#2540C8] hover:text-white border border-[#2540C8] hover:border-[#C02080] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>{t('নোটগুলোর পেজ প্রিভিউ দেখুন', 'Preview Included Pages')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onBuyBundle(checkoutPayload)}
                  className="py-3.5 px-5 rounded-xl bg-[#C02080] hover:bg-[#9E1667] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
                >
                  <Zap className="w-4 h-4" />
                  <span>
                    {t(
                      `সম্পূর্ণ বান্ডিল কিনুন — ৳${bundle.bundlePrice}`,
                      `Buy Bundle Now — ৳${bundle.bundlePrice}`,
                    )}
                  </span>
                </button>
              </div>

              {/* Included Notes Breakdown */}
              <div className="pt-4 border-t border-[#ECEEF6] space-y-3">
                <h2 className="font-display text-base font-bold text-[#1E2557]">
                  {t(
                    `এই বান্ডিলে যা যা থাকছে (${bundle.products.length}টি নোট ও ই-বুক)`,
                    `What’s Inside This Bundle (${bundle.products.length} Notes & Ebooks)`,
                  )}
                </h2>

                <div className="space-y-2.5">
                  {bundle.products.map((item, idx) => (
                    <div
                      key={item.id}
                      className="rounded-xl bg-[#F8FAFC] border border-[#E5E8F5] p-3 flex items-center justify-between gap-3"
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <img
                          src={item.image}
                          alt={item.title}
                          referrerPolicy="no-referrer"
                          className="w-11 h-14 object-cover rounded-lg bg-white border border-[#E2E8F0] shrink-0"
                        />
                        <div className="min-w-0">
                          <p className="text-xs sm:text-sm font-bold text-[#1E2557] truncate">
                            {item.title}
                          </p>
                          <p className="text-[11px] text-[#5A5F76] tabular-nums">
                            {item.pages} {t('পৃষ্ঠা', 'pages')} · {item.fileSize} ·{' '}
                            <span className="line-through">৳{item.price}</span>
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        <button
                          type="button"
                          onClick={() => scrollToNotePreview(idx)}
                          className="px-3 py-1.5 rounded-lg bg-white hover:bg-[#C02080] text-[#2540C8] hover:text-white border border-[#DCE4F0] hover:border-[#C02080] text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {t('পেজ দেখুন', 'Preview')}
                        </button>
                        <button
                          type="button"
                          onClick={() => onOpenProduct(item)}
                          className="hidden sm:inline-flex px-2.5 py-1.5 rounded-lg text-[11px] font-semibold text-[#5A5F76] hover:text-[#C02080] transition-colors cursor-pointer whitespace-nowrap"
                        >
                          {t('আলাদা দেখুন', 'Single')}
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                {bundle.bonusItems.length > 0 && (
                  <div className="rounded-xl bg-[#FFF7E3] border border-[#F4E5BD] p-3.5 space-y-1.5">
                    <p className="text-xs font-bold text-[#C02080] flex items-center gap-1.5">
                      <PackageCheck className="w-4 h-4" />
                      <span>{t('বান্ডিলের সাথে ফ্রি বোনাস', 'Free Bonus Included in Bundle')}</span>
                    </p>
                    <ul className="space-y-1 text-xs text-[#1E2557]">
                      {bundle.bonusItems.map((bonus) => (
                        <li key={bonus} className="flex items-start gap-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#16A34A] shrink-0 mt-0.5" />
                          <span>{bonus}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Multi-Note & Multi-Page Sample Reader */}
        {activeNote && currentPreviewPage && (
          <section
            ref={previewReaderRef}
            className="bg-white rounded-3xl border border-[#DCEBFA] shadow-sm p-5 sm:p-8 space-y-6 scroll-mt-24"
          >
            <div className="flex flex-col gap-4 border-b border-[#ECEEF6] pb-5">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="space-y-1">
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C02080] uppercase tracking-wider">
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>{t('বান্ডিল স্যাম্পল প্রিভিউ রিডার', 'Bundle Sample Preview Reader')}</span>
                  </p>
                  <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E2557]">
                    {t(
                      'কেনার আগে বান্ডিলের প্রতিটি নোটের স্যাম্পল পেজ পড়ে দেখুন',
                      'Read Sample Pages From Any Note in This Bundle',
                    )}
                  </h2>
                </div>

                {/* Page Selector Pills */}
                <div className="flex flex-wrap items-center gap-1.5">
                  {previewPages.map((pg, idx) => {
                    const isActive = idx === activePageIndex;
                    return (
                      <button
                        key={pg.pageNumber}
                        type="button"
                        onClick={() => setActivePageIndex(idx)}
                        className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer tabular-nums ${
                          isActive
                            ? 'bg-[#2540C8] border-[#2540C8] text-white shadow-xs'
                            : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#4B526E] hover:bg-[#FDF2F8] hover:text-[#C02080] hover:border-[#C02080]/40'
                        }`}
                      >
                        {t(`পেজ ${pg.pageNumber}`, `Page ${pg.pageNumber}`)}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Included Note Switcher Tabs */}
              <div
                role="tablist"
                aria-label={t('বান্ডিলের নোট নির্বাচন করুন', 'Select bundled note to preview')}
                className="flex flex-wrap items-center gap-2 pt-1"
              >
                {bundle.products.map((item, idx) => {
                  const isNoteActive = idx === selectedNoteIdx;
                  return (
                    <button
                      key={item.id}
                      type="button"
                      role="tab"
                      aria-selected={isNoteActive}
                      onClick={() => {
                        setSelectedNoteIdx(idx);
                        setActivePageIndex(0);
                      }}
                      className={`px-3.5 py-2 rounded-xl text-xs font-bold border transition-colors cursor-pointer inline-flex items-center gap-2 ${
                        isNoteActive
                          ? 'bg-[#1E2557] border-[#1E2557] text-white shadow-xs'
                          : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#4B526E] hover:bg-[#FDF2F8] hover:text-[#C02080] hover:border-[#C02080]/40'
                      }`}
                    >
                      <BookOpen className="w-3.5 h-3.5 shrink-0" />
                      <span>{item.title}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Simulated PDF Page Sheet */}
            <div className="rounded-2xl bg-gradient-to-b from-[#F8FAFC] to-[#F4F5FA] border border-[#E2E8F0] p-4 sm:p-7">
              <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-[#DCE4F0] shadow-sm p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#ECEEF6]">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#EBF4FD] text-[#2540C8] text-xs font-bold">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>
                      {activeNote.title} · {currentPreviewPage.chapterTag}
                    </span>
                  </span>
                  <span className="text-[11px] font-semibold text-[#5A5F76] tabular-nums">
                    {t(
                      `পেজ ${currentPreviewPage.pageNumber} / ${activeNote.pages}`,
                      `Page ${currentPreviewPage.pageNumber} of ${activeNote.pages}`,
                    )}
                  </span>
                </div>

                <div className="space-y-3">
                  <h3 className="font-display text-lg sm:text-xl font-extrabold text-[#1E2557]">
                    {currentPreviewPage.heading}
                  </h3>

                  {currentPreviewPage.content.map((para, idx) => (
                    <p
                      key={idx}
                      className="text-sm sm:text-[15px] text-[#334155] leading-relaxed"
                    >
                      {para}
                    </p>
                  ))}
                </div>

                <div className="rounded-xl bg-[#FFF7E3] border border-[#F4E5BD] p-4 space-y-1.5">
                  <p className="text-xs font-bold text-[#C02080] uppercase tracking-wider">
                    {currentPreviewPage.highlightTitle}
                  </p>
                  <p className="text-xs sm:text-sm font-semibold text-[#1E2557] leading-relaxed">
                    {currentPreviewPage.highlightBody}
                  </p>
                </div>

                {isLastPreviewPage && (
                  <div className="rounded-xl bg-[#FDF2F8] border border-[#C02080]/25 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div className="flex items-start gap-2.5">
                      <Lock className="w-4 h-4 text-[#C02080] shrink-0 mt-0.5" />
                      <div className="text-xs text-[#4B526E]">
                        <p className="font-bold text-[#1E2557]">
                          {t(
                            `এই বান্ডিলের সব ${bundle.products.length}টি নোট (${totalPages} পৃষ্ঠা) আনলক করুন`,
                            `Unlock all ${bundle.products.length} notes (${totalPages} pages) together`,
                          )}
                        </p>
                        <p className="mt-0.5">
                          {t(
                            `একসাথে বান্ডিল কিনলে সাশ্রয় হচ্ছে ৳${savingsAmount}। পেমেন্টের পরপরই সব পিডিএফ ডাউনলোড করতে পারবেন।`,
                            `Save ৳${savingsAmount} with this bundle and download all complete PDFs right after checkout.`,
                          )}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onBuyBundle(checkoutPayload)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#C02080] hover:bg-[#9E1667] text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Zap className="w-4 h-4" />
                      <span>
                        {t(
                          `বান্ডিল কিনুন — ৳${bundle.bundlePrice}`,
                          `Buy Bundle — ৳${bundle.bundlePrice}`,
                        )}
                      </span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Stepper & Buy CTA */}
            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-1">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  disabled={activePageIndex === 0}
                  onClick={() => setActivePageIndex((prev) => Math.max(0, prev - 1))}
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#FDF2F8] hover:text-[#C02080] hover:border-[#C02080]/40 disabled:opacity-40 disabled:pointer-events-none text-xs font-semibold text-[#1E2557] transition-colors cursor-pointer"
                >
                  <ChevronLeft className="w-4 h-4" />
                  <span>{t('আগের পেজ', 'Previous Page')}</span>
                </button>

                <span className="text-xs font-bold text-[#5A5F76] tabular-nums px-2">
                  {activePageIndex + 1} / {previewPages.length}
                </span>

                <button
                  type="button"
                  disabled={isLastPreviewPage}
                  onClick={() =>
                    setActivePageIndex((prev) =>
                      Math.min(previewPages.length - 1, prev + 1),
                    )
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl border border-[#E2E8F0] bg-white hover:bg-[#FDF2F8] hover:text-[#C02080] hover:border-[#C02080]/40 disabled:opacity-40 disabled:pointer-events-none text-xs font-semibold text-[#1E2557] transition-colors cursor-pointer"
                >
                  <span>{t('পরের পেজ', 'Next Page')}</span>
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => onBuyBundle(checkoutPayload)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer shadow-xs"
              >
                <Zap className="w-4 h-4" />
                <span>
                  {t(
                    `সম্পূর্ণ বান্ডিল কিনুন — ৳${bundle.bundlePrice}`,
                    `Buy Complete Bundle (${totalPages} Pages) — ৳${bundle.bundlePrice}`,
                  )}
                </span>
              </button>
            </div>
          </section>
        )}

        {/* Other Curated Bundles */}
        <section className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E2557]">
              {t('অন্যান্য জনপ্রিয় নোটস বান্ডিল', 'More Curated Notes Bundles')}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('ebooks')}
              className="text-xs sm:text-sm font-bold text-[#2540C8] hover:text-[#C02080] transition-colors cursor-pointer whitespace-nowrap"
            >
              {t('সব বান্ডিল ও ই-বুক দেখুন →', 'View All Bundles & Notes →')}
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {otherBundles.map((item) => {
              const items = getBundleProducts(item);
              const totalPgs = items.reduce((s, p) => s + p.pages, 0);
              const pct = Math.round(
                ((item.originalTotalPrice - item.bundlePrice) / item.originalTotalPrice) * 100,
              );
              return (
                <article
                  key={item.id}
                  className="bg-white rounded-2xl border border-[#E2E8F0] p-5 hover:shadow-md hover:border-[#C02080]/40 transition-all flex flex-col justify-between gap-4"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-[#2540C8]">
                        {lang === 'BN' ? item.levelLabelBn : item.levelLabelEn}
                      </span>
                      <span className="font-bold text-[#C02080] tabular-nums">
                        -{pct}% {t('সাশ্রয়', 'OFF')}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {items.map((p) => (
                        <img
                          key={p.id}
                          src={p.image}
                          alt={p.title}
                          referrerPolicy="no-referrer"
                          className="w-12 h-16 object-cover rounded-lg border border-[#E2E8F0]"
                        />
                      ))}
                    </div>

                    <div>
                      <h3 className="font-display text-base font-bold text-[#1E2557] leading-snug">
                        {lang === 'BN' ? item.titleBn : item.titleEn}
                      </h3>
                      <p className="text-xs text-[#5A5F76] mt-1 tabular-nums">
                        {items.length} {t('টি নোট', 'notes')} · {totalPgs} {t('পৃষ্ঠা', 'pages')}
                      </p>
                    </div>
                  </div>

                  <div className="pt-3 border-t border-[#ECEEF6] flex items-center justify-between gap-3">
                    <div className="flex items-baseline gap-2 tabular-nums">
                      <span className="text-lg font-extrabold text-[#2540C8]">
                        ৳{item.bundlePrice}
                      </span>
                      <span className="text-xs text-[#5A5F76] line-through">
                        ৳{item.originalTotalPrice}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => onOpenBundle(item)}
                      className="px-4 py-2 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-xs font-semibold inline-flex items-center gap-1.5 transition-colors cursor-pointer"
                    >
                      <Zap className="w-3.5 h-3.5" />
                      <span>{t('প্রিভিউ ও কিনুন', 'Buy Bundle')}</span>
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </section>
      </main>
    </div>
  );
};
