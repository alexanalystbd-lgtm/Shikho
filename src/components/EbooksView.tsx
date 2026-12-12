import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Heart,
  Star,
  BookOpen,
  ArrowRight,
  ChevronDown,
  X,
  Zap,
} from 'lucide-react';
import {
  PRODUCTS,
  CategoryKey,
  ProductItem,
} from '../data/exposeData';
import { useLanguage } from '../i18n/LanguageContext';
import { EbookCover } from './EbookCover';

export type EbookClassFilterId =
  | 'all'
  | 'primary'
  | 'secondary'
  | 'ssc'
  | 'hsc'
  | 'admission'
  | 'job-prep';

type ClassFilterId = EbookClassFilterId;

interface EbooksViewProps {
  selectedCategory: CategoryKey;
  onSelectCategory: (cat: CategoryKey) => void;
  initialClassTab?: EbookClassFilterId | null;
  initialSearch?: string;
  onOpenProduct: (product: ProductItem) => void;
}

type SubjectFilterId =
  | 'all'
  | 'math'
  | 'physics'
  | 'chemistry'
  | 'science'
  | 'english'
  | 'bangla-gk';

type SortOption = 'popular' | 'latest' | 'price-asc' | 'price-desc';

interface ClassTabOption {
  id: ClassFilterId;
  bn: string;
  en: string;
  mappedCategory: CategoryKey;
  haloClass: string;
  dotClass: string;
}

const ALL_CLASS_OPTION: ClassTabOption = {
  id: 'all',
  bn: 'সব ক্লাস',
  en: 'All Classes',
  mappedCategory: 'all',
  haloClass: 'bg-white/25',
  dotClass: 'bg-white',
};

const CLASS_TABS: ClassTabOption[] = [
  {
    id: 'primary',
    bn: 'প্রাথমিক',
    en: 'Primary',
    mappedCategory: 'primary',
    haloClass: 'bg-[#FEF3C7]',
    dotClass: 'bg-[#F59E0B]',
  },
  {
    id: 'secondary',
    bn: 'মাধ্যমিক',
    en: 'Secondary',
    mappedCategory: 'school',
    haloClass: 'bg-[#D1FAE5]',
    dotClass: 'bg-[#10B981]',
  },
  {
    id: 'ssc',
    bn: 'এসএসসি',
    en: 'SSC',
    mappedCategory: 'school',
    haloClass: 'bg-[#EDE9FE]',
    dotClass: 'bg-[#8B5CF6]',
  },
  {
    id: 'hsc',
    bn: 'এইচএসসি',
    en: 'HSC',
    mappedCategory: 'college',
    haloClass: 'bg-[#DBEAFE]',
    dotClass: 'bg-[#2563EB]',
  },
  {
    id: 'admission',
    bn: 'ভর্তি প্রস্তুতি',
    en: 'Admission Prep',
    mappedCategory: 'university',
    haloClass: 'bg-[#FCE7F3]',
    dotClass: 'bg-[#EC4899]',
  },
  {
    id: 'job-prep',
    bn: 'চাকরি প্রস্তুতি',
    en: 'Job Prep',
    mappedCategory: 'job-prep',
    haloClass: 'bg-[#CCFBF1]',
    dotClass: 'bg-[#0D9488]',
  },
];

const CLASS_DROPDOWN_OPTIONS: ClassTabOption[] = [ALL_CLASS_OPTION, ...CLASS_TABS];

const SUBJECT_OPTIONS: { id: SubjectFilterId; bn: string; en: string }[] = [
  { id: 'all', bn: 'সকল বিষয়', en: 'All Subjects' },
  { id: 'math', bn: 'গণিত', en: 'Math' },
  { id: 'physics', bn: 'পদার্থবিজ্ঞান', en: 'Physics' },
  { id: 'chemistry', bn: 'রসায়ন', en: 'Chemistry' },
  { id: 'science', bn: 'বিজ্ঞান', en: 'Science' },
  { id: 'english', bn: 'ইংরেজি', en: 'English' },
  { id: 'bangla-gk', bn: 'বাংলা ও সাধারণ জ্ঞান', en: 'Bangla & GK' },
];

