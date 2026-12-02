import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  Search,
  Heart,
  Star,
  BookOpen,
  GraduationCap,
  Landmark,
  Briefcase,
  Languages,
  Layers,
  Sparkles,
  Check,
  Mail,
  ArrowRight,
  ChevronDown,
  X,
  Zap,
  PackageCheck,
} from 'lucide-react';
import {
  computeCustomBundlePricing,
  EBOOK_HERO_IMAGE,
  getBundleProducts,
  MEMBERSHIP_CONFIG,
  NOTE_BUNDLES,
  NoteBundleItem,
  PRODUCTS,
  CategoryKey,
  ProductItem,
} from '../data/exposeData';
import { useLanguage } from '../i18n/LanguageContext';

interface EbooksViewProps {
  selectedCategory: CategoryKey;
  onSelectCategory: (cat: CategoryKey) => void;
  initialSearch?: string;
  onOpenProduct: (product: ProductItem) => void;
  onOpenBundle: (bundle: NoteBundleItem) => void;
  onOpenCustomBundle: (products: ProductItem[]) => void;
}

type StoreCategoryId =
  | 'all'
  | 'primary'
  | 'secondary'
  | 'hsc'
  | 'admission'
  | 'job-prep'
  | 'english';

type SortOption = 'popular' | 'latest' | 'price-asc' | 'price-desc';

interface StoreCategoryCardData {
  id: Exclude<StoreCategoryId, 'all'>;
  labelBn: string;
  labelEn: string;
  mappedCategory: CategoryKey;
  bgClass: string;
  iconColorClass: string;
  borderActiveClass: string;
  icon: React.ComponentType<{ className?: string }>;
}

const STORE_CATEGORIES: StoreCategoryCardData[] = [
  {
    id: 'primary',
    labelBn: 'প্রাথমিক (১ম–৫ম)',
    labelEn: 'Primary (1–5)',
    mappedCategory: 'primary',
    bgClass: 'bg-[#FFFBEB]',
    iconColorClass: 'text-[#D97706]',
    borderActiveClass: 'border-[#D97706] ring-2 ring-[#D97706]/20',
    icon: BookOpen,
  },
  {
    id: 'secondary',
    labelBn: 'মাধ্যমিক ও এসএসসি',
    labelEn: 'Secondary & SSC',
    mappedCategory: 'school',
    bgClass: 'bg-[#EFF6FF]',
    iconColorClass: 'text-[#2563EB]',
    borderActiveClass: 'border-[#2563EB] ring-2 ring-[#2563EB]/20',
    icon: GraduationCap,
  },
  {
    id: 'hsc',
    labelBn: 'কলেজ ও এইচএসসি',
    labelEn: 'College & HSC',
    mappedCategory: 'college',
    bgClass: 'bg-[#F0FDF4]',
    iconColorClass: 'text-[#16A34A]',
    borderActiveClass: 'border-[#16A34A] ring-2 ring-[#16A34A]/20',
    icon: Layers,
  },
  {
    id: 'admission',
    labelBn: 'বিশ্ববিদ্যালয় ভর্তি',
    labelEn: 'University Admission',
    mappedCategory: 'university',
    bgClass: 'bg-[#F5F3FF]',
    iconColorClass: 'text-[#7C3AED]',
    borderActiveClass: 'border-[#7C3AED] ring-2 ring-[#7C3AED]/20',
    icon: Landmark,
  },
  {
    id: 'job-prep',
    labelBn: 'চাকরি প্রস্তুতি',
    labelEn: 'Job Prep',
    mappedCategory: 'job-prep',
    bgClass: 'bg-[#F0FDFA]',
    iconColorClass: 'text-[#0D9488]',
    borderActiveClass: 'border-[#0D9488] ring-2 ring-[#0D9488]/20',
    icon: Briefcase,
  },
  {
    id: 'english',
    labelBn: 'ইংরেজি',
    labelEn: 'English',
    mappedCategory: 'all',
    bgClass: 'bg-[#FDF2F8]',
    iconColorClass: 'text-[#C02080]',
    borderActiveClass: 'border-[#C02080] ring-2 ring-[#C02080]/20',
    icon: Languages,
  },
];

