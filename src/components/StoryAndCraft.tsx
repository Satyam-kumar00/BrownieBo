import { motion, useReducedMotion } from 'motion/react';
import { CRAFTSMANSHIP_IMAGE, WHY_CHOOSE_PILLARS } from '../data/brownies';

export function StoryAndCraft() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <section
      id="story"
      className="bg-[#2D150E] text-[#FFF8F0] py-16 sm:py-24 border-b border-[#FFF8F0]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Split-Column Story & Craftsmanship */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left: Artisanal Patisserie Photography */}
          <motion.div
            initial={shouldReduceMotion ? undefined : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45 }}
            className="lg:col-span-5 relative rounded-3xl overflow-hidden border border-[#FFF8F0]/15 min-h-[340px] lg:min-h-[540px]"
          >
            <img
              src={CRAFTSMANSHIP_IMAGE}
              alt="Chocolatier pouring tempered dark Belgian chocolate over freshly baked brownies"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover lg:absolute lg:inset-0"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1D0D07]/85 via-[#1D0D07]/20 to-transparent" />
            <div className="absolute bottom-0 left-0 right-0 p-6 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.15em] text-[#F5B4C9]">
                Bandra Bakehouse · Since 2021
              </p>
              <p className="mt-1 font-display font-bold text-xl sm:text-2xl text-[#FFF8F0]">
                Tempered by hand in small 24-piece trays every dawn.
              </p>
            </div>
          </motion.div>

          {/* Right: Our Story + Why Choose BrownieBox */}
          <div className="lg:col-span-7 flex flex-col justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#F5B4C9]">
                Our Story &amp; Craft
              </p>
              <h2 className="mt-2 font-display font-extrabold text-3xl sm:text-4xl lg:text-5xl text-[#FFF8F0] tracking-tight text-balance">
                Why Choose BrownieBox
              </h2>
              <p className="mt-4 text-base text-[#FFF8F0]/80 leading-relaxed max-w-2xl">
                BrownieBox began in a quiet Mumbai pastry kitchen with a single
                obsession: elevating the humble brownie into a gift-worthy
                chocolate experience. Instead of rushing trays with artificial
                stabilizers or cocoa substitutes, we slow-melt Belgian couverture,
                rest every batter for 24 hours, and bake to an exact fudgy
                core.
              </p>
            </div>

            {/* 4 Numbered Pillars (clean hairline borders, no thick left bars) */}
            <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {WHY_CHOOSE_PILLARS.map((pillar, idx) => (
                <motion.div
                  key={pillar.index}
                  initial={shouldReduceMotion ? undefined : { opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.35, delay: idx * 0.06 }}
                  className="p-6 rounded-2xl bg-[#3A1C12]/70 border border-[#FFF8F0]/12"
                >
                  <span className="font-display font-extrabold text-sm tracking-widest text-[#F5B4C9] tabular-nums">
                    {pillar.index}.
                  </span>
                  <h3 className="mt-2 font-display font-bold text-lg text-[#FFF8F0]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#FFF8F0]/75 leading-relaxed">
                    {pillar.detail}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
