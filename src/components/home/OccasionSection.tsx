import React from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { CategoryCard } from '../product/CategoryCard';
import { categories } from '../../data/categories';
import { ArrowRight } from 'lucide-react';
import { motion } from 'framer-motion';
import { FadeInView } from '../ui/BotanicalDecorations';

interface OccasionSectionProps {
  onSelectOccasion: (name: string) => void;
  onViewAll: () => void;
}

export const OccasionSection: React.FC<OccasionSectionProps> = ({
  onSelectOccasion,
  onViewAll,
}) => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInView>
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <SectionHeading
              eyebrow="Special Moments"
              title="Find Flowers for Every Moment"
              subtitle="Temukan karangan bunga segar yang dirangkai khusus untuk merayakan setiap babak berharga dalam hidupmu."
              align="left"
            />

            <button
              onClick={onViewAll}
              className="inline-flex items-center gap-2 text-xs font-bold text-lily-charcoal hover:text-lily-natural-green transition-colors group cursor-pointer"
            >
              <span>Lihat Semua Kategori</span>
              <ArrowRight className="w-4 h-4 text-lily-natural-green group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </FadeInView>

        {/* 8 Categories Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
          {categories.map((cat, idx) => (
            <motion.div
              key={cat.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-40px" }}
              transition={{ duration: 0.5, delay: idx * 0.06, ease: "easeOut" }}
            >
              <CategoryCard
                category={cat}
                onClick={() => onSelectOccasion(cat.name)}
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
