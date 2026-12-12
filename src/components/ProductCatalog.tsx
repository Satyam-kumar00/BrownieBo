import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ShoppingBag, Check, Eye, Flame } from 'lucide-react';
import type { BrownieCategory, BrownieProduct } from '../data/brownies';

export type FilterKey = 'all' | BrownieCategory;

interface ProductCatalogProps {
  products: BrownieProduct[];
  onAddToCart: (product: BrownieProduct) => void;
  onInspectProduct: (product: BrownieProduct) => void;
}

const FILTERS: { key: FilterKey; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'chocolate', label: 'Chocolate' },
  { key: 'nutty', label: 'Nutty' },
  { key: 'special', label: 'Special' },
];

function ProductImage({
  src,
  alt,
  accentHex,
}: {
  src: string;
  alt: string;
  accentHex: string;
}) {
  const [failed, setFailed] = useState(false);

  if (failed) {
    return (
      <div
        className="w-full h-full flex flex-col items-center justify-center p-6 text-center"
        style={{
          background: `linear-gradient(135deg, ${accentHex} 0%, #FFF2E3 100%)`,
        }}
      >
        <div className="w-12 h-12 rounded-xl bg-[#2D150E] text-[#FFF8F0] flex items-center justify-center mb-3 font-display font-extrabold text-lg">
          BB
        </div>
        <p className="font-display font-bold text-sm text-[#2D150E]">{alt}</p>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setFailed(true)}
      className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
    />
  );
}

