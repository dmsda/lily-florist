import React from 'react';
import { Category } from '../../types';
import { ArrowUpRight } from 'lucide-react';
import { motion } from 'framer-motion';

interface CategoryCardProps {
  category: Category;
  onClick: () => void;
  className?: string;
}

export const CategoryCard: React.FC<CategoryCardProps> = ({
  category,
  onClick,
  className = '',
}) => {
  return (
    <motion.div
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2, ease: "easeOut" }}
      onClick={onClick}
      className={`group relative aspect-[4/5] rounded-3xl overflow-hidden cursor-pointer shadow-soft hover:shadow-card transition-shadow duration-300 ${className}`}
    >
      {/* Background Photo with smooth zoom */}
      <img
        src={category.image}
        alt={`Rangkaian bunga ${category.name} dari Lily Florist`}
        loading="lazy"
        className="w-full h-full object-cover object-center group-hover:scale-106 transition-transform duration-700 ease-out"
      />

      {/* Dark Botanical Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-lily-charcoal/85 via-lily-charcoal/30 to-transparent group-hover:from-lily-charcoal/95 transition-all duration-300" />

      {/* Top Floating Arrow Badge */}
      <div className="absolute top-3.5 right-3.5 w-8 h-8 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white opacity-0 group-hover:opacity-100 group-hover:scale-110 transition-all duration-300">
        <ArrowUpRight className="w-4 h-4" />
      </div>

      {/* Bottom Content */}
      <div className="absolute bottom-0 inset-x-0 p-5 text-white flex flex-col justify-end">
        <span className="text-[10px] sm:text-[11px] uppercase tracking-widest text-lily-pink font-semibold mb-1">
          {category.itemCount} Rangkaian
        </span>
        <h3 className="font-serif text-xl sm:text-2xl font-normal leading-snug group-hover:text-lily-pink transition-colors">
          {category.name}
        </h3>
        <p className="text-xs text-white/80 line-clamp-1 mt-1 font-light opacity-90">
          {category.description}
        </p>
      </div>
    </motion.div>
  );
};
