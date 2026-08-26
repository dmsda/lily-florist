import React from 'react';
import { SectionHeading } from '../ui/SectionHeading';
import { featuredCollections } from '../../data/categories';
import { OccasionType } from '../../types';
import { ArrowRight, Sparkles } from 'lucide-react';
import { motion } from 'framer-motion';
import { FadeInView } from '../ui/BotanicalDecorations';

interface FeaturedCollectionsProps {
  onSelectCollection: (occasion: OccasionType) => void;
}

export const FeaturedCollections: React.FC<FeaturedCollectionsProps> = ({
  onSelectCollection,
}) => {
  return (
    <section className="py-16 md:py-24 bg-lily-cream">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <FadeInView>
          <SectionHeading
            eyebrow="Editorial Selection"
            title="Made For Your Special Moments"
            subtitle="Koleksi kurasi musiman yang dirancang secara artistik untuk merayakan setiap babak kehidupan."
            align="center"
            className="mb-12"
          />
        </FadeInView>

        {/* Asymmetrical Editorial Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8">
          {/* Item 1: Large Featured (Romantic) */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            onClick={() => onSelectCollection(featuredCollections[0].linkOccasion)}
            className="lg:col-span-7 group relative rounded-3xl overflow-hidden cursor-pointer shadow-soft hover:shadow-card transition-shadow duration-300 min-h-[380px] lg:min-h-[460px] flex flex-col justify-end p-8 bg-lily-charcoal text-white"
          >
            <img
              src={featuredCollections[0].image}
              alt={featuredCollections[0].name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-lily-charcoal/90 via-lily-charcoal/40 to-transparent" />

            <div className="relative z-10 space-y-2 max-w-md">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lily-pink text-lily-charcoal text-[11px] font-bold uppercase tracking-wider">
                <Sparkles className="w-3 h-3 text-lily-natural-green fill-lily-natural-green" />
                {featuredCollections[0].tag}
              </span>
              <h3 className="font-serif text-2xl md:text-3xl lg:text-4xl font-normal leading-snug">
                {featuredCollections[0].name}
              </h3>
              <p className="text-xs md:text-sm text-white/80 line-clamp-2 font-light">
                {featuredCollections[0].description}
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-lily-pink group-hover:translate-x-1 transition-transform">
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </motion.div>

          {/* Item 2: Medium (Wedding) */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            onClick={() => onSelectCollection(featuredCollections[2].linkOccasion)}
            className="lg:col-span-5 group relative rounded-3xl overflow-hidden cursor-pointer shadow-soft hover:shadow-card transition-shadow duration-300 min-h-[340px] lg:min-h-[460px] flex flex-col justify-end p-8 bg-lily-charcoal text-white"
          >
            <img
              src={featuredCollections[2].image}
              alt={featuredCollections[2].name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-lily-charcoal/90 via-lily-charcoal/40 to-transparent" />

            <div className="relative z-10 space-y-2">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/90 text-lily-charcoal text-[11px] font-bold uppercase tracking-wider">
                {featuredCollections[2].tag}
              </span>
              <h3 className="font-serif text-2xl md:text-3xl font-normal leading-snug">
                {featuredCollections[2].name}
              </h3>
              <p className="text-xs text-white/80 line-clamp-2 font-light">
                {featuredCollections[2].description}
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-white group-hover:translate-x-1 transition-transform">
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </motion.div>

          {/* Item 3: Birthday */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            onClick={() => onSelectCollection(featuredCollections[1].linkOccasion)}
            className="lg:col-span-6 group relative rounded-3xl overflow-hidden cursor-pointer shadow-soft hover:shadow-card transition-shadow duration-300 min-h-[300px] flex flex-col justify-end p-8 bg-lily-charcoal text-white"
          >
            <img
              src={featuredCollections[1].image}
              alt={featuredCollections[1].name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-lily-charcoal/90 via-lily-charcoal/40 to-transparent" />

            <div className="relative z-10 space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-lily-pink">
                {featuredCollections[1].tag}
              </span>
              <h3 className="font-serif text-2xl font-normal">
                {featuredCollections[1].name}
              </h3>
              <p className="text-xs text-white/80 line-clamp-2 font-light">
                {featuredCollections[1].description}
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-lily-pink group-hover:translate-x-1 transition-transform">
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </motion.div>

          {/* Item 4: Celebration */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.25 }}
            onClick={() => onSelectCollection(featuredCollections[3].linkOccasion)}
            className="lg:col-span-6 group relative rounded-3xl overflow-hidden cursor-pointer shadow-soft hover:shadow-card transition-shadow duration-300 min-h-[300px] flex flex-col justify-end p-8 bg-lily-charcoal text-white"
          >
            <img
              src={featuredCollections[3].image}
              alt={featuredCollections[3].name}
              className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-lily-charcoal/90 via-lily-charcoal/40 to-transparent" />

            <div className="relative z-10 space-y-1.5">
              <span className="text-[11px] font-bold uppercase tracking-wider text-lily-light-green">
                {featuredCollections[3].tag}
              </span>
              <h3 className="font-serif text-2xl font-normal">
                {featuredCollections[3].name}
              </h3>
              <p className="text-xs text-white/80 line-clamp-2 font-light">
                {featuredCollections[3].description}
              </p>
              <div className="pt-2 flex items-center gap-2 text-xs font-semibold text-lily-light-green group-hover:translate-x-1 transition-transform">
                <span>Explore Collection</span>
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
