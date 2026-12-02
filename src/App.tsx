import { useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  CategoryKey,
  CheckoutBundle,
  CircularItem,
  computeCustomBundlePricing,
  getBundleProducts,
  INITIAL_CIRCULARS,
  NOTE_BUNDLES,
  NoteBundleItem,
  PageId,
  PRODUCTS,
  ProductItem,
} from './data/exposeData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { EbooksView } from './components/EbooksView';
import { EbookDetailsView } from './components/EbookDetailsView';
import {
  BundleDetailData,
  BundleDetailsView,
} from './components/BundleDetailsView';
import { AcademicView } from './components/AcademicView';
import { AdmissionView } from './components/AdmissionView';
import { JobCircularsView } from './components/JobCircularsView';
import { ModelTestView } from './components/ModelTestView';
import { FreeResourcesView } from './components/FreeResourcesView';
import { ContactView } from './components/ContactView';
import { ElementorExportView } from './components/ElementorExportView';
import { CartDrawer } from './components/CartDrawer';
import { AuthModal, CircularModal, LegalModal } from './components/Modals';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';

const CIRCULARS_STORAGE_KEY = 'expose_custom_circulars_v1';

function AppContent() {
  const { lang, t } = useLanguage();
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [checkoutProduct, setCheckoutProduct] = useState<ProductItem | null>(null);
  const [checkoutBundle, setCheckoutBundle] = useState<CheckoutBundle | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [legalTopic, setLegalTopic] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedBundleId, setSelectedBundleId] = useState<string | null>(null);
  const [customBundleProducts, setCustomBundleProducts] = useState<ProductItem[] | null>(
    null,
  );
  const [returnPage, setReturnPage] = useState<PageId>('ebooks');
  const [activeCircular, setActiveCircular] = useState<CircularItem | null>(null);
  const searchInputRef = useRef<HTMLInputElement | null>(null);

  const [circulars, setCirculars] = useState<CircularItem[]>(() => {
    try {
      const saved = localStorage.getItem(CIRCULARS_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as CircularItem[];
        return [...parsed, ...INITIAL_CIRCULARS];
      }
    } catch {
      // ignore storage errors
    }
    return INITIAL_CIRCULARS;
  });

  useEffect(() => {
    try {
      const customOnly = circulars.filter((c) => c.isUserPosted);
      localStorage.setItem(CIRCULARS_STORAGE_KEY, JSON.stringify(customOnly));
    } catch {
      // ignore storage errors
    }
  }, [circulars]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2600);
  };

  const handleOpenProduct = (product: ProductItem) => {
    if (currentPage !== 'ebook-details' && currentPage !== 'bundle-details') {
      setReturnPage(currentPage);
    }
    setSelectedProductId(product.id);
    setCurrentPage('ebook-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenBundle = (bundle: NoteBundleItem) => {
    if (currentPage !== 'ebook-details' && currentPage !== 'bundle-details') {
      setReturnPage(currentPage);
    }
    setCustomBundleProducts(null);
    setSelectedBundleId(bundle.id);
    setCurrentPage('bundle-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenCustomBundle = (selectedProducts: ProductItem[]) => {
    if (selectedProducts.length < 2) return;
    if (currentPage !== 'ebook-details' && currentPage !== 'bundle-details') {
      setReturnPage(currentPage);
    }
    setSelectedBundleId(null);
    setCustomBundleProducts(selectedProducts);
    setCurrentPage('bundle-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBuyNow = (product: ProductItem) => {
    setCheckoutBundle(null);
    setCheckoutProduct(product);
  };

  const handleBuyBundle = (bundle: CheckoutBundle) => {
    setCheckoutProduct(null);
    setCheckoutBundle(bundle);
  };

  const handleSelectCategory = (cat: CategoryKey) => {
    setSelectedCategory(cat);
    setSearchQuery('');
    setCurrentPage('ebooks');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (query: string) => {
    setSearchQuery(query);
    const lower = query.toLowerCase();
    if (
      lower.includes('job') ||
      lower.includes('bank') ||
      lower.includes('circular') ||
      lower.includes('admission')
    ) {
      setCurrentPage('jobs');
    } else {
      setSelectedCategory('all');
      setCurrentPage('ebooks');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddCircular = (created: CircularItem) => {
    setCirculars((prev) => [created, ...prev]);
  };

  const handleNavigateAction = ({
    page,
    category,
    search,
  }: {
    page: PageId;
    category?: CategoryKey;
    search?: string;
  }) => {
    setCurrentPage(page);
    if (category) {
      setSelectedCategory(category);
    } else if (page === 'ebooks' && !search) {
      setSelectedCategory('all');
    }
    setSearchQuery(search || '');
  };

  const activeProduct =
    PRODUCTS.find((item) => item.id === selectedProductId) ?? PRODUCTS[0];

  const activeBundleDetail: BundleDetailData = (() => {
    if (customBundleProducts && customBundleProducts.length >= 2) {
      const pricing = computeCustomBundlePricing(customBundleProducts);
      return {
        id: `custom-bundle-${customBundleProducts.map((p) => p.id).join('-')}`,
        title: t(
          `কাস্টম নোটস বান্ডিল (${customBundleProducts.length}টি নোট)`,
          `Custom Notes Bundle (${customBundleProducts.length} Items)`,
        ),
        subtitle: customBundleProducts.map((p) => p.title).join(' + '),
        levelLabel: t(
          `${pricing.discountPercent}% কাস্টম বান্ডিল ছাড়`,
          `${pricing.discountPercent}% Custom Bundle Discount`,
        ),
        author: t('শিক্ষার্থীর নিজস্ব কম্বো', 'Student Custom Selection'),
        description: t(
          `আপনার বাছাইকৃত ${customBundleProducts.length}টি নোট ও ই-বুক একসাথে বান্ডিলে নেওয়ায় মূল মূল্যের ওপর ${pricing.discountPercent}% বিশেষ বান্ডিল ছাড় প্রযোজ্য হয়েছে।`,
          `Your personalized bundle of ${customBundleProducts.length} curated notes & ebooks with an automatic ${pricing.discountPercent}% combo savings.`,
        ),
        products: customBundleProducts,
        bundlePrice: pricing.bundlePrice,
        originalTotalPrice: pricing.originalSum,
        bonusItems: [
          t(
            'ফ্রি: কাস্টম বান্ডিলের সব নোটের একত্রিত স্টাডি চেকলিস্ট',
            'Free: Combined Study Checklist for Your Selected Notes',
          ),
        ],
        rating: 4.9,
        reviewCount: 95,
        isCustom: true,
      };
    }

    const curated =
      NOTE_BUNDLES.find((b) => b.id === selectedBundleId) ?? NOTE_BUNDLES[0];
    const items = getBundleProducts(curated);
    return {
      id: curated.id,
      title: lang === 'BN' ? curated.titleBn : curated.titleEn,
      subtitle: lang === 'BN' ? curated.subtitleBn : curated.subtitleEn,
      levelLabel: lang === 'BN' ? curated.levelLabelBn : curated.levelLabelEn,
      author: curated.author,
      description: lang === 'BN' ? curated.descriptionBn : curated.descriptionEn,
      products: items,
      bundlePrice: curated.bundlePrice,
      originalTotalPrice: curated.originalTotalPrice,
      bonusItems: lang === 'BN' ? curated.bonusNotesBn : curated.bonusNotesEn,
      rating: curated.rating,
      reviewCount: curated.reviewCount,
      isCustom: false,
    };
  })();

  const backPageLabel =
    returnPage === 'home'
      ? t('হোমপেজে ফিরুন', 'Back to Home')
      : returnPage === 'academic'
        ? t('একাডেমিক পেজে ফিরুন', 'Back to Academic')
        : returnPage === 'admission'
          ? t('এডমিশন পেজে ফিরুন', 'Back to Admission')
          : t('ই-বুক তালিকায় ফিরুন', 'Back to Ebooks');

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#1F243D]">
      <Header
        currentPage={currentPage}
        onNavigateAction={handleNavigateAction}
        onOpenAuth={() => setAuthOpen(true)}
        userEmail={userEmail}
      />

      <div className="flex-1">
        {currentPage === 'home' && (
          <HomeView
            circulars={circulars}
            onNavigate={setCurrentPage}
            onSelectCategory={handleSelectCategory}
            onSearchSubmit={handleSearchSubmit}
            onOpenCircular={setActiveCircular}
            onOpenProduct={handleOpenProduct}
            onOpenBundle={handleOpenBundle}
            searchInputRef={searchInputRef}
          />
        )}

        {currentPage === 'ebooks' && (
          <EbooksView
            key={searchQuery}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            initialSearch={searchQuery}
            onOpenProduct={handleOpenProduct}
            onOpenBundle={handleOpenBundle}
            onOpenCustomBundle={handleOpenCustomBundle}
          />
        )}

        {currentPage === 'ebook-details' && activeProduct && (
          <EbookDetailsView
            product={activeProduct}
            backPageLabel={backPageLabel}
            onBack={() => {
              setCurrentPage(returnPage);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigate={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBuyNow={handleBuyNow}
            onOpenProduct={handleOpenProduct}
            onOpenBundle={handleOpenBundle}
          />
        )}

        {currentPage === 'bundle-details' && (
          <BundleDetailsView
            bundle={activeBundleDetail}
            backPageLabel={backPageLabel}
            onBack={() => {
              setCurrentPage(returnPage);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onNavigate={(page) => {
              setCurrentPage(page);
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBuyBundle={handleBuyBundle}
            onOpenBundle={handleOpenBundle}
            onOpenProduct={handleOpenProduct}
          />
        )}

        {currentPage === 'academic' && (
          <AcademicView
            key={searchQuery}
            initialSelection={searchQuery}
            onOpenProduct={handleOpenProduct}
            onOpenBundle={handleOpenBundle}
            onNavigate={setCurrentPage}
          />
        )}

        {currentPage === 'admission' && (
          <AdmissionView
            key={searchQuery}
            circulars={circulars}
            initialFocus={searchQuery}
            onOpenProduct={handleOpenProduct}
            onOpenBundle={handleOpenBundle}
            onOpenCircular={setActiveCircular}
            onNavigate={setCurrentPage}
          />
        )}

        {currentPage === 'jobs' && (
          <JobCircularsView
            key={searchQuery}
            circulars={circulars}
            onAddCircular={handleAddCircular}
            onOpenCircular={setActiveCircular}
            initialSearch={searchQuery}
            onNavigate={setCurrentPage}
          />
        )}

        {currentPage === 'model-test' && (
          <ModelTestView key={searchQuery} initialFilter={searchQuery} />
        )}

        {currentPage === 'free-resources' && (
          <FreeResourcesView
            key={searchQuery}
            initialCategory={searchQuery}
            onNavigate={setCurrentPage}
          />
        )}

        {currentPage === 'contact' && <ContactView />}

        {currentPage === 'elementor-export' && <ElementorExportView />}
      </div>

      <Footer
        onNavigate={setCurrentPage}
        onSelectCategory={handleSelectCategory}
        onOpenLegal={setLegalTopic}
      />

      <CartDrawer
        open={Boolean(checkoutProduct || checkoutBundle)}
        product={checkoutProduct}
        bundle={checkoutBundle}
        onClose={() => {
          setCheckoutProduct(null);
          setCheckoutBundle(null);
        }}
      />

      <CircularModal
        circular={activeCircular}
        onClose={() => setActiveCircular(null)}
      />

      <AuthModal
        open={authOpen}
        onClose={() => setAuthOpen(false)}
        userEmail={userEmail}
        onLogin={(email) => {
          setUserEmail(email);
          showToast(t(`${email} হিসেবে সাইন ইন হয়েছে`, `Signed in as ${email}`));
        }}
        onLogout={() => {
          setUserEmail(null);
          showToast(t('সাইন আউট সম্পন্ন হয়েছে', 'Signed out'));
        }}
      />

      <LegalModal topic={legalTopic} onClose={() => setLegalTopic(null)} />

      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 bg-[#10153A] text-white px-4 py-3 rounded-xl shadow-lg text-xs font-semibold flex items-center gap-2">
          <CheckCircle2 className="w-4 h-4 text-[#F472B6] shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}

export default function App() {
  return (
    <LanguageProvider>
      <AppContent />
    </LanguageProvider>
  );
}
