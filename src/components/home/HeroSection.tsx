import React, { useState, useEffect } from 'react';
import { Sparkles, ArrowRight, ShieldCheck, Heart } from 'lucide-react';
import { Button } from '../ui/Button';
import { FloatingPetal } from '../ui/BotanicalDecorations';
import { motion, useReducedMotion } from 'framer-motion';

interface HeroSectionProps {
  onShopClick: () => void;
  onExploreClick: () => void;
}

export const HeroSection: React.FC<HeroSectionProps> = ({
  onShopClick,
  onExploreClick,
}) => {
  const shouldReduceMotion = useReducedMotion();
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isDesktop, setIsDesktop] = useState(false);

  useEffect(() => {
    const checkDesktop = () => setIsDesktop(window.innerWidth >= 1024);
    checkDesktop();
    window.addEventListener('resize', checkDesktop);
    return () => window.removeEventListener('resize', checkDesktop);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDesktop || shouldReduceMotion) return;
    const { clientX, clientY, currentTarget } = e;
    const { left, top, width, height } = currentTarget.getBoundingClientRect();
    const x = (clientX - left) / width - 0.5;
    const y = (clientY - top) / height - 0.5;
    setMousePos({ x: x * 10, y: y * 10 });
  };

  const handleMouseLeave = () => {
    setMousePos({ x: 0, y: 0 });
  };

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative overflow-hidden bg-lily-cream py-12 md:py-20 lg:py-24"
    >
      {/* Ambient background blur circles */}
      <div className="absolute top-12 left-1/4 w-80 h-80 bg-lily-pink/35 rounded-full blur-3xl pointer-events-none -z-0" />
      <div className="absolute bottom-10 right-10 w-96 h-96 bg-lily-light-green/25 rounded-full blur-3xl pointer-events-none -z-0" />

      {/* Floating gentle petals */}
      <div className="absolute top-20 right-1/3 hidden md:block">
        <FloatingPetal delay={0} duration={7} className="w-8 h-8" />
      </div>
      <div className="absolute bottom-24 left-16 hidden md:block">
        <FloatingPetal delay={2} duration={8} className="w-6 h-6" />
      </div>

      {/* Decorative botanical corner ornament */}
      <div className="absolute top-0 right-0 w-36 h-36 opacity-25 pointer-events-none hidden md:block">
        <img src="/images/illustrations/botanical-corner.svg" alt="" className="w-full h-full transform scale-x-[-1]" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Content Stagger Sequence */}
          <div className="lg:col-span-7 space-y-6 md:space-y-8 text-left">
            {/* 1. Small Eyebrow */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: "easeOut" }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/85 border border-lily-border text-xs font-bold tracking-widest text-lily-charcoal uppercase shadow-xs"
            >
              <Sparkles className="w-3.5 h-3.5 text-lily-natural-green fill-lily-natural-green" />
              <span>LILY FLORIST SENOPATI</span>
            </motion.div>

            {/* 2. H1 Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-4xl sm:text-5xl md:text-6xl lg:text-7xl text-lily-charcoal font-normal tracking-tight leading-[1.1] text-balance"
            >
              Bunga Indah untuk <br className="hidden sm:block" />
              <span className="italic font-normal underline decoration-lily-pink decoration-wavy decoration-2">
                Momen yang Berarti
              </span>
            </motion.h1>

            {/* 3. Subparagraph */}
            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
              className="text-base sm:text-lg md:text-xl text-lily-muted leading-relaxed max-w-xl font-light"
            >
              Temukan rangkaian bunga cantik yang dibuat dengan penuh cinta untuk menemani setiap momen spesialmu.
            </motion.p>

            {/* 4. CTA Buttons */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3, ease: "easeOut" }}
              className="flex flex-wrap items-center gap-4 pt-2"
            >
              <Button
                variant="primary"
                size="lg"
                onClick={onShopClick}
                icon={<ArrowRight className="w-4 h-4 text-lily-pink" />}
                iconPosition="right"
              >
                Shop Flowers
              </Button>

              <Button
                variant="outline"
                size="lg"
                onClick={onExploreClick}
              >
                Explore Collection
              </Button>
            </motion.div>

            {/* 5. Trust Text */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.45 }}
              className="pt-4 border-t border-lily-border/60 flex items-center gap-2 sm:gap-4 text-xs font-medium text-lily-muted"
            >
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-lily-natural-green" />
                <span>Fresh Flowers</span>
              </div>
              <span className="text-lily-border">•</span>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-lily-pink-dark" />
                <span>Handcrafted</span>
              </div>
              <span className="text-lily-border">•</span>
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-lily-natural-green" />
                <span>Same Day Delivery</span>
              </div>
            </motion.div>
          </div>

          {/* Right Image with subtle cursor depth/parallax */}
          <div className="lg:col-span-5 relative">
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
              style={{
                transform: !shouldReduceMotion && isDesktop
                  ? `translate3d(${mousePos.x}px, ${mousePos.y}px, 0)`
                  : 'none',
                transition: 'transform 0.2s cubic-bezier(0.25, 0.46, 0.45, 0.94)',
              }}
              className="relative mx-auto max-w-md lg:max-w-none"
            >
              {/* Decorative Frame */}
              <div className="relative rounded-[2.5rem] overflow-hidden border-8 border-white shadow-elevated bg-white aspect-[3/4] sm:aspect-[4/5]">
                <img
                  src="/images/hero/hero-mobile.jpg"
                  alt="Rangkaian bouquet lily pink dan mawar handcrafted oleh Lily Florist"
                  loading="eager"
                  className="w-full h-full object-cover object-center transform hover:scale-103 transition-transform duration-700 ease-out"
                />

                {/* Floating Top Tag */}
                <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-white/95 backdrop-blur-md shadow-xs border border-white/50 flex items-center gap-1.5 text-xs font-semibold text-lily-charcoal">
                  <Heart className="w-3.5 h-3.5 text-rose-500 fill-rose-500" />
                  <span>Handcrafted with Love</span>
                </div>
              </div>

              {/* Floating Review Badge */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: 0.5 }}
                className="absolute -bottom-6 -left-6 sm:-left-8 bg-white p-4 rounded-2xl shadow-card border border-lily-border max-w-[210px] hidden sm:flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-lily-light-green/40 flex items-center justify-center text-lily-charcoal shrink-0">
                  <ShieldCheck className="w-5 h-5 text-emerald-800" />
                </div>
                <div>
                  <div className="text-xs font-bold text-lily-charcoal">
                    100% Bunga Segar
                  </div>
                  <div className="text-[10px] text-lily-muted mt-0.5 leading-snug">
                    Garansi kesegaran bunga tiba di tujuan
                  </div>
                </div>
              </motion.div>

              {/* Floating Price Pill */}
              <div className="absolute -top-4 -right-4 sm:-right-6 bg-lily-charcoal text-lily-cream py-2.5 px-4 rounded-2xl shadow-card border border-white/20 hidden sm:block">
                <p className="text-[10px] text-lily-pink font-medium">Bestseller</p>
                <p className="font-serif text-sm font-bold text-white">Lily Pink Bouquet</p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
};
