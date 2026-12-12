import { useState } from 'react';
import { ShoppingBag, Menu, X } from 'lucide-react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
}

const NAV_ITEMS = [
  { label: 'Home', href: '#home' },
  { label: 'Our Brownies', href: '#brownies' },
  { label: 'Our Story', href: '#story' },
  { label: 'Contact', href: '#contact' },
];

export function Navbar({ cartCount, onOpenCart }: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const shouldReduceMotion = useReducedMotion();

  return (
    <header className="sticky top-0 z-40 w-full bg-[#F6B6CB]/90 backdrop-blur-md border-b border-[#2D150E]/10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4 md:gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          className="flex items-center gap-2.5 text-[#2D150E] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D150E] rounded-md whitespace-nowrap shrink-0"
        >
          <span
            className="w-7 h-7 rounded-md bg-[#2D150E] text-[#FFF8F0] flex items-center justify-center shadow-sm"
            aria-hidden="true"
          >
            <svg viewBox="0 0 24 24" className="w-4 h-4 fill-current">
              <rect x="3" y="3" width="8" height="8" rx="1.5" />
              <rect x="13" y="3" width="8" height="8" rx="1.5" opacity="0.65" />
              <rect x="3" y="13" width="8" height="8" rx="1.5" opacity="0.65" />
              <rect x="13" y="13" width="8" height="8" rx="1.5" />
            </svg>
          </span>
          <span className="font-display font-extrabold text-xl tracking-tight">
            BROWNIEBOX
          </span>
        </a>

        {/* Zone 2: Centered Cream Navigation Bar (Inspired by reference layout) */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-7 px-7 py-2 rounded-full bg-[#FFF8F0] shadow-[0_6px_20px_rgba(45,21,14,0.08)] border border-[#2D150E]/8"
        >
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-xs font-bold uppercase tracking-[0.12em] text-[#2D150E]/85 hover:text-[#2D150E] relative py-0.5 transition-colors whitespace-nowrap shrink-0 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-full after:h-[1.5px] after:bg-[#2D150E] after:scale-x-0 hover:after:scale-x-100 after:transition-transform after:origin-left focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D150E] rounded-sm"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Cart Action + Mobile Menu Trigger */}
        <div className="flex items-center gap-2 shrink-0">
          <motion.button
            type="button"
            onClick={onOpenCart}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.03 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
            aria-label={`Open shopping cart with ${cartCount} items`}
            className="relative inline-flex items-center gap-2.5 px-4 py-2 min-h-[40px] rounded-xl bg-[#2D150E] text-[#FFF8F0] text-xs font-semibold tracking-wide hover:bg-[#422015] transition-colors cursor-pointer whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2D150E]"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span className="hidden sm:inline">Cart</span>
            <motion.span
              key={cartCount}
              initial={shouldReduceMotion ? undefined : { scale: 0.75 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 450, damping: 20 }}
              className="inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-md bg-[#F7B5C9] text-[#2D150E] text-[11px] font-bold tabular-nums"
              aria-live="polite"
            >
              {cartCount}
            </motion.span>
          </motion.button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-xl bg-[#FFF8F0] text-[#2D150E] border border-[#2D150E]/15 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.nav
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18 }}
            aria-label="Mobile navigation"
            className="md:hidden bg-[#FFF8F0] border-b border-[#2D150E]/12 px-4 py-4 shadow-lg"
          >
            <div className="flex flex-col gap-1">
              {NAV_ITEMS.map((item) => (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={() => setMobileMenuOpen(false)}
                  className="px-3 py-3 text-sm font-semibold uppercase tracking-[0.1em] text-[#2D150E] hover:bg-[#F7B5C9]/30 rounded-lg transition-colors"
                >
                  {item.label}
                </a>
              ))}
            </div>
          </motion.nav>
        )}
      </AnimatePresence>
    </header>
  );
}
