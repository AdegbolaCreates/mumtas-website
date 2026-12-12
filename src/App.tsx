import { useEffect, useState } from 'react';
import { BeautyView } from './components/BeautyView';
import { CartDrawer } from './components/CartDrawer';
import { ContactBookingView, InquiryTab } from './components/ContactBookingView';
import { CulinaryView } from './components/CulinaryView';
import { FloatingWhatsApp } from './components/FloatingWhatsApp';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HomeView } from './components/HomeView';
import { CartItem, LipStudioView } from './components/LipStudioView';
import { PageView } from './data/catalog';

const CART_STORAGE_KEY = 'mumtas_lip_studio_bag_v1';

function loadInitialCart(): CartItem[] {
  try {
    const raw = window.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (item): item is CartItem =>
        typeof item === 'object' &&
        item !== null &&
        typeof item.key === 'string' &&
        typeof item.name === 'string' &&
        typeof item.price === 'number' &&
        typeof item.quantity === 'number' &&
        item.quantity > 0
    );
  } catch {
    return [];
  }
}

export default function App() {
  const [activeView, setActiveView] = useState<PageView>('home');
  const [cartItems, setCartItems] = useState<CartItem[]>(loadInitialCart);
  const [cartOpen, setCartOpen] = useState(false);
  const [inquiryTab, setInquiryTab] = useState<InquiryTab>('catering');
  const [inquiryPrefill, setInquiryPrefill] = useState('');
  const [bagNotice, setBagNotice] = useState<string | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors in private browsing modes
    }
  }, [cartItems]);

  const navigateTo = (view: PageView) => {
    setActiveView(view);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleRequestCulinaryQuote = (itemName: string) => {
    setInquiryTab('catering');
    setInquiryPrefill(itemName);
    navigateTo('contact');
  };

  const handleBookBeautyService = (serviceName: string) => {
    setInquiryTab('makeup');
    setInquiryPrefill(serviceName);
    navigateTo('contact');
  };

  const handleAddToCart = (incoming: Omit<CartItem, 'key'>) => {
    const key = `${incoming.productId}::${incoming.shadeName}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + incoming.quantity }
            : item
        );
      }
      return [...prev, { ...incoming, key }];
    });

    setBagNotice(`${incoming.name} (${incoming.shadeName}) added to your bag.`);
    window.setTimeout(() => {
      setBagNotice((current) =>
        current && current.includes(incoming.name) ? null : current
      );
    }, 3200);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const totalBagCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <div className="min-h-screen flex flex-col bg-[#FAF6F1] text-[#2C1B16]">
      <Header
        activeView={activeView}
        onNavigate={navigateTo}
        cartCount={totalBagCount}
        onOpenCart={() => setCartOpen(true)}
      />

      <main className="flex-1">
        {activeView === 'home' && <HomeView onNavigate={navigateTo} />}
        {activeView === 'culinary' && (
          <CulinaryView onRequestQuote={handleRequestCulinaryQuote} />
        )}
        {activeView === 'beauty' && (
          <BeautyView onBookService={handleBookBeautyService} />
        )}
        {activeView === 'lip-studio' && (
          <LipStudioView onAddToCart={handleAddToCart} />
        )}
        {activeView === 'contact' && (
          <ContactBookingView
            initialTab={inquiryTab}
            prefilledSubject={inquiryPrefill}
          />
        )}
      </main>

      <Footer onNavigate={navigateTo} />

      <CartDrawer
        isOpen={cartOpen}
        onClose={() => setCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        onShopLipStudio={() => navigateTo('lip-studio')}
      />

      <FloatingWhatsApp activeView={activeView} />

      {/* Subtle Bag Confirmation Toast */}
      {bagNotice && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 right-5 z-40 max-w-xs bg-[#2C1B16] text-[#FAF6F1] border border-[#B5925B]/40 px-4 py-3 rounded-sm shadow-lg text-xs flex items-center justify-between gap-3"
        >
          <span>{bagNotice}</span>
          <button
            type="button"
            onClick={() => {
              setBagNotice(null);
              setCartOpen(true);
            }}
            className="text-[#E8CFCB] hover:text-[#FAF6F1] underline underline-offset-2 shrink-0 font-medium"
          >
            View Bag
          </button>
        </div>
      )}
    </div>
  );
}
