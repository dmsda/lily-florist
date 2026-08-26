import React from 'react';
import { Sparkles, Palette, Flower2, Heart } from 'lucide-react';
import { Button } from '../ui/Button';

interface CustomBouquetSectionProps {
  onOpenCustomBuilder: () => void;
}

export const CustomBouquetSection: React.FC<CustomBouquetSectionProps> = ({
  onOpenCustomBuilder,
}) => {
  return (
    <section id="custom-bouquet" className="py-16 md:py-24 bg-white border-y border-lily-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="relative rounded-[2.5rem] bg-lily-cream border border-lily-border overflow-hidden p-8 sm:p-12 lg:p-16 shadow-soft">
          {/* Subtle background flourishes */}
          <div className="absolute top-0 right-0 w-96 h-96 bg-lily-pink/30 rounded-full blur-3xl pointer-events-none" />
          <div className="absolute bottom-0 left-0 w-96 h-96 bg-lily-light-green/20 rounded-full blur-3xl pointer-events-none" />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center relative z-10">
            {/* Left Content */}
            <div className="lg:col-span-7 space-y-6 text-left">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-lily-pink text-lily-charcoal text-xs font-bold uppercase tracking-wider">
                <Sparkles className="w-3.5 h-3.5 text-lily-natural-green fill-lily-natural-green" />
                <span>Bespoke Floral Studio</span>
              </div>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-lily-charcoal leading-tight font-normal">
                Want Something More Personal?
              </h2>

              <p className="text-sm sm:text-base md:text-lg text-lily-muted leading-relaxed max-w-lg font-light">
                Buat rangkaian bunga yang lebih personal sesuai cerita, warna, dan momen spesialmu. Pilih jenis bunga, palet nuansa, hingga pita satin yang pas di hati.
              </p>

              {/* 3 mini feature points */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="flex items-center gap-2 text-xs font-medium text-lily-charcoal bg-white/80 p-3 rounded-2xl border border-lily-border/60">
                  <Flower2 className="w-4 h-4 text-lily-natural-green shrink-0" />
                  <span>Pilih Bunga Favorit</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-lily-charcoal bg-white/80 p-3 rounded-2xl border border-lily-border/60">
                  <Palette className="w-4 h-4 text-rose-400 shrink-0" />
                  <span>Kombinasi Warna</span>
                </div>
                <div className="flex items-center gap-2 text-xs font-medium text-lily-charcoal bg-white/80 p-3 rounded-2xl border border-lily-border/60">
                  <Heart className="w-4 h-4 text-lily-natural-green shrink-0" />
                  <span>Kartu Tulisan Tangan</span>
                </div>
              </div>

              <div className="pt-2">
                <Button
                  variant="primary"
                  size="lg"
                  onClick={onOpenCustomBuilder}
                  icon={<Sparkles className="w-4 h-4 text-lily-pink" />}
                  iconPosition="left"
                >
                  Create My Bouquet
                </Button>
              </div>
            </div>

            {/* Right Interactive Visual Collage */}
            <div className="lg:col-span-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-4">
                  <img
                    src="/images/products/sweet-peony-01.jpg"
                    alt="Peony Crafting"
                    className="w-full h-44 rounded-3xl object-cover border-4 border-white shadow-soft"
                  />
                  <img
                    src="/images/products/white-serenity-01.jpg"
                    alt="White Rose Composition"
                    className="w-full h-32 rounded-3xl object-cover border-4 border-white shadow-soft"
                  />
                </div>
                <div className="space-y-4 pt-6">
                  <img
                    src="/images/products/pastel-garden-01.jpg"
                    alt="Pastel Botanical Mix"
                    className="w-full h-32 rounded-3xl object-cover border-4 border-white shadow-soft"
                  />
                  <img
                    src="/images/products/lily-pink-bouquet-01.jpg"
                    alt="Lily Pink Bouquet Detail"
                    className="w-full h-44 rounded-3xl object-cover border-4 border-white shadow-soft"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
