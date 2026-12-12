import { useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ChevronLeft, ChevronRight, ArrowDownRight, ShoppingBag, Check } from 'lucide-react';
import type { BrownieProduct } from '../data/brownies';
import { HeroBox3D } from './HeroBox3D';

interface HeroShowcaseProps {
  products: BrownieProduct[];
  onAddToCart: (product: BrownieProduct) => void;
  onExploreClick: () => void;
}

function FlankingMiniBox({
  product,
  side,
  onClick,
  reducedMotion,
}: {
  product: BrownieProduct;
  side: 'left' | 'right';
  onClick: () => void;
  reducedMotion: boolean;
}) {
  const rotateDeg = side === 'left' ? -11 : 11;
  return (
    <motion.button
      type="button"
      onClick={onClick}
      aria-label={`Switch to ${product.name}`}
      initial={{ opacity: 0, y: 24, rotate: rotateDeg }}
      animate={{
        opacity: 1,
        y: reducedMotion ? 0 : [0, side === 'left' ? -10 : 10, 0],
        rotate: rotateDeg,
      }}
      transition={{
        opacity: { duration: 0.4 },
        y: reducedMotion
          ? { duration: 0 }
          : { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
      }}
      whileHover={reducedMotion ? undefined : { scale: 1.05, rotate: side === 'left' ? -6 : 6 }}
      whileTap={reducedMotion ? undefined : { scale: 0.97 }}
      className="hidden lg:flex flex-col justify-between w-[185px] xl:w-[210px] h-[255px] xl:h-[290px] rounded-xl p-4 shadow-[0_24px_48px_rgba(45,21,14,0.24)] border-2 border-[#2D150E]/20 cursor-pointer text-left relative overflow-hidden group focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2D150E]"
      style={{ backgroundColor: product.boxTheme.primaryHex }}
    >
      {/* Subtle Foil Stripe */}
      <div
        className="absolute top-0 left-0 right-0 h-2.5"
        style={{ backgroundColor: product.boxTheme.ribbonHex }}
      />

      <div className="pt-2">
        <p
          className="text-[10px] font-bold uppercase tracking-[0.14em] opacity-80"
          style={{ color: product.boxTheme.textHex }}
        >
          BROWNIEBOX
        </p>
        <p
          className="font-display font-extrabold text-xl leading-tight mt-0.5"
          style={{ color: product.boxTheme.textHex }}
        >
          {product.boxTheme.flavourTag}
        </p>
      </div>

      {/* Studio Thumbnail Window inside flanking box */}
      <div className="w-full aspect-[4/3] rounded-lg overflow-hidden border border-[#2D150E]/15 bg-[#FFF6EB] my-2">
        <img
          src={product.image}
          alt={product.name}
          referrerPolicy="no-referrer"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>

      <div className="flex items-center justify-between">
        <span
          className="text-xs font-bold tabular-nums"
          style={{ color: product.boxTheme.textHex }}
        >
          ₹{product.priceInr}
        </span>
        <span
          className="text-[10px] font-bold uppercase tracking-wider opacity-85"
          style={{ color: product.boxTheme.textHex }}
        >
          {product.weightGrams}g
        </span>
      </div>
    </motion.button>
  );
}

function FloatingBrowniePiece({
  className,
  delay = 0,
  amplitude = 14,
  rotateRange = 12,
  variant = 'fudge',
  reducedMotion,
}: {
  className: string;
  delay?: number;
  amplitude?: number;
  rotateRange?: number;
  variant?: 'fudge' | 'chunk' | 'walnut' | 'drizzle';
  reducedMotion: boolean;
}) {
  return (
    <motion.div
      aria-hidden="true"
      className={`pointer-events-none absolute select-none ${className}`}
      animate={
        reducedMotion
          ? undefined
          : {
              y: [-amplitude, amplitude, -amplitude],
              rotate: [-rotateRange, rotateRange, -rotateRange],
            }
      }
      transition={{
        duration: 5.2 + delay,
        repeat: Infinity,
        ease: 'easeInOut',
        delay,
      }}
    >
      {variant === 'fudge' && (
        <svg viewBox="0 0 110 92" className="w-full h-full drop-shadow-[0_14px_18px_rgba(45,21,14,0.28)]">
          {/* Isometric artisanal brownie square */}
          <polygon points="18,34 62,14 96,36 52,58" fill="#5D2D1B" />
          <polygon points="18,34 52,58 52,82 18,58" fill="#32140B" />
          <polygon points="52,58 96,36 96,60 52,82" fill="#210C06" />
          {/* Crackle highlight & ganache drip */}
          <path d="M26 36 L58 21 L86 37 L53 53 Z" fill="#6F3722" opacity="0.7" />
          <path
            d="M44 48 Q50 70 57 54 Q66 68 72 48"
            fill="#190804"
            stroke="#422015"
            strokeWidth="1.5"
          />
          <circle cx="56" cy="34" r="3" fill="#D49B54" />
        </svg>
      )}
      {variant === 'chunk' && (
        <svg viewBox="0 0 80 80" className="w-full h-full drop-shadow-[0_12px_14px_rgba(45,21,14,0.25)]">
          <polygon points="14,26 48,10 68,32 36,50" fill="#462013" />
          <polygon points="14,26 36,50 36,68 14,44" fill="#2A1109" />
          <polygon points="36,50 68,32 68,50 36,68" fill="#1B0A05" />
          <line x1="25" y1="28" x2="54" y2="28" stroke="#8D5B4C" strokeWidth="1.5" opacity="0.5" />
        </svg>
      )}
      {variant === 'walnut' && (
        <svg viewBox="0 0 72 64" className="w-full h-full drop-shadow-[0_10px_14px_rgba(45,21,14,0.22)]">
          <ellipse cx="36" cy="32" rx="26" ry="18" fill="#C98A4B" stroke="#6E3D16" strokeWidth="2.5" />
          <path d="M18 32 Q28 20 36 32 Q44 20 54 32" fill="none" stroke="#784419" strokeWidth="3" strokeLinecap="round" />
          <path d="M20 35 Q30 44 36 33 Q42 44 52 35" fill="none" stroke="#784419" strokeWidth="2.5" strokeLinecap="round" />
        </svg>
      )}
      {variant === 'drizzle' && (
        <svg viewBox="0 0 120 90" className="w-full h-full drop-shadow-[0_12px_16px_rgba(45,21,14,0.2)]">
          <path
            d="M14 55 C26 15, 52 14, 62 42 C72 70, 96 68, 108 25"
            fill="none"
            stroke="#32140B"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <path
            d="M18 52 C29 19, 51 18, 60 42"
            fill="none"
            stroke="#6C3622"
            strokeWidth="3"
            strokeLinecap="round"
          />
        </svg>
      )}
    </motion.div>
  );
}

export function HeroShowcase({
  products,
  onAddToCart,
  onExploreClick,
}: HeroShowcaseProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [transitionTrigger, setTransitionTrigger] = useState(0);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const shouldReduceMotion = Boolean(useReducedMotion());

  const total = products.length;
  const activeProduct = products[activeIndex];
  const prevProduct = products[(activeIndex - 1 + total) % total];
  const nextProduct = products[(activeIndex + 1) % total];

  const handlePrev = () => {
    setDirection(-1);
    setTransitionTrigger((c) => c + 1);
    setActiveIndex((prev) => (prev - 1 + total) % total);
  };

  const handleNext = () => {
    setDirection(1);
    setTransitionTrigger((c) => c + 1);
    setActiveIndex((prev) => (prev + 1) % total);
  };

  const handleQuickAdd = () => {
    onAddToCart(activeProduct);
    setJustAddedId(activeProduct.id);
    window.setTimeout(() => {
      setJustAddedId((curr) => (curr === activeProduct.id ? null : curr));
    }, 1500);
  };

  return (
    <section
      id="home"
      className="relative overflow-hidden hero-grid-pattern pt-6 pb-12 sm:pt-10 sm:pb-16 lg:min-h-[calc(100vh-4rem)] flex flex-col justify-between border-b border-[#2D150E]/12"
    >
      {/* Top Editorial Kicker (echoing reference top-left punchline) */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-20 flex flex-wrap items-start justify-between gap-4">
        <motion.div
          initial={shouldReduceMotion ? undefined : { opacity: 0, x: -18 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex flex-col -rotate-3"
        >
          <p className="font-display font-extrabold text-2xl sm:text-3xl leading-[1.02] text-[#2D150E] tracking-tight">
            Fudge,
            <br />
            but louder.
          </p>
          <span className="mt-1.5 text-xs font-semibold text-[#5D2E1E]">
            70% Belgian Couverture · Baked Fresh Daily
          </span>
        </motion.div>

        {/* Active Flavour Quick Summary (top-right subtle readout) */}
        <div className="hidden sm:flex flex-col items-end text-right">
          <span className="text-xs font-bold uppercase tracking-[0.14em] text-[#5D2E1E]">
            Signature Collection
          </span>
          <span className="font-display font-bold text-lg text-[#2D150E] tabular-nums">
            0{activeIndex + 1} / 0{total} — {activeProduct.name}
          </span>
        </div>
      </div>

      {/* Main Centered Stage: Oversized "BROWNIE HEAVEN" Typography + Flanking Boxes + 3D Box + Floating Brownies */}
      <div className="relative max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 my-2 sm:my-4 flex items-center justify-center min-h-[410px] sm:min-h-[470px] lg:min-h-[520px]">
        {/* Oversized Cream Display Typography Behind Products */}
        <h1
          aria-label="Brownie Heaven — Artisanal Belgian Chocolate Brownies"
          className="pointer-events-none select-none absolute inset-0 flex flex-col items-center justify-center text-center z-0 leading-[0.83] tracking-[-0.04em] font-display font-extrabold uppercase text-[#FFF8F0]"
        >
          <span className="text-[19vw] sm:text-[15.5vw] lg:text-[152px] xl:text-[184px] drop-shadow-[0_10px_28px_rgba(45,21,14,0.08)]">
            BROWNIE
          </span>
          <span className="text-[19vw] sm:text-[15.5vw] lg:text-[152px] xl:text-[184px] drop-shadow-[0_10px_28px_rgba(45,21,14,0.08)]">
            HEAVEN
          </span>
        </h1>

        {/* Floating Chocolate Brownies & Decorative Cocoa Pieces */}
        <FloatingBrowniePiece
          variant="fudge"
          className="w-16 h-14 sm:w-24 sm:h-20 left-[6%] sm:left-[18%] top-[10%] z-10"
          delay={0.2}
          amplitude={10}
          rotateRange={8}
          reducedMotion={shouldReduceMotion}
        />
        <FloatingBrowniePiece
          variant="walnut"
          className="w-14 h-12 sm:w-20 sm:h-16 right-[7%] sm:right-[19%] top-[12%] z-10"
          delay={1.1}
          amplitude={12}
          rotateRange={14}
          reducedMotion={shouldReduceMotion}
        />
        <FloatingBrowniePiece
          variant="chunk"
          className="w-14 h-14 sm:w-20 sm:h-20 left-[10%] sm:left-[23%] bottom-[8%] z-20"
          delay={0.7}
          amplitude={11}
          rotateRange={16}
          reducedMotion={shouldReduceMotion}
        />
        <FloatingBrowniePiece
          variant="fudge"
          className="w-16 h-14 sm:w-24 sm:h-20 right-[10%] sm:right-[21%] bottom-[10%] z-20"
          delay={1.6}
          amplitude={13}
          rotateRange={9}
          reducedMotion={shouldReduceMotion}
        />
        <FloatingBrowniePiece
          variant="drizzle"
          className="hidden md:block w-24 h-18 right-[27%] top-[28%] z-10"
          delay={0.5}
          amplitude={8}
          rotateRange={6}
          reducedMotion={shouldReduceMotion}
        />

        {/* 3-Box Stage Row */}
        <div className="relative z-10 w-full flex items-center justify-center gap-4 xl:gap-10">
          {/* Left Flanking Flavour Box */}
          <FlankingMiniBox
            product={prevProduct}
            side="left"
            onClick={handlePrev}
            reducedMotion={shouldReduceMotion}
          />

          {/* Central 3D Interactive Three.js BrownieBox */}
          <div className="relative w-full max-w-[340px] sm:max-w-[400px] lg:max-w-[430px] flex flex-col items-center">
            <HeroBox3D
              product={activeProduct}
              transitionTrigger={transitionTrigger}
              direction={direction}
              reducedMotion={shouldReduceMotion}
            />
          </div>

          {/* Right Flanking Flavour Box */}
          <FlankingMiniBox
            product={nextProduct}
            side="right"
            onClick={handleNext}
            reducedMotion={shouldReduceMotion}
          />
        </div>
      </div>

      {/* Bottom Hero Controls & Editorial Strip */}
      <div className="max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-20 pt-2">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          {/* Bottom-Left: Prev / Next Flavour Controls + Active Flavour Action */}
          <div className="flex flex-wrap items-center gap-3">
            <div className="inline-flex items-center gap-2">
              <motion.button
                type="button"
                onClick={handlePrev}
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                aria-label="Previous brownie flavour"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#FFF8F0] text-[#2D150E] text-sm font-bold shadow-[0_6px_18px_rgba(45,21,14,0.12)] border border-[#2D150E]/12 hover:bg-[#2D150E] hover:text-[#FFF8F0] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <ChevronLeft className="w-4 h-4" aria-hidden="true" />
                <span>Prev</span>
              </motion.button>

              <motion.button
                type="button"
                onClick={handleNext}
                whileHover={shouldReduceMotion ? undefined : { y: -2 }}
                whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
                aria-label="Next brownie flavour"
                className="inline-flex items-center gap-1.5 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#FFF8F0] text-[#2D150E] text-sm font-bold shadow-[0_6px_18px_rgba(45,21,14,0.12)] border border-[#2D150E]/12 hover:bg-[#2D150E] hover:text-[#FFF8F0] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                <span>Next</span>
                <ChevronRight className="w-4 h-4" aria-hidden="true" />
              </motion.button>
            </div>

            <AnimatePresence mode="wait">
              <motion.button
                key={activeProduct.id}
                type="button"
                onClick={handleQuickAdd}
                initial={shouldReduceMotion ? undefined : { opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={shouldReduceMotion ? undefined : { opacity: 0, y: -6 }}
                transition={{ duration: 0.18 }}
                className="inline-flex items-center gap-2 px-5 py-2.5 min-h-[44px] rounded-xl bg-[#2D150E] text-[#FFF8F0] text-sm font-semibold shadow-[0_8px_22px_rgba(45,21,14,0.2)] hover:bg-[#422015] transition-colors cursor-pointer whitespace-nowrap shrink-0"
              >
                {justAddedId === activeProduct.id ? (
                  <>
                    <Check className="w-4 h-4 text-[#F7B5C9]" aria-hidden="true" />
                    <span>Added {activeProduct.shortName}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4 h-4 text-[#F7B5C9]" aria-hidden="true" />
                    <span className="tabular-nums">
                      Add {activeProduct.shortName} · ₹{activeProduct.priceInr}
                    </span>
                  </>
                )}
              </motion.button>
            </AnimatePresence>
          </div>

          {/* Bottom-Right: Quality Seals + Copy + Prominent EXPLORE BROWNIES Button */}
          <div className="flex flex-col sm:flex-row sm:items-center gap-5 lg:gap-7">
            {/* Three Quality Seals (Echoing reference's 3 cream circles) */}
            <div className="flex items-center gap-2.5 shrink-0">
              {[
                { top: 'Belgian', bottom: 'Cocoa' },
                { top: 'Small', bottom: 'Batch' },
                { top: 'Zero', bottom: 'Preservatives' },
              ].map((seal) => (
                <div
                  key={seal.top}
                  className="w-16 h-16 sm:w-[68px] sm:h-[68px] rounded-full bg-[#FFF8F0] border border-[#2D150E]/15 shadow-sm flex flex-col items-center justify-center text-center px-1"
                >
                  <span className="text-[10px] font-extrabold leading-tight text-[#2D150E]">
                    {seal.top}
                  </span>
                  <span className="text-[9px] font-semibold leading-tight text-[#5D2E1E]">
                    {seal.bottom}
                  </span>
                </div>
              ))}
            </div>

            <div className="max-w-xs">
              <AnimatePresence mode="wait">
                <motion.p
                  key={activeProduct.id}
                  initial={shouldReduceMotion ? undefined : { opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={shouldReduceMotion ? undefined : { opacity: 0 }}
                  transition={{ duration: 0.2 }}
                  className="text-xs sm:text-[13px] leading-relaxed font-medium text-[#2D150E]/90"
                >
                  <strong className="font-bold text-[#2D150E]">
                    {activeProduct.name}:
                  </strong>{' '}
                  {activeProduct.tastingNotes}.
                </motion.p>
              </AnimatePresence>
            </div>

            {/* Prominent EXPLORE BROWNIES CTA */}
            <motion.button
              type="button"
              onClick={onExploreClick}
              whileHover={shouldReduceMotion ? undefined : { scale: 1.04, y: -2 }}
              whileTap={shouldReduceMotion ? undefined : { scale: 0.96 }}
              className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 min-h-[48px] rounded-2xl bg-[#FFF8F0] text-[#2D150E] font-display font-extrabold text-sm tracking-wide uppercase shadow-[0_12px_28px_rgba(45,21,14,0.18)] border-2 border-[#2D150E] hover:bg-[#2D150E] hover:text-[#FFF8F0] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>EXPLORE BROWNIES</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </motion.button>
          </div>
        </div>
      </div>
    </section>
  );
}
