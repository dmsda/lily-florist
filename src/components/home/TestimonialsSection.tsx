import React, { useState, useEffect } from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { testimonials } from '../../data/testimonials';
import { Star, ChevronLeft, ChevronRight, Quote, ShieldCheck } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeInView } from '../ui/BotanicalDecorations';

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev >= testimonials.length - 3 ? 0 : prev + 1));
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const prevSlide = () => {
    setCurrentIndex((prev) => (prev === 0 ? Math.max(0, testimonials.length - 3) : prev - 1));
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev >= testimonials.length - 3 ? 0 : prev + 1));
  };

  const visibleTestimonials = testimonials.slice(currentIndex, currentIndex + 3);

  return (
    <section
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="py-16 md:py-24 bg-white overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Heartwarming Stories"
              title="Loved By Our Customers"
              subtitle="Cerita dan senyuman nyata dari para pelanggan setia Lily Florist."
              align="left"
            />

            {/* Nav buttons */}
            <div className="flex items-center gap-2">
              <button
                onClick={prevSlide}
                aria-label="Sebelumnya"
                className="p-3 rounded-full border border-lily-border hover:border-lily-charcoal hover:bg-lily-cream transition-colors text-lily-charcoal cursor-pointer"
              >
                <ChevronLeft className="w-5 h-5" />
              </button>
              <button
                onClick={nextSlide}
                aria-label="Selanjutnya"
                className="p-3 rounded-full border border-lily-border hover:border-lily-charcoal hover:bg-lily-cream transition-colors text-lily-charcoal cursor-pointer"
              >
                <ChevronRight className="w-5 h-5" />
              </button>
            </div>
          </div>
        </FadeInView>

        {/* Testimonials Grid with AnimatePresence */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="grid grid-cols-1 md:grid-cols-3 gap-6"
          >
            {visibleTestimonials.map((item) => (
              <div
                key={item.id}
                className="p-6 md:p-8 rounded-3xl bg-lily-cream/40 border border-lily-border/80 flex flex-col justify-between shadow-soft hover:shadow-card transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-amber-400">
                      {[...Array(item.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-amber-400" />
                      ))}
                    </div>
                    <Quote className="w-6 h-6 text-lily-pink" />
                  </div>

                  <p className="text-sm md:text-base text-lily-charcoal leading-relaxed font-light italic">
                    "{item.comment}"
                  </p>
                </div>

                <div className="mt-6 pt-4 border-t border-lily-border/60 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <img
                      src={item.avatar}
                      alt={item.name}
                      className="w-11 h-11 rounded-full object-cover border-2 border-white shadow-xs shrink-0"
                    />
                    <div>
                      <h4 className="font-serif text-sm font-semibold text-lily-charcoal">
                        {item.name}
                      </h4>
                      <p className="text-[11px] text-lily-muted">
                        {item.location}
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex items-center gap-1 text-[10px] font-bold text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                    <ShieldCheck className="w-3 h-3" />
                    <span>Verified</span>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
