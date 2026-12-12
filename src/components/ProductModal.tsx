import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { X, ShoppingBag, Check } from 'lucide-react';
import type { BrownieProduct } from '../data/brownies';

interface ProductModalProps {
  product: BrownieProduct | null;
  onClose: () => void;
  onAddToCart: (
    product: BrownieProduct,
    boxLabel: string,
    unitPriceInr: number,
  ) => void;
}

const BOX_SIZES = [
  { label: 'Single Piece (1 Pc)', multiplier: 1 },
  { label: 'Tasting Box (4 Pcs)', multiplier: 4 },
  { label: 'Signature Box (6 Pcs)', multiplier: 6 },
];

export function ProductModal({
  product,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [selectedSizeIdx, setSelectedSizeIdx] = useState(0);
  const [added, setAdded] = useState(false);
  const shouldReduceMotion = Boolean(useReducedMotion());

  if (!product) return null;

  const activeSize = BOX_SIZES[selectedSizeIdx];
  const calculatedPrice = product.priceInr * activeSize.multiplier;

  const handleAdd = () => {
    onAddToCart(product, activeSize.label, calculatedPrice);
    setAdded(true);
    window.setTimeout(() => {
      setAdded(false);
      onClose();
    }, 650);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          aria-hidden="true"
          className="fixed inset-0 bg-[#1D0D07]/60 backdrop-blur-[2px]"
        />

        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
          initial={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
          animate={shouldReduceMotion ? { opacity: 1 } : { opacity: 1, scale: 1, y: 0 }}
          exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96, y: 12 }}
          transition={{ duration: 0.22 }}
          className="relative z-10 w-full max-w-3xl bg-[#FFF8F0] rounded-3xl overflow-hidden shadow-2xl border border-[#2D150E]/15 grid grid-cols-1 md:grid-cols-2"
        >
          <button
            type="button"
            onClick={onClose}
            aria-label="Close product details"
            className="absolute top-4 right-4 z-20 w-10 h-10 rounded-full bg-[#FFF8F0]/90 text-[#2D150E] flex items-center justify-center shadow-md hover:bg-[#F5B4C9] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          {/* Left Product Image */}
          <div className="relative aspect-[4/3] md:aspect-auto md:h-full bg-[#FDF0F5]">
            <img
              src={product.image}
              alt={product.name}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
          </div>

          {/* Right Purchase Details */}
          <div className="p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#8D5B4C]">
                {product.subtitle}
              </p>
              <h3 className="mt-1 font-display font-extrabold text-2xl sm:text-3xl text-[#2D150E]">
                {product.name}
              </h3>
              <p className="mt-2 font-display font-extrabold text-2xl text-[#2D150E] tabular-nums">
                ₹{calculatedPrice}
              </p>

              <p className="mt-4 text-sm text-[#5D2E1E] leading-relaxed">
                {product.description}
              </p>

              <div className="mt-5">
                <p className="text-xs font-bold uppercase tracking-wider text-[#2D150E] mb-2">
                  Select Pack Size
                </p>
                <div className="grid grid-cols-1 gap-2">
                  {BOX_SIZES.map((size, idx) => (
                    <button
                      key={size.label}
                      type="button"
                      onClick={() => setSelectedSizeIdx(idx)}
                      className={`px-3.5 py-2.5 rounded-xl text-left text-xs font-bold border transition-colors flex items-center justify-between cursor-pointer ${
                        selectedSizeIdx === idx
                          ? 'bg-[#2D150E] text-[#FFF8F0] border-[#2D150E]'
                          : 'bg-[#FFFDF9] text-[#2D150E] border-[#2D150E]/15 hover:border-[#2D150E]/40'
                      }`}
                    >
                      <span>{size.label}</span>
                      <span className="tabular-nums">
                        ₹{product.priceInr * size.multiplier}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="mt-5 pt-4 border-t border-[#2D150E]/10">
                <p className="text-xs font-bold uppercase tracking-wider text-[#8D5B4C] mb-1.5">
                  Key Ingredients
                </p>
                <p className="text-xs text-[#5D2E1E] leading-relaxed">
                  {product.ingredients.join(' · ')}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleAdd}
              className="mt-6 w-full inline-flex items-center justify-center gap-2 py-3.5 min-h-[48px] rounded-xl bg-[#2D150E] text-[#FFF8F0] text-sm font-bold hover:bg-[#422015] transition-colors cursor-pointer"
            >
              {added ? (
                <>
                  <Check className="w-4 h-4 text-[#F5B4C9]" aria-hidden="true" />
                  <span>Added to Your Cart</span>
                </>
              ) : (
                <>
                  <ShoppingBag className="w-4 h-4 text-[#F5B4C9]" aria-hidden="true" />
                  <span className="tabular-nums">
                    Add {activeSize.label} · ₹{calculatedPrice}
                  </span>
                </>
              )}
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