const mapExternalCategoryToClassId = (cat: CategoryKey): ClassFilterId => {
  switch (cat) {
    case 'primary':
      return 'primary';
    case 'school':
      return 'secondary';
    case 'college':
      return 'hsc';
    case 'university':
      return 'admission';
    case 'job-prep':
      return 'job-prep';
    default:
      return 'all';
  }
};

interface EbookProductCardProps {
  product: ProductItem;
  wishlisted: boolean;
  onToggleWishlist: (id: string) => void;
  onOpenProduct: (product: ProductItem) => void;
}

const EbookProductCard: React.FC<EbookProductCardProps> = ({
  product,
  wishlisted,
  onToggleWishlist,
  onOpenProduct,
}) => {
  const { t } = useLanguage();

  const discountPct = Math.max(
    0,
    Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100),
  );

  return (
    <article className="group bg-white rounded-2xl border border-[#E2E8F0] overflow-hidden hover:shadow-lg hover:border-[#2540C8]/35 transition-all flex flex-col h-full">
      <div className="relative bg-[#F4F5FA] p-3 sm:p-3.5">
        {discountPct > 0 && (
          <span className="absolute top-5 left-5 z-10 px-2 py-0.5 rounded-md bg-[#C02080] text-white text-[11px] font-bold tabular-nums shadow-xs">
            -{discountPct}%
          </span>
        )}

        <button
          type="button"
          aria-label={t('উইশলিস্টে সংরক্ষণ করুন', 'Toggle wishlist')}
          aria-pressed={wishlisted}
          onClick={() => onToggleWishlist(product.id)}
          className={`absolute top-5 right-5 z-10 w-8 h-8 rounded-full flex items-center justify-center border transition-colors cursor-pointer ${
            wishlisted
              ? 'bg-[#FDF2F8] border-[#C02080]/40 text-[#C02080]'
              : 'bg-white/95 border-[#E2E8F0] text-[#5A5F76] hover:text-[#C02080]'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-[#C02080]' : ''}`} />
        </button>

        <button
          type="button"
          onClick={() => onOpenProduct(product)}
          aria-label={t(`${product.title} বিস্তারিত দেখুন`, `View details for ${product.title}`)}
          className="w-full aspect-[3/4] rounded-xl overflow-hidden bg-white shadow-sm flex items-center justify-center cursor-pointer"
        >
          <div className="w-full h-full transition-transform duration-150 group-hover:scale-[1.03]">
            <EbookCover product={product} />
          </div>
        </button>
      </div>

      <div className="p-3.5 sm:p-4 flex-1 flex flex-col">
        <div className="space-y-1.5">
          <p className="text-[11px] font-medium text-[#5A5F76] truncate">
            {product.type} · {product.classLabel}
          </p>

          <button
            type="button"
            onClick={() => onOpenProduct(product)}
            className="text-left block w-full cursor-pointer"
          >
            <h3 className="font-display text-sm sm:text-[15px] font-bold text-[#1E2557] group-hover:text-[#C02080] transition-colors line-clamp-2 leading-snug min-h-[2.6em]">
              {product.title}
            </h3>
          </button>

          <div className="flex items-center gap-1.5 text-xs tabular-nums">
            <Star className="w-3.5 h-3.5 text-[#D97706] fill-[#D97706] shrink-0" />
            <span className="font-bold text-[#1F243D]">{product.rating.toFixed(1)}</span>
            <span className="text-[#5A5F76]">
              ({product.reviewCount} {t('রিভিউ', 'reviews')})
            </span>
          </div>
        </div>

        <div className="mt-auto pt-3 space-y-2.5 border-t border-[#ECEEF6]">
          <div className="flex items-baseline justify-between gap-2 tabular-nums">
            <div className="flex items-baseline gap-2">
              <span className="text-base sm:text-lg font-extrabold text-[#2540C8]">
                ৳{product.price}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-xs text-[#5A5F76]/70 line-through">
                  ৳{product.originalPrice}
                </span>
              )}
            </div>
            <span className="text-[11px] font-medium text-[#5A5F76]">
              {product.pages}p
            </span>
          </div>

          <button
            type="button"
            onClick={() => onOpenProduct(product)}
            className="w-full py-2.5 px-3 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-xs font-semibold inline-flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Zap className="w-3.5 h-3.5 shrink-0" />
            <span>{t('এখনই কিনুন', 'Buy Now')}</span>
          </button>
        </div>
      </div>
    </article>
  );
};

