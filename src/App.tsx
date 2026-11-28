import { useEffect, useRef, useState } from 'react';
import { CheckCircle2, ShoppingCart } from 'lucide-react';
import {
  CategoryKey,
  CircularItem,
  INITIAL_CIRCULARS,
  PageId,
  ProductItem,
} from './data/exposeData';
import { Header } from './components/Header';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { EbooksView } from './components/EbooksView';
import { AcademicView } from './components/AcademicView';
import { AdmissionView } from './components/AdmissionView';
import { JobCircularsView } from './components/JobCircularsView';
import { ModelTestView } from './components/ModelTestView';
import { FreeResourcesView } from './components/FreeResourcesView';
import { ContactView } from './components/ContactView';
import { ElementorExportView } from './components/ElementorExportView';
import { CartDrawer, CartEntry } from './components/CartDrawer';
import { AuthModal, CircularModal, LegalModal, ProductModal } from './components/Modals';
import { LanguageProvider, useLanguage } from './i18n/LanguageContext';

const CIRCULARS_STORAGE_KEY = 'expose_custom_circulars_v1';

function AppContent() {
  const { t } = useLanguage();
  const [currentPage, setCurrentPage] = useState<PageId>('home');
  const [selectedCategory, setSelectedCategory] = useState<CategoryKey>('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [cartOpen, setCartOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [userEmail, setUserEmail] = useState<string | null>(null);
  const [legalTopic, setLegalTopic] = useState<string | null>(null);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [previewProduct, setPreviewProduct] = useState<ProductItem | null>(null);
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

  const handleAddToCart = (product: ProductItem) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + 1 }
            : item,
        );
      }
      return [...prev, { product, quantity: 1 }];
    });
    showToast(
      t(
        `"${product.title}" কার্টে যোগ করা হয়েছে`,
        `Added "${product.title}" to cart`,
      ),
    );
  };

  const handleUpdateQty = (productId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveFromCart = (productId: string) => {
    setCart((prev) => prev.filter((item) => item.product.id !== productId));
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

  const cartCount = cart.reduce((acc, item) => acc + item.quantity, 0);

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
            onAddToCart={handleAddToCart}
            onSearchSubmit={handleSearchSubmit}
            onOpenCircular={setActiveCircular}
            onOpenProduct={setPreviewProduct}
            searchInputRef={searchInputRef}
          />
        )}

        {currentPage === 'ebooks' && (
          <EbooksView
            key={searchQuery}
            selectedCategory={selectedCategory}
            onSelectCategory={setSelectedCategory}
            initialSearch={searchQuery}
            onAddToCart={handleAddToCart}
            onOpenProduct={setPreviewProduct}
          />
        )}

        {currentPage === 'academic' && (
          <AcademicView
            key={searchQuery}
            initialSelection={searchQuery}
            onAddToCart={handleAddToCart}
            onOpenProduct={setPreviewProduct}
            onNavigate={setCurrentPage}
          />
        )}

        {currentPage === 'admission' && (
          <AdmissionView
            key={searchQuery}
            circulars={circulars}
            initialFocus={searchQuery}
            onAddToCart={handleAddToCart}
            onOpenProduct={setPreviewProduct}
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
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cart}
        onUpdateQty={handleUpdateQty}
        onRemove={handleRemoveFromCart}
        onClearCart={() => setCart([])}
      />

      <ProductModal
        product={previewProduct}
        onClose={() => setPreviewProduct(null)}
        onAddToCart={handleAddToCart}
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

      {cartCount > 0 && !cartOpen && (
        <button
          type="button"
          onClick={() => setCartOpen(true)}
          className="fixed bottom-5 left-5 z-40 inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#2540C8] hover:bg-[#1D3E9E] text-white text-xs font-semibold shadow-lg transition-colors cursor-pointer"
        >
          <ShoppingCart className="w-4 h-4" />
          <span className="tabular-nums">
            {t(`কার্ট দেখুন (${cartCount})`, `View Cart (${cartCount})`)}
          </span>
        </button>
      )}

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
