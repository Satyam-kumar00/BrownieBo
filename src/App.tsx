import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ShoppingBag } from 'lucide-react';
import { BROWNIES, HERO_BROWNIES, type BrownieProduct } from './data/brownies';
import { Navbar } from './components/Navbar';
import { HeroShowcase } from './components/HeroShowcase';
import { ProductCatalog } from './components/ProductCatalog';
import { StoryAndCraft } from './components/StoryAndCraft';
import { TestimonialsSection } from './components/TestimonialsSection';
import { ContactFooter } from './components/ContactFooter';
import { CartDrawer, type CartItem } from './components/CartDrawer';
import { ProductModal } from './components/ProductModal';

const CART_STORAGE_KEY = 'browniebox_cart';

export default function App() {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const raw = window.localStorage.getItem(CART_STORAGE_KEY);
      return raw ? (JSON.parse(raw) as CartItem[]) : [];
    } catch {
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [inspectedProduct, setInspectedProduct] =
    useState<BrownieProduct | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  useEffect(() => {
    try {
      window.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cartItems));
    } catch {
      // Ignore storage quota errors
    }
  }, [cartItems]);

  const totalCartCount = cartItems.reduce(
    (sum, item) => sum + item.quantity,
    0,
  );

  const triggerToast = (label: string) => {
    setToastMessage(label);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2800);
  };

  const handleAddToCart = (
    product: BrownieProduct,
    boxLabel = 'Single Piece (1 Pc)',
    unitPriceInr = product.priceInr,
  ) => {
    const key = `${product.id}__${boxLabel}`;
    setCartItems((prev) => {
      const existing = prev.find((item) => item.key === key);
      if (existing) {
        return prev.map((item) =>
          item.key === key ? { ...item, quantity: item.quantity + 1 } : item,
        );
      }
      return [
        ...prev,
        {
          key,
          product,
          boxLabel,
          unitPriceInr,
          quantity: 1,
        },
      ];
    });
    triggerToast(`Added ${product.name}`);
  };

  const handleUpdateQuantity = (key: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.key === key
            ? { ...item, quantity: item.quantity + delta }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const handleRemoveItem = (key: string) => {
    setCartItems((prev) => prev.filter((item) => item.key !== key));
  };

  const handleExploreBrownies = () => {
    const el = document.getElementById('brownies');
    if (el) {
      el.scrollIntoView({ behavior: shouldReduceMotion ? 'auto' : 'smooth' });
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFF8F0] text-[#2D150E]">
      {/* Subtle Portfolio Demo Notice */}
      <div
        role="note"
        aria-label="Portfolio demo notice"
        className="w-full bg-[#2D150E] text-[#FFF8F0] px-4 py-1.5 text-center text-[11px] sm:text-xs font-semibold tracking-wide border-b border-[#FFF8F0]/10"
      >
        <span>DEMO PROJECT — Not a real shop</span>
        <span className="hidden sm:inline text-[#F5B4C9]">
          {' '}
          · Interactive portfolio prototype (no real orders or payments)
        </span>
      </div>

      <Navbar
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
      />

      <main className="flex-1">
        <HeroShowcase
          products={HERO_BROWNIES}
          onAddToCart={(product) => handleAddToCart(product)}
          onExploreClick={handleExploreBrownies}
        />

        <ProductCatalog
          products={BROWNIES}
          onAddToCart={(product) => handleAddToCart(product)}
          onInspectProduct={(product) => setInspectedProduct(product)}
        />

        <StoryAndCraft />

        <TestimonialsSection />
      </main>

      <ContactFooter />

      {/* Slide-over Cart & Checkout Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        items={cartItems}
        onClose={() => setIsCartOpen(false)}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={() => setCartItems([])}
      />

      {/* Quick View Modal */}
      <ProductModal
        key={inspectedProduct?.id ?? 'closed'}
        product={inspectedProduct}
        onClose={() => setInspectedProduct(null)}
        onAddToCart={handleAddToCart}
      />

      {/* Animated Cart Feedback Toast */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            role="status"
            aria-live="polite"
            initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, y: 16 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-5 right-5 z-40 flex items-center gap-3 px-4 py-3 rounded-2xl bg-[#2D150E] text-[#FFF8F0] shadow-[0_14px_34px_rgba(29,13,7,0.3)] border border-[#FFF8F0]/15"
          >
            <ShoppingBag className="w-4 h-4 text-[#F5B4C9] shrink-0" aria-hidden="true" />
            <span className="text-xs sm:text-sm font-semibold">{toastMessage}</span>
            <button
              type="button"
              onClick={() => {
                setToastMessage(null);
                setIsCartOpen(true);
              }}
              className="ml-1 px-2.5 py-1 rounded-lg bg-[#F5B4C9] text-[#2D150E] text-xs font-bold hover:bg-[#FFF8F0] transition-colors cursor-pointer whitespace-nowrap"
            >
              View Box
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
