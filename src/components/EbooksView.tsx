import React, { useMemo, useState } from 'react';
import { Search, ShoppingCart, Eye, FileText, BookOpen } from 'lucide-react';
import { CATEGORIES, PRODUCTS, CategoryKey, ProductItem } from '../data/exposeData';
import { useLanguage } from '../i18n/LanguageContext';

interface EbooksViewProps {
  selectedCategory: CategoryKey;
  onSelectCategory: (cat: CategoryKey) => void;
  initialSearch?: string;
  onAddToCart: (product: ProductItem) => void;
  onOpenProduct: (product: ProductItem) => void;
}

const CAT_BN: Record<string, string> = {
  school: 'স্কুল (৬ষ্ঠ–১০ম)',
  college: 'কলেজ (এইচএসসি)',
  university: 'বিশ্ববিদ্যালয় ভর্তি',
  medical: 'মেডিকেল ভর্তি',
  engineering: 'ইঞ্জিনিয়ারিং ভর্তি',
  'job-prep': 'চাকরি প্রস্তুতি',
};

export const EbooksView: React.FC<EbooksViewProps> = ({
  selectedCategory,
  onSelectCategory,
  initialSearch = '',
  onAddToCart,
  onOpenProduct,
}) => {
  const { lang, t } = useLanguage();
  const [query, setQuery] = useState(initialSearch);
  const [formatFilter, setFormatFilter] = useState<'all' | ProductItem['type']>('all');

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((item) => {
      const matchesCat = selectedCategory === 'all' || item.category === selectedCategory;
      const matchesFormat = formatFilter === 'all' || item.type === formatFilter;
      const q = query.trim().toLowerCase();
      const matchesSearch =
        !q ||
        item.title.toLowerCase().includes(q) ||
        item.classLabel.toLowerCase().includes(q) ||
        item.description.toLowerCase().includes(q);
      return matchesCat && matchesFormat && matchesSearch;
    });
  }, [selectedCategory, formatFilter, query]);

  return (
    <main className="max-w-[1240px] mx-auto px-4 sm:px-6 py-10 space-y-8">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <p className="text-xs font-semibold text-[#2540C8] uppercase tracking-wider">
            {t('ডিজিটাল লাইব্রেরি ও স্টোর', 'Digital Library & Store')}
          </p>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-[#0F275C] mt-1">
            {t('শ্রেণিভিত্তিক হ্যান্ডনোটস ও পিডিএফ ই-বুক', 'Class-Wise Handnotes & PDF Ebooks')}
          </h1>
          <p className="text-sm text-slate-600 mt-1 max-w-2xl">
            {t(
              'এসএসসি, এইচএসসি, বিশ্ববিদ্যালয় ভর্তি ও বিসিএস প্রস্তুতির যাচাইকৃত হ্যান্ডনোটস ও পিডিএফ সংগ্রহ করুন এবং সাথে সাথে ডাউনলোড করুন।',
              'Browse verified study handnotes, SSC & HSC board guides, university admission PDFs, and BCS preparation handbooks with instant download after checkout.',
            )}
          </p>
        </div>

        <div className="relative w-full md:w-80">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t('শ্রেণি, বিষয় বা পিডিএফ খুঁজুন...', 'Search class, subject, or PDF...')}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white border border-slate-200 text-sm focus:outline-none focus:ring-2 focus:ring-[#2540C8]"
          />
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-1.5 p-1 bg-slate-100 rounded-xl">
          <button
            type="button"
            onClick={() => onSelectCategory('all')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedCategory === 'all'
                ? 'bg-white text-[#0F275C] shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t('সকল শ্রেণি', 'All Classes')}
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => onSelectCategory(cat.id)}
              className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                selectedCategory === cat.id
                  ? 'bg-white text-[#0F275C] shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {lang === 'BN' ? CAT_BN[cat.id] : `${cat.title} (${cat.subtitle})`}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {(['all', 'Handnote', 'Ebook', 'Handbook', 'PDF Bundle'] as const).map((fmt) => (
            <button
              key={fmt}
              type="button"
              onClick={() => setFormatFilter(fmt)}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                formatFilter === fmt
                  ? 'border-[#2540C8] bg-[#EEF5FF] text-[#2540C8]'
                  : 'border-slate-200 bg-white text-slate-600 hover:bg-slate-50'
              }`}
            >
              {fmt === 'all' ? t('সকল ফরম্যাট', 'All Formats') : fmt}
            </button>
          ))}
        </div>
      </div>

      {/* Product Grid */}
      {filteredProducts.length === 0 ? (
        <div className="bg-white rounded-2xl border border-slate-200 p-12 text-center space-y-3">
          <BookOpen className="w-10 h-10 text-slate-400 mx-auto" />
          <p className="font-display text-base font-bold text-[#0F275C]">
            {t('কোনো হ্যান্ডনোট বা পিডিএফ পাওয়া যায়নি', 'No handnotes or PDFs matched your filter')}
          </p>
          <button
            type="button"
            onClick={() => {
              setQuery('');
              onSelectCategory('all');
              setFormatFilter('all');
            }}
            className="px-4 py-2 rounded-lg bg-[#2540C8] text-white text-xs font-semibold cursor-pointer"
          >
            {t('ফিল্টার রিসেট করুন', 'Reset Filters')}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <article
              key={product.id}
              className="bg-white rounded-2xl border border-slate-200/80 overflow-hidden hover:-translate-y-0.5 hover:shadow-md transition-all flex flex-col"
            >
              <button
                type="button"
                onClick={() => onOpenProduct(product)}
                className="bg-[#F3F6FA] p-5 aspect-[4/4.2] flex items-center justify-center overflow-hidden cursor-pointer"
              >
                <img
                  src={product.image}
                  alt={product.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-auto object-contain rounded-md shadow-sm"
                />
              </button>

              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div>
                  <p className="text-xs text-slate-500">
                    {product.type} · {product.classLabel}
                  </p>
                  <h2 className="font-display text-base font-bold text-[#0F275C] mt-1">
                    {product.title}
                  </h2>
                  <p className="text-xs text-slate-500 mt-1 flex items-center gap-1.5 tabular-nums">
                    <FileText className="w-3.5 h-3.5" />
                    <span>
                      {product.pages} {t('পৃষ্ঠা', 'pages')} · {product.fileSize}
                    </span>
                  </p>
                </div>

                <div className="space-y-2.5 pt-2 border-t border-slate-100">
                  <div className="flex items-baseline justify-between tabular-nums">
                    <div className="flex items-baseline gap-2">
                      <span className="text-base font-bold text-[#2540C8]">৳{product.price}</span>
                      <span className="text-xs text-slate-400 line-through">
                        ৳{product.originalPrice}
                      </span>
                    </div>
                    <button
                      type="button"
                      onClick={() => onOpenProduct(product)}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 hover:text-[#2540C8] cursor-pointer"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      <span>{t('প্রিভিউ', 'Preview')}</span>
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => onAddToCart(product)}
                    className="w-full py-2.5 px-4 rounded-xl bg-[#2540C8] hover:bg-[#1D3E9E] text-white text-xs font-semibold inline-flex items-center justify-center gap-2 transition-colors cursor-pointer"
                  >
                    <ShoppingCart className="w-3.5 h-3.5" />
                    <span>{t('কার্টে যোগ করুন', 'Add to Cart')}</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </main>
  );
};