const CompactBestSellerCard: React.FC<{
  product: ProductItem;
  rank: number;
  onOpenProduct: (product: ProductItem) => void;
}> = ({ product, rank, onOpenProduct }) => {
  const { t } = useLanguage();

  return (
    <article className="group bg-white rounded-2xl border border-[#E2E8F0] hover:border-[#C02080]/40 hover:shadow-md transition-all p-3 flex flex-col h-full">
      <button
        type="button"
        onClick={() => onOpenProduct(product)}
        className="relative w-full aspect-[3/4] rounded-xl bg-[#F4F5FA] overflow-hidden flex items-center justify-center cursor-pointer"
      >
        <span className="absolute top-2 left-2 z-10 px-2 py-0.5 rounded-md bg-[#1E2557]/90 text-white text-[10px] font-bold tabular-nums">
          #{rank}
        </span>
        <div className="w-full h-full transition-transform duration-150 group-hover:scale-[1.03]">
          <EbookCover product={product} />
        </div>
      </button>

      <div className="pt-2.5 flex-1 flex flex-col justify-between gap-2">
        <button
          type="button"
          onClick={() => onOpenProduct(product)}
          className="text-left cursor-pointer"
        >
          <h3 className="font-display text-xs sm:text-[13px] font-bold text-[#1E2557] group-hover:text-[#C02080] transition-colors line-clamp-2 leading-snug min-h-[2.6em]">
            {product.title}
          </h3>
        </button>

        <div className="space-y-2">
          <div className="flex items-baseline justify-between gap-1.5 tabular-nums">
            <div className="flex items-baseline gap-1.5">
              <span className="text-xs sm:text-sm font-extrabold text-[#2540C8]">
                ৳{product.price}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-[11px] text-[#5A5F76]/70 line-through">
                  ৳{product.originalPrice}
                </span>
              )}
            </div>
            <span className="inline-flex items-center gap-0.5 text-[11px] font-semibold text-[#1F243D]">
              <Star className="w-3 h-3 text-[#D97706] fill-[#D97706]" />
              {product.rating.toFixed(1)}
            </span>
          </div>

          <button
            type="button"
            onClick={() => onOpenProduct(product)}
            className="w-full py-2 px-2.5 rounded-lg bg-[#F4F5FA] hover:bg-[#C02080] text-[#2540C8] hover:text-white text-[11px] font-bold inline-flex items-center justify-center gap-1 transition-colors cursor-pointer whitespace-nowrap"
          >
            <Zap className="w-3 h-3 shrink-0" />
            <span>{t('এখনই কিনুন', 'Buy Now')}</span>
          </button>
        </div>
      </div>
    </article>
  );
};

