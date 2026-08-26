import React, { useState } from 'react';
import { Heart, ShoppingBag, Star, Check } from 'lucide-react';
import { Product } from '../../types';
import { formatIDR } from '../../utils/currency';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { motion } from 'framer-motion';

interface ProductCardProps {
  product: Product;
  onNavigate: (slug: string) => void;
  className?: string;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  onNavigate,
  className = '',
}) => {
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();
  const [isAdded, setIsAdded] = useState(false);

  const isFavorite = isInWishlist(product.id);

  const handleQuickAdd = (e: React.MouseEvent) => {
    e.stopPropagation();
    addToCart(product, 'Medium', 1);
    setIsAdded(true);
    setTimeout(() => setIsAdded(false), 1500);
  };

  const handleToggleWishlist = (e: React.MouseEvent) => {
    e.stopPropagation();
    toggleWishlist(product.id, product.name);
  };

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ duration: 0.25, ease: "easeOut" }}
      onClick={() => onNavigate(product.slug)}
      className={`group relative flex flex-col bg-white rounded-3xl border border-lily-border/60 overflow-hidden shadow-soft hover:shadow-card transition-shadow duration-300 cursor-pointer ${className}`}
    >
      {/* Image Container with smooth zoom */}
      <div className="relative aspect-[4/5] w-full overflow-hidden bg-lily-cream/40">
        <img
          src={product.image}
          alt={`${product.name} — bouquet ${product.flowerType.toLowerCase()} ${product.colorTone.toLowerCase()}`}
          loading="lazy"
          className="w-full h-full object-cover object-center group-hover:scale-105 transition-transform duration-700 ease-out"
        />

        {/* Top Badges & Wishlist */}
        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between pointer-events-none z-10">
          {product.badge ? (
            <span className="pointer-events-auto text-[10px] sm:text-[11px] font-bold px-3 py-1 rounded-full bg-white/95 text-lily-charcoal backdrop-blur-md border border-lily-border/40 shadow-xs">
              {product.badge}
            </span>
          ) : <span />}

          <motion.button
            whileHover={{ scale: 1.15 }}
            whileTap={{ scale: 0.85 }}
            transition={{ type: "spring", stiffness: 400, damping: 17 }}
            onClick={handleToggleWishlist}
            aria-label={isFavorite ? 'Hapus dari wishlist' : 'Tambah ke wishlist'}
            className={`pointer-events-auto w-8 h-8 sm:w-9 sm:h-9 rounded-full flex items-center justify-center transition-colors shadow-xs backdrop-blur-md cursor-pointer ${
              isFavorite
                ? 'bg-rose-50 text-rose-500'
                : 'bg-white/90 text-lily-charcoal hover:bg-white hover:text-rose-500'
            }`}
          >
            <Heart className={`w-4 h-4 ${isFavorite ? 'fill-rose-500 text-rose-500' : ''}`} />
          </motion.button>
        </div>

        {/* Quick Add Overlay on Desktop */}
        <div className="absolute bottom-3 left-3 right-3 hidden md:flex items-center opacity-0 translate-y-2 group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 pointer-events-none z-10">
          <button
            onClick={handleQuickAdd}
            className={`pointer-events-auto w-full py-2.5 px-4 rounded-full text-xs font-semibold flex items-center justify-center gap-2 shadow-soft backdrop-blur-sm transition-all cursor-pointer ${
              isAdded
                ? 'bg-emerald-800 text-white'
                : 'bg-lily-charcoal/95 text-white hover:bg-lily-charcoal'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="w-3.5 h-3.5 text-lily-light-green" />
                <span>Added to Bag!</span>
              </>
            ) : (
              <>
                <ShoppingBag className="w-3.5 h-3.5 text-lily-pink" />
                <span>Quick Add</span>
              </>
            )}
          </button>
        </div>
      </div>

      {/* Content */}
      <div className="flex flex-col flex-1 p-4 sm:p-5 justify-between">
        <div>
          {/* Category & Rating */}
          <div className="flex items-center justify-between text-xs text-lily-muted mb-1.5">
            <span className="tracking-widest uppercase text-[9px] sm:text-[10px] font-bold text-lily-natural-green">
              {product.category}
            </span>
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span className="font-semibold text-lily-charcoal text-[11px]">{product.rating}</span>
              <span className="text-[10px] text-lily-muted">({product.reviewCount})</span>
            </div>
          </div>

          {/* Product Name */}
          <h3 className="font-serif text-base sm:text-lg text-lily-charcoal font-normal line-clamp-1 group-hover:text-lily-natural-green transition-colors">
            {product.name}
          </h3>

          <p className="text-xs text-lily-muted line-clamp-1 mt-1 font-light">
            {product.shortDescription}
          </p>
        </div>

        {/* Price & Mobile Quick Add */}
        <div className="flex items-center justify-between mt-4 pt-3 border-t border-lily-border/40">
          <div className="flex items-baseline gap-2">
            <span className="text-sm sm:text-base font-bold text-lily-charcoal">
              {formatIDR(product.price)}
            </span>
            {product.originalPrice && (
              <span className="text-xs text-lily-muted line-through">
                {formatIDR(product.originalPrice)}
              </span>
            )}
          </div>

          <motion.button
            whileTap={{ scale: 0.88 }}
            onClick={handleQuickAdd}
            aria-label="Tambah ke bag"
            className={`md:hidden w-8 h-8 rounded-full flex items-center justify-center transition-colors shadow-xs ${
              isAdded ? 'bg-emerald-800 text-white' : 'bg-lily-pink text-lily-charcoal hover:bg-lily-pink-dark'
            }`}
          >
            {isAdded ? <Check className="w-3.5 h-3.5" /> : <ShoppingBag className="w-4 h-4" />}
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};
