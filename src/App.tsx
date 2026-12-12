import { useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  CategoryKey,
  CircularItem,
  INITIAL_CIRCULARS,
  PageId,
  PRODUCTS,
  ProductItem,
} from './data/exposeData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { EbooksView, type EbookClassFilterId } from './components/EbooksView';
import { EbookDetailsView } from './components/EbookDetailsView';
import { AcademicView } from './components/AcademicView';
import { AdmissionView } from './components/AdmissionView';
import { JobCircularsView } from './components/JobCircularsView';
import { ModelTestView } from './components/ModelTestView';
import { FreeResourcesView } from './components/FreeResourcesView';
import { ContactView } from './components/ContactView';
import { ElementorExportView } from './components/ElementorExportView';
import { CheckoutView } from './components/CheckoutView';
import { AuthModal, CircularModal, LegalModal } from './components/Modals';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';

const CIRCULARS_STORAGE_KEY = 'expose_custom_circulars_v1';

function AppContent() {
  const { lang, t } = useLanguage();
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>('all');
  const [preferredClassTab, setPreferredClassTab] = useState<EbookClassFilterId | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [checkoutProduct, setCheckoutProduct] = useState<ProductItem | null>(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [legalTopic, setLegalTopic] = useState<string | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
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
    if (currentPage !== 'ebook-details') {
      setReturnPage(currentPage);
    }
    setSelectedProductId(product.id);
    setCurrentPage('ebook-details');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleBuyNow = (product: ProductItem) => {
    setSelectedProductId(product.id);
    setCheckoutProduct(product);
    setCurrentPage('checkout');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectCategory = (
    cat: CategoryKey,
    classTab: EbookClassFilterId | null = null,
  ) => {
    setPreferredClassTab(classTab);
    setSelectedCategory(cat);
    setSearchQuery('');
    setCurrentPage('ebooks');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSearchSubmit = (query: string) => {
    setPreferredClassTab(null);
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
    setPreferredClassTab(null);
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
            searchInputRef={searchInputRef}
          />
        )}

        {currentPage === 'ebooks' && (
          <EbooksView
            key={searchQuery}
            selectedCategory={selectedCategory}
            initialClassTab={preferredClassTab}
            onSelectCategory={(cat) => {
              setPreferredClassTab(null);
              setSelectedCategory(cat);
            }}
            initialSearch={searchQuery}
            onOpenProduct={handleOpenProduct}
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
            onBrowseCategory={handleSelectCategory}
            onBuyNow={handleBuyNow}
            onOpenProduct={handleOpenProduct}
          />
        )}

        {currentPage === 'checkout' && (
          <CheckoutView
            product={checkoutProduct ?? activeProduct}
            onBack={() => {
              setCurrentPage('ebook-details');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onViewDetails={(product) => {
              setSelectedProductId(product.id);
              setCurrentPage('ebook-details');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onBrowseEbooks={() => {
              setCurrentPage('ebooks');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenLegal={setLegalTopic}
          />
        )}

        {currentPage === 'academic' && (
          <AcademicView
            key={searchQuery}
            initialSelection={searchQuery}
            onOpenProduct={handleOpenProduct}
            onNavigate={setCurrentPage}
          />
        )}

        {currentPage === 'admission' && (
          <AdmissionView
            key={searchQuery}
            circulars={circulars}
            initialFocus={searchQuery}
            onOpenProduct={handleOpenProduct}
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
