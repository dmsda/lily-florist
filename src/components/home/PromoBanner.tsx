import React from 'react';
import { Sparkles, ArrowRight, Heart } from 'lucide-react';
import { Button } from '../ui/Button';

interface PromoBannerProps {
  onShopNow: () => void;
}

export const PromoBanner: React.FC<PromoBannerProps> = ({ onShopNow }) => {
  return (
    <section className="py-16 md:py-24 bg-lily-pink relative overflow-hidden">
      {/* Botanical decorative leaves background */}
      <div className="absolute -top-20 -right-20 w-80 h-80 bg-white/20 rounded-full blur-2xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-80 h-80 bg-lily-pink-dark/20 rounded-full blur-2xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="bg-white/80 backdrop-blur-md rounded-[2.5rem] border border-white/60 p-8 sm:p-12 lg:p-16 shadow-card">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-lily-pink text-lily-charcoal text-xs font-bold uppercase tracking-wider">
                <Heart className="w-3.5 h-3.5 fill-rose-500 text-rose-500" />
                <span>Special Moment Delivery</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-lily-charcoal leading-tight font-normal">
                Make Someone Smile Today
              </h2>

              <p className="text-sm sm:text-base md:text-lg text-lily-muted leading-relaxed max-w-lg">
                Kirim bunga, kirim perhatian. Buat hari seseorang menjadi lebih spesial dengan rangkaian bunga segar berdesain elegan dari Lily Florist.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-2">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={onShopNow}
                  icon={<ArrowRight className="w-4 h-4 text-lily-pink" />}
                  iconPosition="right"
                >
                  Shop Now
                </Button>
                <span className="text-xs font-medium text-lily-muted flex items-center gap-1.5">
                  <Sparkles className="w-3.5 h-3.5 text-lily-natural-green" />
                  Same-day delivery available until 15:00 WIB
                </span>
              </div>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-5 relative">
              <div className="relative rounded-3xl overflow-hidden shadow-elevated border-4 border-white aspect-[4/3] sm:aspect-[16/10] lg:aspect-[4/3]">
                <img
                  src="/images/products/blush-romance-01.jpg"
                  alt="Blush Romance Bouquet Promo"
                  className="w-full h-full object-cover object-center transform hover:scale-105 transition-transform duration-700 ease-out"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-lily-charcoal/40 to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-white text-xs font-medium">
                  Rangkaian Mawar Blush & Eucalyptus Segar
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