const mapExternalCategoryToStoreId = (cat: CategoryKey): StoreCategoryId => {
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

interface CategoryCardProps {
  item: StoreCategoryCardData;
  active: boolean;
  label: string;
  onClick: () => void;
}

const EbookCategoryCard: React.FC<CategoryCardProps> = ({
  item,
  active,
  label,
  onClick,
}) => {
  const Icon = item.icon;
  return (
    <button
      type="button"
      aria-pressed={active}
      onClick={onClick}
      className={`group snap-start shrink-0 w-[138px] sm:w-[152px] md:w-full min-h-[104px] rounded-2xl px-3 py-3.5 bg-white border transition-colors flex flex-col items-center justify-center text-center gap-2.5 cursor-pointer hover:shadow-sm ${
        active
          ? item.borderActiveClass
          : 'border-[#E2ECF7] hover:border-[#C02080]/45 hover:bg-[#FDF2F8]/50'
      }`}
    >
      <span
        className={`w-11 h-11 rounded-xl ${item.bgClass} ${item.iconColorClass} flex items-center justify-center shrink-0`}
      >
        <Icon className="w-5 h-5" />
      </span>
      <span className="text-xs font-bold text-[#1E2557] group-hover:text-[#C02080] transition-colors leading-tight">
        {label}
      </span>
    </button>
  );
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
  const [imgFailed, setImgFailed] = useState(false);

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
          className="w-full aspect-[3/4] rounded-xl overflow-hidden bg-white flex items-center justify-center cursor-pointer"
        >
          {imgFailed ? (
            <div className="w-full h-full bg-gradient-to-br from-[#EBF4FD] to-[#EAEFF7] flex flex-col items-center justify-center p-4 text-center">
              <BookOpen className="w-9 h-9 text-[#233488] mb-2" />
              <span className="text-xs font-bold text-[#1E2557] line-clamp-2">
                {product.title}
              </span>
            </div>
          ) : (
            <img
              src={product.image}
              alt={`${product.title} — ${product.type} cover`}
              referrerPolicy="no-referrer"
              loading="lazy"
              decoding="async"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover transition-transform duration-150 group-hover:scale-[1.03]"
            />
          )}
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
  onOpenProduct: (product: ProductItem) => void;
}> = ({ product, onOpenProduct }) => {
  const [imgFailed, setImgFailed] = useState(false);

  return (
    <button
      type="button"
      onClick={() => onOpenProduct(product)}
      className="group bg-white rounded-2xl border border-[#E2E8F0] hover:border-[#C02080]/40 hover:shadow-md transition-all p-3 text-left flex flex-col h-full cursor-pointer"
    >
      <div className="w-full aspect-[3/4] rounded-xl bg-[#F4F5FA] overflow-hidden flex items-center justify-center">
        {imgFailed ? (
          <BookOpen className="w-7 h-7 text-[#233488]" />
        ) : (
          <img
            src={product.image}
            alt={`${product.title} — ${product.type} cover`}
            referrerPolicy="no-referrer"
            loading="lazy"
            decoding="async"
            onError={() => setImgFailed(true)}
            className="w-full h-full object-cover transition-transform duration-150 group-hover:scale-[1.03]"
          />
        )}
      </div>
      <div className="pt-2.5 flex-1 flex flex-col justify-between gap-1.5">
        <h3 className="font-display text-xs sm:text-[13px] font-bold text-[#1E2557] group-hover:text-[#C02080] transition-colors line-clamp-2 leading-snug min-h-[2.6em]">
          {product.title}
        </h3>
        <div className="flex items-baseline gap-1.5 tabular-nums">
          <span className="text-xs font-bold text-[#2540C8]">৳{product.price}</span>
          {product.originalPrice > product.price && (
            <span className="text-[11px] text-[#5A5F76]/70 line-through">
              ৳{product.originalPrice}
            </span>
          )}
        </div>
      </div>
    </button>
  );
};

export const EbooksView: React.FC<EbooksViewProps> = ({
  selectedCategory,
  onSelectCategory,
  initialSearch = '',
  onOpenProduct,
  onOpenBundle,
  onOpenCustomBundle,
}) => {
  const { lang, t } = useLanguage();
  const isInitialBundleFocus = initialSearch.trim().toLowerCase() === 'bundles';
  const [query, setQuery] = useState(isInitialBundleFocus ? '' : initialSearch);
  const [activeStoreCat, setActiveStoreCat] = useState<StoreCategoryId>(() =>
    mapExternalCategoryToStoreId(selectedCategory),
  );
  const [sortBy, setSortBy] = useState<SortOption>('popular');
  const [wishlistedIds, setWishlistedIds] = useState<string[]>([]);
  const [customBundleIds, setCustomBundleIds] = useState<string[]>([
    'hsc-physics-master',
    'english-grammar-handbook',
  ]);
  const [premiumRequested, setPremiumRequested] = useState(false);
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [heroImgFailed, setHeroImgFailed] = useState(false);

  const catalogRef = useRef<HTMLElement | null>(null);
  const bundlesRef = useRef<HTMLElement | null>(null);
  const isInternalCatChangeRef = useRef(false);

  useEffect(() => {
    if (isInternalCatChangeRef.current) {
      isInternalCatChangeRef.current = false;
      return;
    }
    setActiveStoreCat(mapExternalCategoryToStoreId(selectedCategory));
  }, [selectedCategory]);

  useEffect(() => {
    if (initialSearch.trim().toLowerCase() === 'bundles') {
      setQuery('');
      setTimeout(() => {
        bundlesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 80);
    } else {
      setQuery(initialSearch);
    }
  }, [initialSearch]);

  const handleSelectStoreCategory = (id: StoreCategoryId) => {
    isInternalCatChangeRef.current = true;
    setActiveStoreCat(id);
    if (id === 'all') {
      onSelectCategory('all');
    } else {
      const found = STORE_CATEGORIES.find((c) => c.id === id);
      if (found) onSelectCategory(found.mappedCategory);
    }
  };

  const handleToggleWishlist = (id: string) => {
    setWishlistedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const handleToggleCustomBundleItem = (id: string) => {
    setCustomBundleIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const scrollToCatalog = () => {
    catalogRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const scrollToBundles = () => {
    bundlesRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const catalogIndexMap = useMemo(() => {
    const map = new Map<string, number>();
    PRODUCTS.forEach((p, idx) => map.set(p.id, idx));
    return map;
  }, []);

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();

    const filtered = PRODUCTS.filter((item) => {
      let matchesCat = true;
      if (activeStoreCat === 'primary' || activeStoreCat === 'secondary') {
        matchesCat =
          item.category === 'school' ||
          item.classLabel.toLowerCase().includes('ssc');
      } else if (activeStoreCat === 'hsc') {
        matchesCat = item.category === 'college';
      } else if (activeStoreCat === 'admission') {
        matchesCat = item.category === 'university';
      } else if (activeStoreCat === 'job-prep') {
        matchesCat = item.category === 'job-prep';
      } else if (activeStoreCat === 'english') {
        matchesCat =
          item.title.toLowerCase().includes('english') ||
          item.description.toLowerCase().includes('english');
      }

      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.author.toLowerCase().includes(q) ||
        item.classLabel.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q) ||
        item.type.toLowerCase().includes(q) ||
        item.chapters.some((ch) => ch.toLowerCase().includes(q));

      return matchesCat && matchesSearch;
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
  }, [activeStoreCat, query, sortBy, catalogIndexMap]);

  const bestSellingProducts = useMemo(() => {
    return [...PRODUCTS].sort((a, b) => a.popularityRank - b.popularityRank).slice(0, 6);
  }, []);

  const visibleBundles = useMemo(() => {
    if (activeStoreCat === 'all' || activeStoreCat === 'english') {
      return NOTE_BUNDLES;
    }
    const targetCat: CategoryKey =
      activeStoreCat === 'primary' || activeStoreCat === 'secondary'
        ? 'school'
        : activeStoreCat === 'hsc'
          ? 'college'
          : activeStoreCat === 'admission'
            ? 'university'
            : 'job-prep';
    const matched = NOTE_BUNDLES.filter((b) => b.category === targetCat);
    return matched.length > 0 ? matched : NOTE_BUNDLES;
  }, [activeStoreCat]);

  const selectedCustomProducts = useMemo(
    () => PRODUCTS.filter((p) => customBundleIds.includes(p.id)),
    [customBundleIds],
  );

  const customBundlePricing = useMemo(
    () => computeCustomBundlePricing(selectedCustomProducts),
    [selectedCustomProducts],
  );

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    scrollToCatalog();
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim()) return;
    setSubscribed(true);
    setNewsletterEmail('');
  };

  const resetAllFilters = () => {
    setQuery('');
    setActiveStoreCat('all');
    setSortBy('popular');
    onSelectCategory('all');
  };

  const hasConfiguredMembershipPrice =
    MEMBERSHIP_CONFIG.monthlyPrice !== null && MEMBERSHIP_CONFIG.monthlyPrice > 0;

  return (
    <div className="bg-[#F8FAFC] overflow-x-hidden">
      {/* 1. Ebook Hero Banner */}
      <section className="relative bg-gradient-to-br from-[#EBF4FD] via-[#D5E9FC] to-[#F5F9FE] border-b border-[#E2ECF7]">
        <div className="max-w-[1240px] mx-auto px-4 sm:px-6 py-6 sm:py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
          <div className="lg:col-span-7 space-y-3">
            <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/85 border border-[#DCEBFA] text-xs font-bold text-[#C02080]">
              <Sparkles className="w-3.5 h-3.5 text-[#C02080]" />
              <span>{t('প্রিমিয়াম ই-বুক কালেকশন', 'Premium Ebooks Collection')}</span>
            </div>

            <h1 className="font-display text-2xl sm:text-[34px] font-extrabold text-[#1E2557] tracking-tight leading-[1.15] [text-wrap:balance]">
              {t('আপনার সাফল্যের শুরু এখান থেকেই!', 'Your Success Starts Here!')}
            </h1>

            <p className="text-sm text-[#4B526E] max-w-lg leading-relaxed">
              {t(
                'সকল পরীক্ষার জন্য মানসম্মত স্টাডি ম্যাটেরিয়াল, প্রস্তুতি গাইড এবং হ্যান্ডনোট সংগ্রহ করুন — বোর্ড পরীক্ষা থেকে শুরু করে ভর্তি ও চাকরির প্রস্তুতি পর্যন্ত।',
                'Get high-quality study materials, preparation guides and notes for all exams — from school and HSC boards to university admission and BCS.',
              )}
            </p>

            <div className="flex flex-wrap items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={scrollToCatalog}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-xs sm:text-sm font-semibold shadow-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <BookOpen className="w-4 h-4" />
                <span>{t('ই-বুক দেখুন', 'Browse Ebooks')}</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={scrollToBundles}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white hover:bg-[#C02080] text-[#C02080] hover:text-white border border-[#C02080]/40 hover:border-[#C02080] text-xs sm:text-sm font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer"
              >
                <Layers className="w-4 h-4" />
                <span>{t('নোটস বান্ডিল ও কম্বো (২৫% ছাড়)', 'Notes Bundles & Combos')}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="relative rounded-2xl overflow-hidden border border-white/80 shadow-md bg-[#EBF4FD] h-[200px] sm:h-[240px] lg:h-[260px] w-full">
              {heroImgFailed ? (
                <div className="w-full h-full flex flex-col items-center justify-center p-6 text-center bg-gradient-to-br from-[#D5E9FC] to-[#EBF4FD]">
                  <GraduationCap className="w-12 h-12 text-[#233488] mb-2" />
                  <p className="font-display text-base font-bold text-[#1E2557]">
                    {t('এক্সপোজ ডিজিটাল লাইব্রেরি', 'Expose Digital Ebook Library')}
                  </p>
                </div>
              ) : (
                <img
                  src={EBOOK_HERO_IMAGE}
                  alt={t(
                    'বই পড়া বাংলাদেশি শিক্ষার্থী',
                    'Bangladeshi college student reading a study book',
                  )}
                  referrerPolicy="no-referrer"
                  fetchPriority="high"
                  decoding="async"
                  onError={() => setHeroImgFailed(true)}
                  className="w-full h-full object-cover object-top sm:object-center"
                />
              )}
            </div>
          </div>
        </div>
      </section>

      <main className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 space-y-12">
        {/* 2. Horizontal Ebook Categories (Responsive Scroll on Mobile, 8-col Grid on Desktop) */}
        <section aria-label={t('ই-বুক ক্যাটাগরি', 'Ebook Categories')} className="space-y-4">
          <div className="flex items-center justify-between gap-3">
            <h2 className="font-display text-lg sm:text-xl font-bold text-[#1E2557]">
              {t('বিষয়ভিত্তিক ক্যাটাগরি নির্বাচন করুন', 'Browse by Ebook Category')}
            </h2>
            {activeStoreCat !== 'all' && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="text-xs font-semibold text-[#C02080] hover:text-[#9E1667] cursor-pointer whitespace-nowrap"
              >
                {t('সব দেখুন', 'Show All')}
              </button>
            )}
          </div>

          <div className="flex md:grid md:grid-cols-3 lg:grid-cols-6 gap-3 overflow-x-auto no-scrollbar md:overflow-visible pb-2 md:pb-0 snap-x snap-mandatory">
            {STORE_CATEGORIES.map((cat) => (
              <EbookCategoryCard
                key={cat.id}
                item={cat}
                active={activeStoreCat === cat.id}
                label={lang === 'BN' ? cat.labelBn : cat.labelEn}
                onClick={() =>
                  handleSelectStoreCategory(activeStoreCat === cat.id ? 'all' : cat.id)
                }
              />
            ))}
          </div>
        </section>

        {/* 3. Search and Filter Section */}
        <section aria-label={t('ই-বুক খুঁজুন ও ফিল্টার করুন', 'Search and Filter Ebooks')}>
          <form
            onSubmit={handleSearchSubmit}
            className="bg-white rounded-2xl border border-[#E2E8F0] shadow-xs p-3 sm:p-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-3 items-center"
          >
            <div className="relative sm:col-span-2 lg:col-span-5">
              <label htmlFor="ebook-search-input" className="sr-only">
                {t('ই-বুক, নোটস, বই খুঁজুন', 'Search ebooks, notes, books')}
              </label>
              <Search className="w-4 h-4 text-[#2540C8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
              <input
                id="ebook-search-input"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={t(
                  'ই-বুক, নোটস, বই বা লেখক খুঁজুন...',
                  'Search ebooks, notes, chapters, or author...',
                )}
                className="w-full pl-10 pr-9 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm text-[#1F243D] placeholder:text-[#5A5F76] focus:outline-none focus:ring-2 focus:ring-[#2540C8] focus:bg-white"
              />
              {query && (
                <button
                  type="button"
                  aria-label={t('সার্চ মুছুন', 'Clear search')}
                  onClick={() => setQuery('')}
                  className="absolute right-2.5 top-1/2 -translate-y-1/2 p-1 rounded-md text-[#5A5F76] hover:text-[#C02080] hover:bg-[#FDF2F8] transition-colors cursor-pointer"
                >
                  <X className="w-3.5 h-3.5" />
                </button>
              )}
            </div>

            <div className="relative lg:col-span-3">
              <label htmlFor="ebook-category-select" className="sr-only">
                {t('ক্যাটাগরি ফিল্টার', 'Filter by category')}
              </label>
              <select
                id="ebook-category-select"
                value={activeStoreCat}
                onChange={(e) =>
                  handleSelectStoreCategory(e.target.value as StoreCategoryId)
                }
                className="w-full appearance-none pl-3.5 pr-9 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm font-medium text-[#1F243D] focus:outline-none focus:ring-2 focus:ring-[#2540C8] cursor-pointer"
              >
                <option value="all">{t('সকল ক্যাটাগরি', 'All Categories')}</option>
                {STORE_CATEGORIES.map((cat) => (
                  <option key={cat.id} value={cat.id}>
                    {lang === 'BN' ? cat.labelBn : cat.labelEn}
                  </option>
                ))}
              </select>
              <ChevronDown className="w-4 h-4 text-[#5A5F76] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
            </div>

            <div className="relative lg:col-span-2">
              <label htmlFor="ebook-sort-select" className="sr-only">
                {t('সর্ট করুন', 'Sort ebooks')}
              </label>
              <select
                id="ebook-sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className="w-full appearance-none pl-3.5 pr-9 py-2.5 rounded-xl bg-[#F8FAFC] border border-[#E2E8F0] text-sm font-medium text-[#1F243D] focus:outline-none focus:ring-2 focus:ring-[#2540C8] cursor-pointer"
              >
                <option value="popular">{t('জনপ্রিয়তা', 'Popularity')}</option>
                <option value="latest">{t('সর্বশেষ', 'Latest')}</option>
                <option value="price-asc">{t('দাম: কম থেকে বেশি', 'Price: Low to High')}</option>
                <option value="price-desc">{t('দাম: বেশি থেকে কম', 'Price: High to Low')}</option>
              </select>
              <ChevronDown className="w-4 h-4 text-[#5A5F76] pointer-events-none absolute right-3 top-1/2 -translate-y-1/2" />
            </div>

            <div className="lg:col-span-2">
              <button
                type="submit"
                className="w-full py-2.5 px-4 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-sm font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
              >
                <Search className="w-4 h-4" />
                <span>{t('খুঁজুন', 'Search')}</span>
              </button>
            </div>
          </form>
        </section>

        {/* 4. Featured Ebooks Section */}
        <section ref={catalogRef} className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E2557]">
                {t('ফিচার্ড ই-বুকসমূহ', 'Featured Ebooks')}
              </h2>
              <p className="text-xs sm:text-sm text-[#5A5F76] mt-0.5 tabular-nums">
                {t(
                  `মোট ${filteredProducts.length}টি ই-বুক ও হ্যান্ডনোট দেখানো হচ্ছে`,
                  `Showing ${filteredProducts.length} curated ebooks & handnotes`,
                )}
              </p>
            </div>

            {(query || activeStoreCat !== 'all' || sortBy !== 'popular') && (
              <button
                type="button"
                onClick={resetAllFilters}
                className="px-3.5 py-1.5 rounded-lg border border-[#E2E8F0] bg-white hover:bg-[#FDF2F8] hover:text-[#C02080] hover:border-[#C02080]/40 text-xs font-semibold text-[#1E2557] transition-colors cursor-pointer"
              >
                {t('ফিল্টার রিসেট করুন', 'Reset Filters')}
              </button>
            )}
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white rounded-2xl border border-[#E2E8F0] p-12 text-center space-y-3">
              <BookOpen className="w-10 h-10 text-[#2540C8] mx-auto" />
              <p className="font-display text-base font-bold text-[#1E2557]">
                {t(
                  'আপনার সার্চ অনুযায়ী কোনো ই-বুক পাওয়া যায়নি',
                  'No ebooks or handnotes matched your filter',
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

        {/* 4B. Curated Notes Bundles & Custom Bundle Builder */}
        <section ref={bundlesRef} className="space-y-8 scroll-mt-24">
          <div className="space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-3">
              <div>
                <p className="text-xs font-bold text-[#C02080] uppercase tracking-wider">
                  {t('কম্বো নোটস প্যাকেজ', 'Combo Study Bundles')}
                </p>
                <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E2557] mt-0.5">
                  {t('নোটস বান্ডিল ও সাশ্রয়ী কম্বো অফার', 'Curated Notes Bundles & Combo Packs')}
                </h2>
                <p className="text-xs sm:text-sm text-[#5A5F76] mt-0.5">
                  {t(
                    'একাধিক নোট একসাথে বান্ডিলে নিয়ে বাঁচান ৪৫% পর্যন্ত — ভেতরের পেজ প্রিভিউ দেখে তারপর কিনুন',
                    'Save up to 45% with curated multi-note packs — preview sample pages of each note before buying',
                  )}
                </p>
              </div>
              {activeStoreCat !== 'all' && (
                <button
                  type="button"
                  onClick={resetAllFilters}
                  className="text-xs font-bold text-[#2540C8] hover:text-[#C02080] transition-colors cursor-pointer"
                >
                  {t('সব বান্ডিল দেখুন', 'Show All Bundles')}
                </button>
              )}
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 items-stretch">
              {visibleBundles.map((bundle) => {
                const items = getBundleProducts(bundle);
                const totalPages = items.reduce((s, p) => s + p.pages, 0);
                const savingsAmt = Math.max(0, bundle.originalTotalPrice - bundle.bundlePrice);
                const discountPct = Math.round(
                  (savingsAmt / bundle.originalTotalPrice) * 100,
                );

                return (
                  <article
                    key={bundle.id}
                    className="bg-white rounded-2xl border border-[#DCE4F0] hover:border-[#C02080]/45 hover:shadow-lg transition-all p-5 sm:p-6 flex flex-col justify-between gap-5"
                  >
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                        <span className="font-bold text-[#2540C8]">
                          {lang === 'BN' ? bundle.levelLabelBn : bundle.levelLabelEn} ·{' '}
                          {items.length} {t('টি নোট', 'Notes')} · {totalPages}{' '}
                          {t('পৃষ্ঠা', 'Pages')}
                        </span>
                        <span className="font-bold text-[#C02080] tabular-nums">
                          {t(`সাশ্রয় ৳${savingsAmt} (-${discountPct}%)`, `Save ৳${savingsAmt} (-${discountPct}%)`)}
                        </span>
                      </div>

                      {/* Cover thumbnails + title */}
                      <div className="flex items-start gap-4">
                        <button
                          type="button"
                          onClick={() => onOpenBundle(bundle)}
                          className="flex items-center -space-x-3 shrink-0 cursor-pointer group"
                          aria-label={lang === 'BN' ? bundle.titleBn : bundle.titleEn}
                        >
                          {items.slice(0, 3).map((p, idx) => (
                            <img
                              key={p.id}
                              src={p.image}
                              alt={p.title}
                              referrerPolicy="no-referrer"
                              className={`w-14 h-20 object-cover rounded-lg border-2 border-white shadow-sm transition-transform group-hover:scale-[1.03] ${
                                idx === 1 ? '-translate-y-1' : ''
                              }`}
                            />
                          ))}
                        </button>

                        <div className="min-w-0 space-y-1">
                          <button
                            type="button"
                            onClick={() => onOpenBundle(bundle)}
                            className="text-left cursor-pointer"
                          >
                            <h3 className="font-display text-base sm:text-lg font-extrabold text-[#1E2557] hover:text-[#C02080] transition-colors leading-snug">
                              {lang === 'BN' ? bundle.titleBn : bundle.titleEn}
                            </h3>
                          </button>
                          <p className="text-xs text-[#5A5F76] leading-relaxed line-clamp-2">
                            {lang === 'BN' ? bundle.descriptionBn : bundle.descriptionEn}
                          </p>
                        </div>
                      </div>

                      {/* Included Notes List */}
                      <ul className="space-y-1.5 pt-2 border-t border-[#ECEEF6] text-xs text-[#334155]">
                        {items.map((p) => (
                          <li key={p.id} className="flex items-center justify-between gap-2">
                            <span className="inline-flex items-center gap-2 min-w-0">
                              <Check className="w-3.5 h-3.5 text-[#16A34A] shrink-0" />
                              <span className="truncate font-medium">{p.title}</span>
                            </span>
                            <span className="text-[11px] text-[#5A5F76] tabular-nums shrink-0">
                              {p.pages}p · <span className="line-through">৳{p.price}</span>
                            </span>
                          </li>
                        ))}
                        {(lang === 'BN' ? bundle.bonusNotesBn : bundle.bonusNotesEn)
                          .slice(0, 1)
                          .map((bonus) => (
                            <li
                              key={bonus}
                              className="flex items-center gap-2 text-[#C02080] font-semibold pt-0.5"
                            >
                              <PackageCheck className="w-3.5 h-3.5 shrink-0" />
                              <span className="truncate">{bonus}</span>
                            </li>
                          ))}
                      </ul>
                    </div>

                    <div className="pt-3 border-t border-[#ECEEF6] flex flex-wrap items-center justify-between gap-3">
                      <div className="flex items-baseline gap-2.5 tabular-nums">
                        <span className="font-display text-xl font-extrabold text-[#2540C8]">
                          ৳{bundle.bundlePrice}
                        </span>
                        <span className="text-xs text-[#5A5F76] line-through">
                          ৳{bundle.originalTotalPrice}
                        </span>
                      </div>

                      <button
                        type="button"
                        onClick={() => onOpenBundle(bundle)}
                        className="px-5 py-2.5 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-xs sm:text-sm font-semibold inline-flex items-center gap-2 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        <Zap className="w-3.5 h-3.5 shrink-0" />
                        <span>{t('প্রিভিউ ও বান্ডিল কিনুন', 'Preview & Buy Bundle')}</span>
                      </button>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>

          {/* Interactive Custom Bundle Builder */}
          <div className="rounded-3xl bg-white border border-[#DCEBFA] shadow-xs p-5 sm:p-8 space-y-6">
            <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#ECEEF6] pb-5">
              <div className="space-y-1">
                <p className="text-xs font-bold text-[#2540C8] uppercase tracking-wider">
                  {t('কাস্টম বান্ডিল বিল্ডার', 'Build Your Own Notes Bundle')}
                </p>
                <h3 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E2557]">
                  {t(
                    'নিজের পছন্দমতো নোটস বাছাই করে কাস্টম বান্ডিল তৈরি করুন',
                    'Pick Any 2+ Notes & Save Up to 25% Automatically',
                  )}
                </h3>
                <p className="text-xs sm:text-sm text-[#5A5F76]">
                  {t(
                    '২টি নোট বাছাই করলে ১৫% ছাড় এবং ৩টি বা তার বেশি নোট বাছাই করলে ২৫% বান্ডিল ছাড় পাবেন।',
                    'Select 2 notes for 15% combo off, or 3+ notes for 25% off — preview pages inside before checkout.',
                  )}
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs font-bold tabular-nums shrink-0">
                <span
                  className={`px-3 py-1.5 rounded-lg border ${
                    selectedCustomProducts.length === 2
                      ? 'bg-[#FDF2F8] border-[#C02080] text-[#C02080]'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#5A5F76]'
                  }`}
                >
                  {t('২টি নোট = ১৫% ছাড়', '2 Notes = 15% OFF')}
                </span>
                <span
                  className={`px-3 py-1.5 rounded-lg border ${
                    selectedCustomProducts.length >= 3
                      ? 'bg-[#FDF2F8] border-[#C02080] text-[#C02080]'
                      : 'bg-[#F8FAFC] border-[#E2E8F0] text-[#5A5F76]'
                  }`}
                >
                  {t('৩টি+ নোট = ২৫% ছাড়', '3+ Notes = 25% OFF')}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
              {PRODUCTS.map((item) => {
                const isSelected = customBundleIds.includes(item.id);
                return (
                  <button
                    key={`custom-${item.id}`}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleToggleCustomBundleItem(item.id)}
                    className={`rounded-2xl border p-3.5 text-left flex items-center gap-3 transition-all cursor-pointer ${
                      isSelected
                        ? 'bg-[#F5F8FF] border-[#2540C8] ring-2 ring-[#2540C8]/15'
                        : 'bg-[#F8FAFC] border-[#E2E8F0] hover:border-[#C02080]/45 hover:bg-[#FDF2F8]/40'
                    }`}
                  >
                    <span
                      className={`w-5 h-5 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                        isSelected
                          ? 'bg-[#2540C8] border-[#2540C8] text-white'
                          : 'bg-white border-[#CBD5E1]'
                      }`}
                    >
                      {isSelected && <Check className="w-3.5 h-3.5 stroke-[3]" />}
                    </span>

                    <img
                      src={item.image}
                      alt={item.title}
                      referrerPolicy="no-referrer"
                      className="w-11 h-14 object-cover rounded-lg border border-[#E2E8F0] shrink-0"
                    />

                    <div className="min-w-0 flex-1 space-y-0.5">
                      <p className="text-xs sm:text-sm font-bold text-[#1E2557] truncate">
                        {item.title}
                      </p>
                      <p className="text-[11px] text-[#5A5F76] truncate">
                        {item.classLabel} · {item.pages}p
                      </p>
                      <p className="text-xs font-extrabold text-[#2540C8] tabular-nums">
                        ৳{item.price}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl bg-[#F4F5FA] border border-[#E5E8F5] p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <p className="text-xs font-bold text-[#1E2557] tabular-nums">
                  {selectedCustomProducts.length < 2
                    ? t(
                        `বান্ডিল তৈরি করতে আরও অন্তত ${2 - selectedCustomProducts.length}টি নোট নির্বাচন করুন`,
                        `Select at least ${2 - selectedCustomProducts.length} more note(s) to unlock bundle discount`,
                      )
                    : t(
                        `${selectedCustomProducts.length}টি নোট নির্বাচিত · ${customBundlePricing.discountPercent}% বান্ডিল ছাড় প্রযোজ্য`,
                        `${selectedCustomProducts.length} notes selected · ${customBundlePricing.discountPercent}% bundle discount applied`,
                      )}
                </p>
                <div className="flex flex-wrap items-baseline gap-3 tabular-nums">
                  <span className="font-display text-2xl font-extrabold text-[#2540C8]">
                    ৳{customBundlePricing.bundlePrice}
                  </span>
                  {customBundlePricing.savingsAmount > 0 && (
                    <>
                      <span className="text-sm text-[#5A5F76] line-through">
                        ৳{customBundlePricing.individualSum}
                      </span>
                      <span className="text-xs font-bold text-[#C02080]">
                        {t(
                          `অতিরিক্ত সাশ্রয় ৳${customBundlePricing.savingsAmount}`,
                          `Extra savings ৳${customBundlePricing.savingsAmount}`,
                        )}
                      </span>
                    </>
                  )}
                </div>
              </div>

              <button
                type="button"
                disabled={selectedCustomProducts.length < 2}
                onClick={() => onOpenCustomBundle(selectedCustomProducts)}
                className="px-6 py-3 rounded-xl bg-[#C02080] hover:bg-[#9E1667] disabled:bg-slate-300 disabled:cursor-not-allowed text-white text-xs sm:text-sm font-bold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <Zap className="w-4 h-4" />
                <span>
                  {t(
                    'কাস্টম বান্ডিল প্রিভিউ ও কিনুন',
                    'Preview & Buy Custom Bundle',
                  )}
                </span>
              </button>
            </div>
          </div>
        </section>

        {/* 5. Premium Membership Banner */}
        <section className="rounded-3xl bg-gradient-to-r from-[#10153A] via-[#1E2557] to-[#2540C8] text-white p-6 sm:p-10 overflow-hidden shadow-md">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-8 space-y-5">
              <div className="space-y-2">
                <p className="inline-flex items-center gap-2 text-xs font-bold text-[#F472B6] tracking-wide">
                  <Sparkles className="w-4 h-4 shrink-0" />
                  <span>{t('এক্সপোজ মেম্বারশিপ', 'Expose Membership')}</span>
                </p>

                <h2 className="font-display text-2xl sm:text-3xl font-extrabold leading-tight [text-wrap:balance]">
                  {t('এক্সপোজ প্রিমিয়ামে যুক্ত হোন', 'Go Premium with Expose')}
                </h2>

                <p className="text-sm sm:text-base text-slate-200 max-w-2xl leading-relaxed">
                  {t(
                    'একই মেম্বারশিপে আনলক করুন সম্পূর্ণ ডিজিটাল ই-বুক লাইব্রেরি, মডেল টেস্ট সমাধান এবং নিয়মিত আপডেটকৃত নোটস।',
                    'Unlock full access to our digital ebook library, detailed model test solutions, and newly published study editions.',
                  )}
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  t('আনলিমিটেড ডাউনলোড', 'Unlimited Downloads'),
                  t('এক্সক্লুসিভ কনটেন্ট ও নোট', 'Exclusive Study Notes'),
                  t('বিশেষ সদস্য ডিসকাউন্ট', 'Member Discounts'),
                ].map((benefit) => (
                  <li
                    key={benefit}
                    className="rounded-xl bg-white/10 border border-white/15 px-3.5 py-2.5 flex items-center gap-2.5 text-xs sm:text-sm font-medium text-white"
                  >
                    <span className="w-5 h-5 rounded-full bg-[#C02080] text-white flex items-center justify-center shrink-0">
                      <Check className="w-3 h-3" />
                    </span>
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-1 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => setPremiumRequested(true)}
                  className="inline-flex items-center gap-2 px-6 py-3.5 rounded-xl bg-[#C02080] hover:bg-[#9E1667] text-white text-sm font-semibold transition-colors shadow-sm cursor-pointer whitespace-nowrap"
                >
                  <span>
                    {premiumRequested
                      ? t('প্রিমিয়াম আবেদন গৃহীত হয়েছে ✓', 'Early Access Requested ✓')
                      : t('প্রিমিয়াম অ্যাক্সেস নিন', 'Get Premium Access')}
                  </span>
                  {!premiumRequested && <ArrowRight className="w-4 h-4" />}
                </button>

                {hasConfiguredMembershipPrice ? (
                  <div className="text-sm text-white tabular-nums">
                    <span className="font-extrabold text-lg">
                      {MEMBERSHIP_CONFIG.currencySymbol}
                      {MEMBERSHIP_CONFIG.monthlyPrice}
                    </span>
                    <span className="text-slate-300 text-xs">
                      {' '}
                      / {t('মাস', 'month')}
                    </span>
                  </div>
                ) : (
                  <span className="text-xs text-slate-200 font-medium">
                    {premiumRequested
                      ? t(
                          'এক্সপোজ প্রিমিয়াম চালুর সাথে সাথেই আপনাকে জানানো হবে।',
                          'We will notify you when Expose Premium launches.',
                        )
                      : t(
                          'আর্লি অ্যাক্সেস তালিকা খোলা আছে — লঞ্চের সময় মূল্য জানানো হবে',
                          'Early-access registration open · Official pricing announced at launch',
                        )}
                  </span>
                )}
              </div>
            </div>

            {/* Right Illustration: Graduation Cap & Books */}
            <div className="lg:col-span-4 flex justify-center lg:justify-end">
              <div className="relative w-52 h-44 sm:w-60 sm:h-48 rounded-2xl bg-white/10 border border-white/15 flex items-center justify-center p-6">
                <svg
                  viewBox="0 0 220 170"
                  className="w-full h-full"
                  aria-hidden="true"
                >
                  <rect x="34" y="114" width="152" height="22" rx="6" fill="#FFFFFF" opacity="0.95" />
                  <rect x="44" y="119" width="24" height="12" rx="3" fill="#2540C8" />
                  <rect x="48" y="88" width="136" height="22" rx="6" fill="#FFF7E3" />
                  <rect x="58" y="93" width="22" height="12" rx="3" fill="#C02080" />
                  <polygon points="110,22 182,52 110,80 38,52" fill="#F472B6" />
                  <path d="M68,64 L68,86 C68,94 152,94 152,86 L152,64 L110,80 Z" fill="#C02080" />
                  <line x1="176" y1="54" x2="176" y2="86" stroke="#FFF7E3" strokeWidth="3.5" strokeLinecap="round" />
                  <circle cx="176" cy="90" r="5" fill="#FFF7E3" />
                  <circle cx="32" cy="40" r="3.5" fill="#FFF7E3" />
                  <circle cx="188" cy="34" r="2.5" fill="#F472B6" />
                </svg>
              </div>
            </div>
          </div>
        </section>

        {/* 6. Best Selling Ebooks */}
        <section className="space-y-5">
          <div className="flex items-center justify-between gap-4">
            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E2557]">
              {t('বেস্ট সেলিং ই-বুকসমূহ', 'Best Selling Ebooks')}
            </h2>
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
            {bestSellingProducts.map((product) => (
              <CompactBestSellerCard
                key={`bestseller-${product.id}`}
                product={product}
                onOpenProduct={onOpenProduct}
              />
            ))}
          </div>
        </section>

        {/* 7. Newsletter Section */}
        <section className="rounded-3xl bg-gradient-to-r from-[#EBF4FD] via-[#F5F9FE] to-[#EAEFF7] border border-[#DCEBFA] p-6 sm:p-10">
          <div className="max-w-3xl mx-auto text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-white border border-[#DCEBFA] text-[#2540C8] flex items-center justify-center mx-auto shadow-xs">
              <Mail className="w-6 h-6" />
            </div>

            <h2 className="font-display text-xl sm:text-2xl font-extrabold text-[#1E2557]">
              {t('আমাদের নিউজলেটারে সাবস্ক্রাইব করুন', 'Subscribe to Our Newsletter')}
            </h2>

            <p className="text-xs sm:text-sm text-[#4B526E] max-w-xl mx-auto">
              {t(
                'সর্বশেষ ই-বুক, চাকরির বিজ্ঞপ্তি এবং পড়াশোনার টিপস সরাসরি আপনার ইনবক্সে পেতে সাবস্ক্রাইব করুন।',
                'Get the latest ebooks, job circulars and study tips delivered to your inbox.',
              )}
            </p>

            {subscribed ? (
              <div className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm font-semibold">
                <Check className="w-4 h-4 text-emerald-600" />
                <span>
                  {t(
                    'সাবস্ক্রাইব করার জন্য ধন্যবাদ! নতুন ই-বুক ও আপডেট দ্রুতই পাবেন।',
                    'Subscribed! You will receive new ebook releases and study tips.',
                  )}
                </span>
              </div>
            ) : (
              <form
                onSubmit={handleNewsletter}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 max-w-lg mx-auto pt-1"
              >
                <label htmlFor="ebook-newsletter-email" className="sr-only">
                  {t('আপনার ইমেইল লিখুন', 'Enter your email address')}
                </label>
                <input
                  id="ebook-newsletter-email"
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder={t('আপনার ইমেইল লিখুন', 'Enter your email address')}
                  className="flex-1 px-4 py-3 rounded-xl bg-white border border-[#CBD5E1] text-sm text-[#1F243D] placeholder:text-[#5A5F76] focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
                />
                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#2540C8] hover:bg-[#C02080] text-white text-sm font-semibold transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  {t('সাবস্ক্রাইব', 'Subscribe')}
                </button>
              </form>
            )}
          </div>
        </section>
      </main>
    </div>
  );
};
