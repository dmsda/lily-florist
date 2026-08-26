import React, { useState } from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { ProductGrid } from '../product/ProductGrid';
import { products } from '../../data/products';
import { OccasionType } from '../../types';
import { ArrowRight } from 'lucide-react';
import { Button } from '../ui/Button';
import { motion, AnimatePresence } from 'framer-motion';
import { FadeInView } from '../ui/BotanicalDecorations';

interface BestSellersSectionProps {
  onNavigateProduct: (slug: string) => void;
  onViewAllShop: () => void;
}

export const BestSellersSection: React.FC<BestSellersSectionProps> = ({
  onNavigateProduct,
  onViewAllShop,
}) => {
  const [activeTab, setActiveTab] = useState<OccasionType | 'All'>('All');

  const tabs: (OccasionType | 'All')[] = ['All', 'Birthday', 'Romantic', 'Anniversary', 'Wedding'];

  const filteredProducts = activeTab === 'All'
    ? products.slice(0, 12)
    : products.filter((p) => p.category === activeTab).slice(0, 12);

  return (
    <section className="py-16 md:py-24 bg-lily-cream/40">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInView>
          <SectionHeading
            eyebrow="Customer Favorites"
            title="Our Best Sellers"
            subtitle="Rangkaian favorit pelanggan Lily Florist yang dirangkai segar setiap hari oleh artisan florist."
            align="center"
            className="mb-8"
          />
        </FadeInView>

        {/* Filter Tabs with animated pill */}
        <div className="flex items-center justify-center gap-2 overflow-x-auto no-scrollbar pb-3 mb-10">
          {tabs.map((tab) => {
            const isActive = activeTab === tab;
            return (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-5 py-2 rounded-full text-xs md:text-sm font-semibold transition-colors cursor-pointer shrink-0 ${
                  isActive ? 'text-white' : 'text-lily-charcoal hover:text-lily-natural-green bg-white/60 border border-lily-border/60'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeTabBadge"
                    className="absolute inset-0 bg-lily-charcoal rounded-full shadow-soft"
                    transition={{ type: "spring", stiffness: 400, damping: 30 }}
                  />
                )}
                <span className="relative z-10">{tab === 'All' ? 'Semua Favorit' : tab}</span>
              </button>
            );
          })}
        </div>

        {/* Product Grid with AnimatePresence key */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeTab}
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.3 }}
          >
            <ProductGrid
              products={filteredProducts}
              onNavigate={onNavigateProduct}
              columns={4}
            />
          </motion.div>
        </AnimatePresence>

        {/* Bottom CTA */}
        <div className="mt-14 text-center">
          <Button
            variant="primary"
            size="lg"
            onClick={onViewAllShop}
            icon={<ArrowRight className="w-4 h-4 text-lily-pink" />}
            iconPosition="right"
          >
            Explore All Flowers ({products.length})
          </Button>
        </div>
      </div>
    </section>
  );
};