export const EbooksView: React.FC<EbooksViewProps> = ({
  selectedCategory,
  onSelectCategory,
  initialClassTab = null,
  initialSearch = '',
  onOpenProduct,
}) => {
  const { lang, t } = useLanguage();

  const [query, setQuery] = useState(initialSearch);
  const [activeClass, setActiveClass] = useState<ClassFilterId>(() =>
    initialClassTab ?? mapExternalCategoryToClassId(selectedCategory),
  );
  const [activeSubject, setActiveSubject] = useState<SubjectFilterId>('all');
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [wishlistedIds, setWishlistedIds] = useState<string[]>([]);

  const catalogRef = useRef<HTMLElement | null>(null);
  const categoryScrollRef = useRef<HTMLDivElement | null>(null);
  const isInternalClassChangeRef = useRef(false);
  const dragStateRef = useRef({
    isDown: false,
    startX: 0,
    startScrollLeft: 0,
    didDrag: false,
  });
  const [isDraggingCategories, setIsDraggingCategories] = useState(false);

  useEffect(() => {
    const handleWindowMouseMove = (e: MouseEvent) => {
      if (!dragStateRef.current.isDown) return;
      const el = categoryScrollRef.current;
      if (!el) return;
      const dx = e.clientX - dragStateRef.current.startX;
      if (Math.abs(dx) > 5) {
        dragStateRef.current.didDrag = true;
        setIsDraggingCategories(true);
      }
      if (dragStateRef.current.didDrag) {
        el.scrollLeft = dragStateRef.current.startScrollLeft - dx;
      }
    };

    const handleWindowMouseUp = () => {
      if (!dragStateRef.current.isDown) return;
      dragStateRef.current.isDown = false;
      setIsDraggingCategories(false);
      window.setTimeout(() => {
        dragStateRef.current.didDrag = false;
      }, 0);
    };

    window.addEventListener('mousemove', handleWindowMouseMove);
    window.addEventListener('mouseup', handleWindowMouseUp);
    return () => {
      window.removeEventListener('mousemove', handleWindowMouseMove);
      window.removeEventListener('mouseup', handleWindowMouseUp);
    };
  }, []);

  useEffect(() => {
    if (isInternalClassChangeRef.current) {
      isInternalClassChangeRef.current = false;
      return;
    }
    setActiveClass(initialClassTab ?? mapExternalCategoryToClassId(selectedCategory));
  }, [selectedCategory, initialClassTab]);

  useEffect(() => {
    setQuery(initialSearch);
  }, [initialSearch]);

  const handleCategoryMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    const el = categoryScrollRef.current;
    if (!el) return;
    dragStateRef.current = {
      isDown: true,
      startX: e.clientX,
      startScrollLeft: el.scrollLeft,
      didDrag: false,
    };
  };

  const handleSelectClass = (
    classId: ClassFilterId,
    buttonEl?: HTMLButtonElement | null,
  ) => {
    isInternalClassChangeRef.current = true;
    const nextClass = activeClass === classId && classId !== 'all' ? 'all' : classId;
    setActiveClass(nextClass);
    const found = CLASS_DROPDOWN_OPTIONS.find((c) => c.id === nextClass);
    onSelectCategory(found ? found.mappedCategory : 'all');
    buttonEl?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  };

  const handleToggleWishlist = (id: string) => {
    setWishlistedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const catalogIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    PRODUCTS.forEach((p, idx) => map.set(p.id, idx));
    return map;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const filtered = PRODUCTS.filter((item) => {
      let matchesClass = true;
      if (activeClass === 'primary') {
        matchesClass = item.classTags.includes('primary');
      } else if (activeClass === 'secondary') {
        matchesClass =
          item.classTags.includes('class-6') ||
          item.classTags.includes('class-7') ||
          item.classTags.includes('class-8');
      } else if (activeClass === 'ssc') {
        matchesClass =
          item.classTags.includes('ssc') ||
          item.classTags.includes('class-9') ||
          item.classTags.includes('class-10');
      } else if (activeClass === 'hsc') {
        matchesClass =
          item.classTags.includes('hsc') ||
          item.classTags.includes('college');
      } else if (activeClass === 'admission') {
        matchesClass =
          item.classTags.includes('admission') ||
          item.classTags.includes('university');
      } else if (activeClass === 'job-prep') {
        matchesClass =
          item.classTags.includes('job-prep') ||
          item.classTags.includes('bcs');
      }

      let matchesSubject = true;
      if (activeSubject === 'bangla-gk') {
        matchesSubject =
          item.subjects.includes('bangla') || item.subjects.includes('gk');
      } else if (activeSubject !== 'all') {
        matchesSubject = item.subjects.includes(activeSubject);
      }

      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.classLabel.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q) ||
        item.subjects.some((s) => s.toLowerCase().includes(q)) ||
        item.chapters.some((ch) => ch.toLowerCase().includes(q));

      return matchesClass && matchesSubject && matchesSearch;
    });

    const sorted = [...filtered];
    if (sortBy === 'popular') {
      sorted.sort((a, b) => a.popularityRank - b.popularityRank);
    } else if (sortBy === 'latest') {
      sorted.sort(
        (a, b) =>
          (catalogIndexMap.get(b.id) ?? 0) - (catalogIndexMap.get(a.id) ?? 0),
      );
    } else if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.price - b.price);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.price - a.price);
    }

    return sorted;
  }, [activeClass, activeSubject, query, sortBy, catalogIndexMap]);

  const bestSellingProducts = useMemo(() => {
    return [...PRODUCTS].sort((a, b) => a.popularityRank - b.popularityRank).slice(0, 6);
  }, []);

  const resetAllFilters = () => {
    isInternalClassChangeRef.current = true;
    setQuery('');
    setActiveClass('all');
    setActiveSubject('all');
    setSortBy('popular');
    onSelectCategory('all');
  };

  const activeClassObj =
    CLASS_DROPDOWN_OPTIONS.find((c) => c.id === activeClass) ?? ALL_CLASS_OPTION;
  const activeSubjectObj =
    SUBJECT_OPTIONS.find((s) => s.id === activeSubject) ?? SUBJECT_OPTIONS[0];

  return (
    <div className="bg-[#F8FAFC] overflow-x-clip">
      {/* 1. Sticky Floating Translucent Class Category Bar (Drag & Touch Swipeable) */}
      <section
        aria-label={t('ক্লাস ক্যাটাগরি ফিল্টার', 'Class Category Filter')}
        className="sticky top-16 z-30 bg-transparent pointer-events-none pt-1 pb-2"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="pointer-events-auto bg-white rounded-2xl border border-[#E6ECF5] shadow-[0_8px_24px_rgba(30,37,87,0.08)] px-3 sm:px-4 py-2.5 sm:py-3">
            <div
              ref={categoryScrollRef}
              onMouseDown={handleCategoryMouseDown}
              onClickCapture={(e) => {
                if (dragStateRef.current.didDrag) {
                  e.preventDefault();
                  e.stopPropagation();
                  dragStateRef.current.didDrag = false;
                }
              }}
              role="tablist"
              aria-label={t('ক্লাস নির্বাচন করুন', 'Select Class')}
              className={`flex items-center justify-start md:justify-center gap-2 sm:gap-3 overflow-x-auto touch-pan-x no-scrollbar select-none px-0.5 ${
                isDraggingCategories ? 'cursor-grabbing' : 'cursor-grab'
              }`}
            >
              {CLASS_TABS.map((tab) => {
                const isActive = activeClass === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    draggable={false}
                    onClick={(e) => handleSelectClass(tab.id, e.currentTarget)}
                    className={`inline-flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-full border text-xs sm:text-sm font-bold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                      isActive
                        ? 'bg-[#4A5972] border-[#4A5972] text-white shadow-[0_6px_14px_rgba(74,89,114,0.28)]'
                        : 'bg-white border-[#E5EAF2] text-[#334155] hover:bg-[#FDF2F8] hover:text-[#C02080] hover:border-[#C02080]/45'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`w-4 h-4 rounded-full inline-flex items-center justify-center shrink-0 ${
                        isActive ? 'bg-white/25' : tab.haloClass
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full ${
                          isActive ? 'bg-white' : tab.dotClass
                        }`}
                      />
                    </span>
                    <span>{lang === 'BN' ? tab.bn : tab.en}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 2. Ebook Page Hero Banner (Below Categories) */}
      <section
        aria-label={t('ই-বুক হিরো ব্যানার', 'Ebooks Hero Banner')}
        className="pt-2 pb-1"
      >
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6">
          <div className="relative overflow-hidden rounded-2xl sm:rounded-3xl bg-gradient-to-r from-white via-[#F6FAFF] to-[#DCF0FD] border border-[#DCE8F8] shadow-[0_10px_28px_rgba(30,37,87,0.06)] px-5 sm:px-8 lg:px-10 py-5 sm:py-6 lg:py-7 grid grid-cols-1 md:grid-cols-12 gap-5 sm:gap-6 items-center">
            {/* Soft ambient sky-blue glow on right */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-12 -top-12 w-64 h-64 sm:w-80 sm:h-80 rounded-full bg-[#BAE6FD]/45 blur-2xl"
            />

            <div className="md:col-span-7 space-y-2.5 text-center md:text-left relative z-10">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#EFF6FF] border border-[#DBEAFE] text-[11px] sm:text-xs font-bold text-[#1D70D6]">
                <span
                  aria-hidden="true"
                  className="w-3 h-3 rounded-full bg-[#BFDBFE] inline-flex items-center justify-center shrink-0"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-[#0284C7]" />
                </span>
                <span>{t('Expose বুক স্টোর', 'Expose Book Store')}</span>
              </div>

              <h1 className="font-display text-2xl sm:text-3xl lg:text-[36px] font-extrabold leading-tight tracking-tight">
                <span className="text-[#0F172A]">
                  {t('প্রয়োজনীয় বই,', 'Essential Books,')}
                </span>{' '}
                <span className="text-[#0EA5E9]">
                  {t('এক জায়গায়', 'All in One Place')}
                </span>
              </h1>

              <p className="text-xs sm:text-[13px] lg:text-sm text-[#475569] leading-relaxed max-w-xl mx-auto md:mx-0">
                {t(
                  'একাডেমিক, বোর্ড পরীক্ষা ও ভর্তি প্রস্তুতির বই—ক্যাটাগরি থেকে বেছে নিন, পেইজ প্রিভিউ দেখুন এবং সরাসরি সংগ্রহ করুন।',
                  'Academic, board exam, and admission preparation books—pick from categories, preview sample pages, and order directly.',
                )}
              </p>
            </div>

            <div className="md:col-span-5 relative z-10 flex items-center justify-center md:justify-end py-1">
              <div className="flex items-center justify-center gap-2 sm:gap-3">
                {[PRODUCTS[2], PRODUCTS[0], PRODUCTS[5]].map((showcaseBook, idx) => {
                  const tiltClasses =
                    idx === 0
                      ? '-rotate-6 translate-y-2 z-10'
                      : idx === 1
                        ? 'rotate-1 -translate-y-1.5 z-20 scale-105'
                        : 'rotate-6 translate-y-1.5 z-10';
                  return (
                    <button
                      key={showcaseBook.id}
                      type="button"
                      onClick={() => onOpenProduct(showcaseBook)}
                      aria-label={showcaseBook.title}
                      className={`group w-[78px] sm:w-[94px] md:w-[88px] lg:w-[108px] aspect-[3/4] p-1 sm:p-1.5 rounded-xl sm:rounded-2xl bg-white border border-[#E2E8F0] shadow-[0_12px_24px_rgba(15,23,42,0.11)] transition-transform duration-200 hover:-translate-y-2 hover:z-30 cursor-pointer shrink-0 ${tiltClasses}`}
                    >
                      <div className="w-full h-full rounded-lg sm:rounded-xl overflow-hidden">
                        <EbookCover product={showcaseBook} />
                      </div>
                    </button>
                  );
                })}
              </div>
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-[1240px] mx-auto px-4 sm:px-6 py-7 space-y-12">
        {/* 3. Featured / Filtered Ebooks Section with Lightweight Inline Search & Subject Chips */}
        <section ref={catalogRef} className="space-y-4 scroll-mt-36">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3.5">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E2557]">
                {activeClass === 'all' && activeSubject === 'all' && !query.trim()
                  ? t('ফিচার্ড ই-বুকসমূহ', 'Featured Ebooks')
                  : t('নির্বাচিত ক্লাস ও বিষয়ের ই-বুকসমূহ', 'Filtered Ebooks & Handnotes')}
              </h2>
              <p className="text-xs sm:text-sm text-[#5A5F76] mt-0.5 tabular-nums">
                {lang === 'BN' ? activeClassObj.bn : activeClassObj.en}
                <span aria-hidden="true"> · </span>
                {lang === 'BN' ? activeSubjectObj.bn : activeSubjectObj.en}
                <span aria-hidden="true"> · </span>
                {t(
                  `মোট ${filteredProducts.length}টি ই-বুক পাওয়া গেছে`,
                  `${filteredProducts.length} ebooks found`,
                )}
              </p>
            </div>

            {/* Compact Live Search + Sort */}
            <div className="flex flex-wrap sm:flex-nowrap items-center gap-2.5">
              <div className="relative flex-1 sm:w-60 md:w-64">
                <label htmlFor="ebook-search-input" className="sr-only">
                  {t('বই বা নোটস খুঁজুন', 'Search ebooks or notes')}
                </label>
                <Search className="w-4 h-4 text-[#2540C8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
                <input
                  id="ebook-search-input"
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder={t('বই, বিষয় বা অধ্যায় লিখুন...', 'Search book or topic...')}
                  className="w-full pl-9 pr-8 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs sm:text-sm text-[#1F243D] placeholder:text-[#5A5F76] focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                />
                {query && (
                  <button
                    type="button"
                    aria-label={t('সার্চ মুছুন', 'Clear search')}
                    onClick={() => setQuery('')}
                    className="absolute right-2 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#5A5F76] hover:text-[#C02080] hover:bg-[#FDF2F8] transition-colors cursor-pointer"
                  >
                    <X className="w-3.5 h-3.5" />
                  </button>
                )}
              </div>

              <div className="relative shrink-0">
                <label htmlFor="ebook-sort-select" className="sr-only">
                  {t('সর্ট করুন', 'Sort ebooks')}
                </label>
                <select
                  id="ebook-sort-select"
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value as SortOption)}
                  className="appearance-none pl-3 pr-7 py-2 rounded-xl bg-white border border-[#E2E8F0] text-xs sm:text-sm font-semibold text-[#1F243D] focus:outline-none focus:ring-2 focus:ring-[#2540C8] cursor-pointer"
                >
                  <option value="popular">{t('জনপ্রিয়তা', 'Popularity')}</option>
                  <option value="latest">{t('সর্বশেষ', 'Latest')}</option>
                  <option value="price-asc">{t('কম দাম', 'Lowest Price')}</option>
                  <option value="price-desc">{t('বেশি দাম', 'Highest Price')}</option>
                </select>
                <ChevronDown className="w-3.5 h-3.5 text-[#5A5F76] pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2" />
              </div>
            </div>
          </div>

          {/* Instant One-Tap Subject Filter Chips */}
          <div
            role="group"
            aria-label={t('বিষয় ফিল্টার', 'Filter by Subject')}
            className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-1"
          >
            {SUBJECT_OPTIONS.map((subj) => {
              const isSelected = activeSubject === subj.id;
              return (
                <button
                  key={subj.id}
                  type="button"
                  onClick={() => setActiveSubject(subj.id)}
                  className={`px-3.5 py-1.5 rounded-full border text-xs font-semibold transition-all whitespace-nowrap shrink-0 cursor-pointer ${
                    isSelected
                      ? 'bg-[#2540C8] border-[#2540C8] text-white shadow-xs'
                      : 'bg-white border-[#E2E8F0] text-[#475569] hover:bg-[#FDF2F8] hover:text-[#C02080] hover:border-[#C02080]/45'
                  }`}
                >
                  {lang === 'BN' ? subj.bn : subj.en}
                </button>
              );
            })}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-12 text-center space-y-3">
              <BookOpen className="w-10 h-10 text-[#2540C8] mx-auto" />
              <p className="font-display text-base font-bold text-[#1E2557]">
                {t(
                  'নির্বাচিত ক্লাস ও বিষয়ের সাথে মিলছে এমন ই-বুক পাওয়া যায়নি',
                  'No ebooks matched your selected class and subject',
                )}
              </p>
              <p className="text-xs text-[#5A5F76]">
                {t(
                  'অন্য বিষয় নির্বাচন করুন অথবা নিচের বেস্ট সেলিং ই-বুকগুলো দেখুন।',
                  'Try switching subject or reset filters to browse all available study notes.',
                )}
              </p>
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-4 py-2 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-xs font-semibold transition-colors cursor-pointer"
              >
                {t('সব ই-বুক দেখুন', 'View All Ebooks')}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 items-stretch">
              {filteredProducts.map((product) => (
                <EbookProductCard
                  key={product.id}
                  product={product}
                  wishlisted={wishlistedIds.includes(product.id)}
                  onToggleWishlist={handleToggleWishlist}
                  onOpenProduct={onOpenProduct}
                />
              ))}
            </div>
          )}
        </section>

        {/* 3. Best Selling Ebooks Section */}
        <section className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E2557]">
                {t('বেস্ট সেলিং ই-বুকসমূহ', 'Best Selling Ebooks')}
              </h2>
              <p className="text-xs sm:text-sm text-[#5A5F76] mt-0.5">
                {t(
                  'শিক্ষার্থীদের সবচেয়ে বেশি সংগৃহীত ও উচ্চ রেটিংপ্রাপ্ত নোটস ও গাইড',
                  'Top-rated study guides and handnotes most downloaded by students',
                )}
              </p>
            </div>
            <button
              type="button"
              onClick={() => {
                resetAllFilters();
                scrollToCatalog();
              }}
              className="inline-flex items-center gap-1 text-xs sm:text-sm font-bold text-[#2540C8] hover:text-[#C02080] transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>{t('সব দেখুন', 'View All')}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 items-stretch">
            {bestSellingProducts.map((product, index) => (
              <CompactBestSellerCard
                key={`bestseller-${product.id}`}
                product={product}
                rank={index + 1}
                onOpenProduct={onOpenProduct}
              />
            ))}
          </div>
        </section>
      </main>
    </div>
  );
};
