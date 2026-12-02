import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Eye,
  FileText,
  Heart,
  Lock,
  ShieldCheck,
  Sparkles,
  Star,
  User,
  Zap,
  Layers,
} from 'lucide-react';
import {
  getBundleProducts,
  NOTE_BUNDLES,
  NoteBundleItem,
  PageId,
  PRODUCTS,
  ProductItem,
} from '../data/exposeData';
import { useLanguage } from '../i18n/LanguageContext';

interface EbookDetailsViewProps {
  product: ProductItem;
  backPageLabel?: string;
  onBack: () => void;
  onNavigate: (page: PageId) => void;
  onBuyNow: (product: ProductItem) => void;
  onOpenProduct: (product: ProductItem) => void;
  onOpenBundle?: (bundle: NoteBundleItem) => void;
}

export const EbookDetailsView: React.FC<EbookDetailsViewProps> = ({
  product,
  backPageLabel,
  onBack,
  onNavigate,
  onBuyNow,
  onOpenProduct,
  onOpenBundle,
}) => {
  const { lang, t } = useLanguage();
  const [coverFailed, setCoverFailed] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);
  const [activePageIndex, setActivePageIndex] = useState(0);
  const previewReaderRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    setActivePageIndex(0);
    setCoverFailed(false);
  }, [product.id]);

  const discountPct = Math.max(
    0,
    Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100),
  );
  const savingsAmount = Math.max(0, product.originalPrice - product.price);

  const previewPages = product.previewPages || [];
  const currentPreviewPage = previewPages[activePageIndex] ?? previewPages[0];
  const isLastPreviewPage = activePageIndex === previewPages.length - 1;

  const scrollToPreviewReader = () => {
    setActivePageIndex(0);
    previewReaderRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const relatedProducts = useMemo(() => {
    const sameCategory = PRODUCTS.filter(
      (item) => item.id !== product.id && item.category === product.category,
    );
    const others = PRODUCTS.filter(
      (item) => item.id !== product.id && item.category !== product.category,
    ).sort((a, b) => a.popularityRank - b.popularityRank);
    return [...sameCategory, ...others].slice(0, 4);
  }, [product]);

  const containingBundle = useMemo(
    () =>
      NOTE_BUNDLES.find((b) => b.includedProductIds.includes(product.id)) ?? null,
    [product.id],
  );

  return (
    <div className="bg-[#F8FAFC] overflow-x-hidden">
      {/* Breadcrumb Bar */}
      <div className="bg-white border-b border-[#E5E8F5]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <nav aria-label={t('ব্রেডক্রাম্ব', 'Breadcrumb')} className="flex items-center gap-2 text-xs text-[#5A5F76] min-w-0">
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
              {t('ই-বুক', 'Ebooks')}
            </button>
            <span aria-hidden="true">/</span>
            <span className="font-semibold text-[#1E2557] truncate">
              {product.title}
            </span>
          </nav>

          <button
            type="button"
            onClick={onBack}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#2540C8] hover:text-[#C02080] transition-colors cursor-pointer whitespace-nowrap shrink-0"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{backPageLabel || t('ই-বুক তালিকায় ফিরুন', 'Back to Ebooks')}</span>
          </button>
        </div>
      </div>

      <main className="max-w-[1240px] mx-auto px-4 sm:px-6 py-8 sm:py-10 space-y-12">
        {/* Product Hero Details */}
        <section className="bg-white rounded-3xl border border-[#E2E8F0] shadow-xs p-5 sm:p-8 lg:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Book Cover Column */}
            <div className="lg:col-span-5 space-y-3">
              <div className="relative rounded-2xl bg-[#F4F5FA] border border-[#E5E8F5] p-6 sm:p-8 flex items-center justify-center">
                {discountPct > 0 && (
                  <span className="absolute top-4 left-4 z-10 px-2.5 py-1 rounded-md bg-[#C02080] text-white text-xs font-bold tabular-nums shadow-xs">
                    -{discountPct}% {t('ছাড়', 'OFF')}
                  </span>
                )}

                <button
                  type="button"
                  aria-label={t('উইশলিস্টে সংরক্ষণ করুন', 'Save to wishlist')}
                  aria-pressed={wishlisted}
                  onClick={() => setWishlisted((prev) => !prev)}
                  className={`absolute top-4 right-4 z-10 w-9 h-9 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
                    wishlisted
                      ? 'bg-[#FDF2F8] border-[#C02080]/40 text-[#C02080]'
                      : 'bg-white border-[#E2E8F0] text-[#5A5F76] hover:text-[#C02080]'
                  }`}
                >
                  <Heart className={`w-4 h-4 ${wishlisted ? 'fill-[#C02080]' : ''}`} />
                </button>

                <div className="w-full max-w-[300px] aspect-[3/4] rounded-xl overflow-hidden shadow-md bg-white flex items-center justify-center">
                  {coverFailed ? (
                    <div className="w-full h-full bg-gradient-to-br from-[#EBF4FD] to-[#EAEFF7] flex flex-col items-center justify-center p-6 text-center">
                      <BookOpen className="w-12 h-12 text-[#233488] mb-3" />
                      <p className="font-display text-sm font-bold text-[#1E2557]">
                        {product.title}
                      </p>
                    </div>
                  ) : (
                    <img
                      src={product.image}
                      alt={`${product.title} — ${product.type} cover`}
                      referrerPolicy="no-referrer"
                      decoding="async"
                      onError={() => setCoverFailed(true)}
                      className="w-full h-full object-cover"
                    />
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={scrollToPreviewReader}
                className="w-full py-2.5 px-4 rounded-xl bg-[#FDF2F8] hover:bg-[#C02080] text-[#C02080] hover:text-white border border-[#C02080]/30 hover:border-[#C02080] text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
              >
                <Eye className="w-4 h-4" />
                <span>
                  {t(
                    `ভেতরের ${previewPages.length}টি ফ্রি স্যাম্পল পেজ পড়ুন`,
                    `Read ${previewPages.length} Free Sample Pages`,
                  )}
                </span>
              </button>
            </div>

            {/* Book Details Column */}
            <div className="lg:col-span-7 space-y-6">
              <div className="space-y-2.5">
                <p className="text-xs font-bold text-[#2540C8] tracking-wide">
                  {product.type} <span aria-hidden="true">·</span> {product.classLabel}
                </p>

                <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#1E2557] leading-tight [text-wrap:balance]">
                  {product.title}
                </h1>

                <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs sm:text-sm text-[#4B526E]">
                  <span className="inline-flex items-center gap-1.5 font-medium">
                    <User className="w-4 h-4 text-[#2540C8]" />
                    <span>
                      {t('লেখক / সম্পাদক:', 'Author:')} <strong className="text-[#1E2557]">{product.author}</strong>
                    </span>
                  </span>

                  <span aria-hidden="true" className="text-slate-300">|</span>

                  <span className="inline-flex items-center gap-1.5 tabular-nums">
                    <Star className="w-4 h-4 text-[#D97706] fill-[#D97706]" />
                    <strong className="text-[#1E2557]">{product.rating.toFixed(1)}</strong>
                    <span>
                      ({product.reviewCount} {t('রিভিউ', 'reviews')})
                    </span>
                  </span>
                </div>
              </div>

              {/* Price & Discount Box */}
              <div className="rounded-2xl bg-[#F4F5FA] border border-[#E5E8F5] p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4">
                <div className="flex flex-wrap items-baseline gap-3 tabular-nums">
                  <span className="font-display text-3xl font-extrabold text-[#2540C8]">
                    ৳{product.price}
                  </span>
                  {product.originalPrice > product.price && (
                    <>
                      <span className="text-base text-[#5A5F76] line-through">
                        ৳{product.originalPrice}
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

                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#16A34A]">
                  <ShieldCheck className="w-4 h-4" />
                  <span>{t('তাৎক্ষণিক পিডিএফ ডেলিভারি', 'Instant PDF Access')}</span>
                </span>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <h2 className="font-display text-sm font-bold text-[#1E2557]">
                  {t('বইয়ের বিবরণ', 'About This Ebook')}
                </h2>
                <p className="text-sm text-[#4B526E] leading-relaxed">
                  {product.description}
                </p>
              </div>

              {/* File Format, Page Count & Size */}
              <div className="grid grid-cols-3 gap-3">
                <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5">
                  <p className="text-[11px] font-medium text-[#5A5F76]">
                    {t('ফাইল ফরম্যাট', 'File Format')}
                  </p>
                  <p className="font-display text-sm font-bold text-[#1E2557] mt-0.5 inline-flex items-center gap-1.5">
                    <FileText className="w-4 h-4 text-[#2540C8]" />
                    <span>PDF</span>
                  </p>
                </div>

                <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5">
                  <p className="text-[11px] font-medium text-[#5A5F76]">
                    {t('মোট পৃষ্ঠা', 'Page Count')}
                  </p>
                  <p className="font-display text-sm font-bold text-[#1E2557] mt-0.5 tabular-nums inline-flex items-center gap-1.5">
                    <BookOpen className="w-4 h-4 text-[#2540C8]" />
                    <span>
                      {product.pages} {t('পৃষ্ঠা', 'Pages')}
                    </span>
                  </p>
                </div>

                <div className="rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] p-3.5">
                  <p className="text-[11px] font-medium text-[#5A5F76]">
                    {t('ফাইল সাইজ', 'File Size')}
                  </p>
                  <p className="font-display text-sm font-bold text-[#1E2557] mt-0.5 tabular-nums">
                    {product.fileSize}
                  </p>
                </div>
              </div>

              {/* Preview & Buy Now Action Buttons */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                <button
                  type="button"
                  onClick={scrollToPreviewReader}
                  className="py-3.5 px-5 rounded-xl bg-white hover:bg-[#C02080] text-[#2540C8] hover:text-white border border-[#2540C8] hover:border-[#C02080] text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Eye className="w-4 h-4" />
                  <span>{t('কয়েক পেজ প্রিভিউ দেখুন', 'Preview Sample Pages')}</span>
                </button>

                <button
                  type="button"
                  onClick={() => onBuyNow(product)}
                  className="py-3.5 px-5 rounded-xl bg-[#C02080] hover:bg-[#9E1667] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer shadow-sm"
                >
                  <Zap className="w-4 h-4" />
                  <span>{t(`এখনই কিনুন — ৳${product.price}`, `Buy Now — ৳${product.price}`)}</span>
                </button>
              </div>

              {/* Table of Contents */}
              <div className="pt-4 border-t border-[#ECEEF6] space-y-3">
                <h2 className="font-display text-base font-bold text-[#1E2557]">
                  {t('সূচিপত্র (অন্তর্ভুক্ত অধ্যায়সমূহ)', 'Table of Contents')}
                </h2>

                <ol className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {product.chapters.map((chapter, index) => (
                    <li
                      key={chapter}
                      className="rounded-xl bg-[#F8FAFC] border border-[#E5E8F5] px-3.5 py-2.5 text-xs sm:text-sm text-[#1F243D] flex items-start gap-2.5"
                    >
                      <span className="font-bold text-[#2540C8] tabular-nums shrink-0">
                        {String(index + 1).padStart(2, '0')}.
                      </span>
                      <span className="flex-1 leading-snug">{chapter}</span>
                      <CheckCircle2 className="w-4 h-4 text-[#16A34A] shrink-0 mt-0.5" />
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Multi-Page Sample Reader */}
        {currentPreviewPage && (
          <section
            ref={previewReaderRef}
            className="bg-white rounded-3xl border border-[#DCEBFA] shadow-sm p-5 sm:p-8 space-y-6 scroll-mt-24"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-[#ECEEF6] pb-4">
              <div className="space-y-1">
                <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C02080] uppercase tracking-wider">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>
                    {t(
                      `ফ্রি স্যাম্পল প্রিভিউ (পৃষ্ঠা ১–${previewPages.length})`,
                      `Free Sample Preview · Pages 1–${previewPages.length} of ${product.pages}`,
                    )}
                  </span>
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E2557]">
                  {t(
                    'কেনার আগে বইয়ের ভেতরের কয়েকটি পেজ পড়ে দেখুন',
                    'Read Sample Pages Before You Buy',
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

            {/* Simulated PDF Page Sheet */}
            <div className="rounded-2xl bg-gradient-to-b from-[#F8FAFC] to-[#F4F5FA] border border-[#E2E8F0] p-4 sm:p-7">
              <div className="max-w-3xl mx-auto bg-white rounded-2xl border border-[#DCE4F0] shadow-sm p-6 sm:p-8 space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#ECEEF6]">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-lg bg-[#EBF4FD] text-[#2540C8] text-xs font-bold">
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>{currentPreviewPage.chapterTag}</span>
                  </span>
                  <span className="text-[11px] font-semibold text-[#5A5F76] tabular-nums">
                    Expose Digital Edition · {t(`পেজ ${currentPreviewPage.pageNumber} / ${product.pages}`, `Page ${currentPreviewPage.pageNumber} of ${product.pages}`)}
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
                            `বাকি ${product.pages - previewPages.length}টি পেজ আনলক করতে কিনুন`,
                            `Unlock all remaining ${product.pages - previewPages.length} pages`,
                          )}
                        </p>
                        <p className="mt-0.5">
                          {t(
                            'পেমেন্ট সম্পন্ন করার সাথে সাথেই সম্পূর্ণ পিডিএফ ডাউনলোড করতে পারবেন।',
                            'Complete checkout to download the full printable PDF immediately.',
                          )}
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => onBuyNow(product)}
                      className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl bg-[#C02080] hover:bg-[#9E1667] text-white text-xs sm:text-sm font-bold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <Zap className="w-4 h-4" />
                      <span>{t(`এখনই কিনুন — ৳${product.price}`, `Buy Full PDF — ৳${product.price}`)}</span>
                    </button>
                  </div>
                )}
              </div>
            </div>

            {/* Bottom Page Stepper + Buy Now CTA */}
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
                onClick={() => onBuyNow(product)}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-xs sm:text-sm font-bold transition-colors cursor-pointer shadow-xs"
              >
                <Zap className="w-4 h-4" />
                <span>
                  {t(
                    `সম্পূর্ণ ই-বুক কিনুন — ৳${product.price}`,
                    `Buy Now (${product.pages} Pages) — ৳${product.price}`,
                  )}
                </span>
              </button>
            </div>
          </section>
        )}

        {/* Matching Bundle Upsell */}
        {containingBundle && onOpenBundle && (() => {
          const items = getBundleProducts(containingBundle);
          const savings = Math.max(
            0,
            containingBundle.originalTotalPrice - containingBundle.bundlePrice,
          );
          return (
            <section className="rounded-3xl bg-gradient-to-r from-[#EBF4FD] via-[#F5F9FE] to-[#FDF2F8] border border-[#DCEBFA] p-5 sm:p-7 flex flex-col md:flex-row md:items-center justify-between gap-5">
              <div className="flex items-center gap-4 min-w-0">
                <div className="flex items-center -space-x-3 shrink-0">
                  {items.slice(0, 3).map((p) => (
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
                  <p className="inline-flex items-center gap-1.5 text-xs font-bold text-[#C02080]">
                    <Layers className="w-3.5 h-3.5" />
                    <span>
                      {t(
                        'বান্ডিল অফার · একসাথে নিলে আরও সাশ্রয়',
                        'Bundle & Save · Available in Combo Pack',
                      )}
                    </span>
                  </p>
                  <h2 className="font-display text-base sm:text-lg font-extrabold text-[#1E2557]">
                    {lang === 'BN' ? containingBundle.titleBn : containingBundle.titleEn}
                  </h2>
                  <p className="text-xs text-[#4B526E] truncate">
                    {lang === 'BN'
                      ? containingBundle.subtitleBn
                      : containingBundle.subtitleEn}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <div className="tabular-nums">
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-xl font-extrabold text-[#2540C8]">
                      ৳{containingBundle.bundlePrice}
                    </span>
                    <span className="text-xs text-[#5A5F76] line-through">
                      ৳{containingBundle.originalTotalPrice}
                    </span>
                  </div>
                  <p className="text-[11px] font-bold text-[#C02080]">
                    {t(`সাশ্রয় ৳${savings}`, `Save ৳${savings}`)}
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => onOpenBundle(containingBundle)}
                  className="px-5 py-2.5 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Zap className="w-3.5 h-3.5" />
                  <span>{t('বান্ডিল প্রিভিউ দেখুন', 'View Bundle Deal')}</span>
                </button>
              </div>
            </section>
          );
        })()}

        {/* Related Ebooks Section */}
        <section className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E2557]">
              {t('সম্পর্কিত ই-বুক ও হ্যান্ডনোট', 'Related Ebooks & Handnotes')}
            </h2>
            <button
              type="button"
              onClick={() => onNavigate('ebooks')}
              className="text-xs sm:text-sm font-bold text-[#2540C8] hover:text-[#C02080] transition-colors cursor-pointer whitespace-nowrap"
            >
              {t('সব ই-বুক দেখুন →', 'View All Ebooks →')}
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-5">
            {relatedProducts.map((rel) => {
              const relDiscount = Math.max(
                0,
                Math.round(((rel.originalPrice - rel.price) / rel.originalPrice) * 100),
              );
              return (
                <article
                  key={rel.id}
                  className="bg-white rounded-2xl border border-[#E2E8F0] p-3.5 hover:shadow-md hover:border-[#2540C8]/35 transition-all flex flex-col h-full"
                >
                  <button
                    type="button"
                    onClick={() => onOpenProduct(rel)}
                    className="relative w-full aspect-[3/4] rounded-xl bg-[#F4F5FA] overflow-hidden cursor-pointer block"
                  >
                    {relDiscount > 0 && (
                      <span className="absolute top-2.5 left-2.5 z-10 px-2 py-0.5 rounded-md bg-[#C02080] text-white text-[11px] font-bold tabular-nums">
                        -{relDiscount}%
                      </span>
                    )}
                    <img
                      src={rel.image}
                      alt={`${rel.title} — ${rel.type} cover`}
                      referrerPolicy="no-referrer"
                      loading="lazy"
                      decoding="async"
                      className="w-full h-full object-cover transition-transform duration-150 hover:scale-[1.03]"
                    />
                  </button>

                  <div className="pt-3.5 flex-1 flex flex-col gap-2">
                    <p className="text-[11px] font-medium text-[#5A5F76] truncate">
                      {rel.type} · {rel.classLabel}
                    </p>

                    <button
                      type="button"
                      onClick={() => onOpenProduct(rel)}
                      className="text-left cursor-pointer"
                    >
                      <h3 className="font-display text-sm font-bold text-[#1E2557] hover:text-[#C02080] transition-colors line-clamp-2 min-h-[2.6em] leading-snug">
                        {rel.title}
                      </h3>
                    </button>

                    <div className="mt-auto pt-2.5 border-t border-[#ECEEF6] space-y-2.5">
                      <div className="flex items-baseline justify-between gap-2 tabular-nums">
                        <div className="flex items-baseline gap-2">
                          <span className="text-base font-extrabold text-[#2540C8]">
                            ৳{rel.price}
                          </span>
                          {rel.originalPrice > rel.price && (
                            <span className="text-xs text-[#5A5F76]/70 line-through">
                              ৳{rel.originalPrice}
                            </span>
                          )}
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenProduct(rel)}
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
        </section>
      </main>
    </div>
  );
};
