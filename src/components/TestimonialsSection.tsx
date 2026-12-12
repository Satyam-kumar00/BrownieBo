import { motion, useReducedMotion } from 'motion/react';
import { Star } from 'lucide-react';
import { TESTIMONIALS } from '../data/brownies';

export function TestimonialsSection() {
  const shouldReduceMotion = Boolean(useReducedMotion());

  return (
    <section
      id="reviews"
      className="bg-[#FDF0F5] py-16 sm:py-24 border-b border-[#2D150E]/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#8D5B4C] mb-2">
              Tasted &amp; Loved Across India
            </p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-[#2D150E] tracking-tight text-balance">
              Notes From Our Patrons
            </h2>
          </div>
          <p className="text-sm font-medium text-[#5D2E1E]">
            Rated 4.9 out of 5 across 1,400+ small-batch brownie boxes delivered.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
          {TESTIMONIALS.map((item, idx) => (
            <motion.blockquote
              key={item.id}
              initial={shouldReduceMotion ? undefined : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.35, delay: idx * 0.08 }}
              className="flex flex-col justify-between p-7 rounded-2xl bg-[#FFF8F0] border border-[#2D150E]/10 shadow-[0_10px_28px_rgba(45,21,14,0.05)]"
            >
              <div>
                <div
                  className="flex items-center gap-1 text-[#D49B54] mb-4"
                  aria-label="5 out of 5 stars"
                >
                  {Array.from({ length: 5 }).map((_, starIdx) => (
                    <Star
                      key={starIdx}
                      className="w-4 h-4 fill-current"
                      aria-hidden="true"
                    />
                  ))}
                </div>
                <p className="text-[15px] leading-relaxed text-[#2D150E] font-medium">
                  “{item.quote}”
                </p>
              </div>

              <footer className="mt-6 pt-4 border-t border-[#2D150E]/10">
                <p className="font-display font-bold text-base text-[#2D150E]">
                  {item.name}
                </p>
                <p className="text-xs text-[#8D5B4C] mt-0.5">{item.role}</p>
                <p className="text-xs font-semibold text-[#5D2E1E] mt-1">
                  Ordered: {item.ordered}
                </p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </div>
    </section>
  );
}