export function ProductCatalog({
  products,
  onAddToCart,
  onInspectProduct,
}: ProductCatalogProps) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>('all');
  const [addedIds, setAddedIds] = useState<Record<string, boolean>>({});
  const shouldReduceMotion = Boolean(useReducedMotion());

  const filteredProducts = products.filter((item) => {
    if (activeFilter === 'all') return true;
    return item.category === activeFilter;
  });

  const bestSellers = products.filter((p) => p.isBestSeller).slice(0, 3);

  const handleAdd = (product: BrownieProduct) => {
    onAddToCart(product);
    setAddedIds((prev) => ({ ...prev, [product.id]: true }));
    window.setTimeout(() => {
      setAddedIds((prev) => ({ ...prev, [product.id]: false }));
    }, 1200);
  };

  return (
    <section
      id="brownies"
      className="bg-[#FFF8F0] py-16 sm:py-24 border-b border-[#2D150E]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Category Filters */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-12">
          <div className="max-w-2xl">
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8D5B4C] mb-2">
              Handcrafted Daily · Fresh Brownie Menu
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#2D150E] tracking-tight text-balance">
              OUR LITTLE PIECES OF HAPPINESS
            </h2>
            <p className="mt-3 text-base text-[#5D2E1E] leading-relaxed">
              Choose your favourite individually baked brownies or mix a custom
              assortment. Crafted with Belgian couverture and zero
              preservatives.
            </p>
          </div>

          {/* Functional Category Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter brownies by category"
            className="inline-flex flex-wrap items-center gap-1.5 p-1.5 rounded-xl bg-[#F6E3CE]/70 border border-[#2D150E]/10 self-start lg:self-auto"
          >
            {FILTERS.map((tab) => {
              const isActive = activeFilter === tab.key;
              const count =
                tab.key === 'all'
                  ? products.length
                  : products.filter((p) => p.category === tab.key).length;

              return (
                <button
                  key={tab.key}
                  role="tab"
                  type="button"
                  aria-selected={isActive}
                  onClick={() => setActiveFilter(tab.key)}
                  className={`px-4 py-2 min-h-[40px] rounded-lg text-xs font-bold tracking-wide transition-colors cursor-pointer whitespace-nowrap shrink-0 flex items-center gap-1.5 ${
                    isActive
                      ? 'bg-[#2D150E] text-[#FFF8F0] shadow-sm'
                      : 'text-[#5D2E1E] hover:text-[#2D150E]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`tabular-nums text-[11px] ${
                      isActive ? 'text-[#F5B4C9]' : 'text-[#8D5B4C]'
                    }`}
                  >
                    ({count})
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive Menu Product Grid */}
        <motion.div
          layout={!shouldReduceMotion}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-7"
        >
          <AnimatePresence mode="popLayout">
            {filteredProducts.map((product, index) => {
              const isAdded = Boolean(addedIds[product.id]);
              return (
                <motion.article
                  key={product.id}
                  layout={!shouldReduceMotion}
                  initial={
                    shouldReduceMotion ? { opacity: 1 } : { opacity: 0, y: 18, scale: 0.98 }
                  }
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={
                    shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }
                  }
                  transition={{
                    duration: 0.28,
                    delay: shouldReduceMotion ? 0 : Math.min(index * 0.04, 0.24),
                  }}
                  className="group flex flex-col justify-between bg-[#FFFDF9] rounded-2xl border border-[#2D150E]/10 overflow-hidden shadow-[0_8px_24px_rgba(45,21,14,0.05)] hover:shadow-[0_18px_38px_rgba(45,21,14,0.12)] hover:-translate-y-1 transition-all duration-200"
                >
                  <div>
                    {/* Consistent 4:3 Studio Image Frame */}
                    <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FDF0F5]">
                      <ProductImage
                        src={product.image}
                        alt={product.name}
                        accentHex={product.boxTheme.primaryHex}
                      />
                      <button
                        type="button"
                        onClick={() => onInspectProduct(product)}
                        aria-label={`Quick view ${product.name}`}
                        className="absolute bottom-3 right-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FFF8F0]/95 text-[#2D150E] text-xs font-semibold shadow-md opacity-95 sm:opacity-0 sm:group-hover:opacity-100 focus-visible:opacity-100 transition-opacity cursor-pointer"
                      >
                        <Eye className="w-3.5 h-3.5" aria-hidden="true" />
                        <span>Quick View</span>
                      </button>
                    </div>

                    {/* Product Details */}
                    <div className="p-5 pb-3">
                      <div className="flex items-center gap-2 text-xs font-semibold text-[#8D5B4C] mb-1.5">
                        <span>{product.categoryLabel}</span>
                        <span aria-hidden="true">·</span>
                        <span>{product.weightGrams}g</span>
                        {product.isBestSeller && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="text-[#2D150E]">Best Seller</span>
                          </>
                        )}
                      </div>

                      <div className="flex items-baseline justify-between gap-3">
                        <h3 className="font-display font-bold text-lg text-[#2D150E] leading-snug">
                          <button
                            type="button"
                            onClick={() => onInspectProduct(product)}
                            className="text-left hover:text-[#5D2E1E] transition-colors cursor-pointer"
                          >
                            {product.name}
                          </button>
                        </h3>
                        <span className="font-display font-extrabold text-lg text-[#2D150E] tabular-nums shrink-0">
                          ₹{product.priceInr}
                        </span>
                      </div>

                      <p className="mt-2 text-sm text-[#5D2E1E]/90 leading-relaxed line-clamp-2">
                        {product.description}
                      </p>
                    </div>
                  </div>

                  {/* Card Action Footer */}
                  <div className="px-5 pb-5 pt-2">
                    <motion.button
                      type="button"
                      onClick={() => handleAdd(product)}
                      whileHover={shouldReduceMotion ? undefined : { scale: 1.01 }}
                      whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                      className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 min-h-[44px] rounded-xl text-sm font-bold transition-colors cursor-pointer whitespace-nowrap ${
                        isAdded
                          ? 'bg-[#F5B4C9] text-[#2D150E]'
                          : 'bg-[#2D150E] text-[#FFF8F0] hover:bg-[#422015]'
                      }`}
                    >
                      {isAdded ? (
                        <>
                          <Check className="w-4 h-4" aria-hidden="true" />
                          <span>Added to Cart</span>
                        </>
                      ) : (
                        <>
                          <ShoppingBag className="w-4 h-4 text-[#F5B4C9]" aria-hidden="true" />
                          <span>Add to Cart</span>
                        </>
                      )}
                    </motion.button>
                  </div>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>

        {/* Best Sellers Spotlight Strip */}
        <div className="mt-16 sm:mt-20 pt-12 border-t border-[#2D150E]/12">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.15em] text-[#8D5B4C] mb-1.5">
                <Flame className="w-3.5 h-3.5 text-[#D49B54]" aria-hidden="true" />
                <span>Most Requested</span>
              </div>
              <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-[#2D150E]">
                Our Top Three Best Sellers
              </h3>
            </div>
            <p className="text-sm text-[#5D2E1E]">
              Baked twice every morning to keep pace with Bandra &amp; pan-Mumbai orders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {bestSellers.map((item, idx) => {
              const isAdded = Boolean(addedIds[item.id]);
              return (
                <div
                  key={item.id}
                  className="flex items-center gap-4 p-4 rounded-2xl bg-[#FDF0F5] border border-[#2D150E]/10"
                >
                  <button
                    type="button"
                    onClick={() => onInspectProduct(item)}
                    className="w-20 h-20 rounded-xl overflow-hidden shrink-0 border border-[#2D150E]/10 cursor-pointer"
                  >
                    <img
                      src={item.image}
                      alt={item.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                  </button>
                  <div className="min-w-0 flex-1">
                    <span className="text-[11px] font-bold uppercase tracking-wider text-[#8D5B4C]">
                      No. 0{idx + 1} Best Seller
                    </span>
                    <h4 className="font-display font-bold text-base text-[#2D150E] truncate">
                      {item.name}
                    </h4>
                    <div className="mt-2 flex items-center justify-between gap-2">
                      <span className="font-bold text-sm text-[#2D150E] tabular-nums">
                        ₹{item.priceInr}
                      </span>
                      <motion.button
                        type="button"
                        whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
                        onClick={() => handleAdd(item)}
                        className={`px-3 py-1.5 min-h-[34px] rounded-lg text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                          isAdded
                            ? 'bg-[#F5B4C9] text-[#2D150E]'
                            : 'bg-[#2D150E] text-[#FFF8F0] hover:bg-[#422015]'
                        }`}
                      >
                        {isAdded ? 'Added ✓' : '+ Quick Add'}
                      </motion.button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
