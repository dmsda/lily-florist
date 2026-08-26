import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Search, X, ArrowRight, Sparkles, TrendingUp, Gift, Clock } from 'lucide-react';
import { products } from '../../data/products';
import { formatIDR } from '../../utils/currency';
import { motion, AnimatePresence } from 'framer-motion';

interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (slug: string) => void;
  onExploreAll: () => void;
}

export const SearchModal: React.FC<SearchModalProps> = ({
  isOpen,
  onClose,
  onSelectProduct,
  onExploreAll,
}) => {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const inputRef = useRef<HTMLInputElement>(null);

  // Focus input and lock body scroll on open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
      const timer = setTimeout(() => {
        inputRef.current?.focus();
      }, 120);
      return () => clearTimeout(timer);
    } else {
      document.body.style.overflow = '';
      setQuery('');
      setSelectedCategory('All');
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isOpen) {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  // Filter products by query and active category chip
  const results = useMemo(() => {
    let list = products;

    if (selectedCategory !== 'All') {
      list = list.filter((p) => p.category === selectedCategory);
    }

    if (!query.trim()) {
      return selectedCategory !== 'All' ? list : [];
    }

    const q = query.toLowerCase().trim();
    return list.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.flowerType.toLowerCase().includes(q) ||
        p.colorTone.toLowerCase().includes(q) ||
        p.description.toLowerCase().includes(q) ||
        p.flowersIncluded.some((f) => f.toLowerCase().includes(q))
    );
  }, [query, selectedCategory]);

  // Curated trending bouquets for rich initial state
  const trendingBouquets = useMemo(() => {
    return products.filter((p) => p.isBestSeller || p.badge === 'Best Seller' || p.badge === 'Limited').slice(0, 4);
  }, []);

  const quickTags = [
    { label: 'Lily Pink', icon: '🌸' },
    { label: 'Blush Romance', icon: '🌹' },
    { label: 'Sarah Peony', icon: '🌺' },
    { label: 'Birthday', icon: '🎂' },
    { label: 'Anniversary', icon: '💍' },
    { label: 'White Rose', icon: '🕊️' },
    { label: 'Graduation', icon: '🎓' },
  ];

  const categoryChips: { label: string; value: string; emoji: string }[] = [
    { label: 'All Bouquets', value: 'All', emoji: '✨' },
    { label: 'Birthday', value: 'Birthday', emoji: '🎂' },
    { label: 'Romantic', value: 'Romantic', emoji: '💖' },
    { label: 'Anniversary', value: 'Anniversary', emoji: '🥂' },
    { label: 'Graduation', value: 'Graduation', emoji: '🎓' },
    { label: 'Wedding', value: 'Wedding', emoji: '👰' },
    { label: 'Sympathy', value: 'Sympathy', emoji: '🕊️' },
  ];

  const handleTagClick = (tagLabel: string) => {
    setQuery(tagLabel);
    inputRef.current?.focus();
  };

  const handleProductClick = (slug: string) => {
    onSelectProduct(slug);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-start justify-center p-4 sm:p-6 md:pt-16 lg:pt-20 overflow-y-auto">
          {/* Backdrop with rich frosted dark blur */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="fixed inset-0 bg-lily-charcoal/70 backdrop-blur-md cursor-pointer"
            aria-hidden="true"
          />

          {/* Main Search Modal Box */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Cari bunga dan rangkaian bouquet"
            initial={{ opacity: 0, scale: 0.95, y: -24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: -16 }}
            transition={{ type: 'spring', stiffness: 380, damping: 30 }}
            className="relative w-full max-w-3xl bg-white rounded-[2rem] shadow-2xl border border-lily-border overflow-hidden z-10 my-auto sm:my-0 flex flex-col max-h-[88vh]"
          >
            {/* Top Search Input Header */}
            <div className="p-5 sm:p-6 border-b border-lily-border/80 bg-white sticky top-0 z-20">
              <div className="relative flex items-center gap-3">
                <div className="w-10 h-10 rounded-2xl bg-lily-pink/40 flex items-center justify-center text-lily-charcoal shrink-0">
                  <Search className="w-5 h-5 text-lily-charcoal" />
                </div>

                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Cari nama bunga, momen, atau warna bouquet..."
                  className="w-full text-base sm:text-lg md:text-xl text-lily-charcoal placeholder:text-lily-muted/60 bg-transparent focus:outline-none font-serif tracking-tight"
                />

                {query && (
                  <button
                    onClick={() => setQuery('')}
                    className="p-2 rounded-full text-lily-muted hover:text-lily-charcoal hover:bg-lily-cream transition-colors cursor-pointer"
                    aria-label="Bersihkan pencarian"
                  >
                    <X className="w-4 h-4" />
                  </button>
                )}

                <button
                  onClick={onClose}
                  className="px-3.5 py-1.5 text-xs font-bold text-lily-muted hover:text-lily-charcoal rounded-full bg-lily-cream border border-lily-border/80 hover:border-lily-charcoal transition-all cursor-pointer flex items-center gap-1 shrink-0"
                  aria-label="Tutup pencarian"
                >
                  <span className="hidden sm:inline">Tutup</span>
                  <span className="text-[10px] bg-white px-1.5 py-0.5 rounded-md border border-lily-border shadow-2xs">ESC</span>
                </button>
              </div>

              {/* Category Filter Chips Bar */}
              <div className="flex items-center gap-2 mt-4 pt-3 border-t border-lily-border/50 overflow-x-auto no-scrollbar pb-1">
                {categoryChips.map((chip) => {
                  const isActive = selectedCategory === chip.value;
                  return (
                    <button
                      key={chip.value}
                      onClick={() => setSelectedCategory(chip.value)}
                      className={`px-3 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all flex items-center gap-1.5 cursor-pointer ${
                        isActive
                          ? 'bg-lily-charcoal text-white shadow-xs scale-102'
                          : 'bg-lily-cream/80 text-lily-charcoal/80 hover:bg-lily-pink/30 hover:text-lily-charcoal border border-lily-border/60'
                      }`}
                    >
                      <span>{chip.emoji}</span>
                      <span>{chip.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Modal Body Container with Smooth Scroll */}
            <div className="flex-1 overflow-y-auto p-5 sm:p-7 space-y-6 bg-lily-cream/25">
              {/* STATE 1: Rich Initial Exploration (When no query or category = All) */}
              {!query.trim() && selectedCategory === 'All' && (
                <div className="space-y-6">
                  {/* Popular Search Tags */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-lily-charcoal">
                        <TrendingUp className="w-3.5 h-3.5 text-rose-500" />
                        <span>Pencarian Populer Hari Ini</span>
                      </div>
                      <span className="text-[11px] text-lily-muted font-medium">Klik untuk mencari</span>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      {quickTags.map((tag) => (
                        <button
                          key={tag.label}
                          onClick={() => handleTagClick(tag.label)}
                          className="px-3.5 py-2 rounded-full text-xs sm:text-sm bg-white border border-lily-border/80 text-lily-charcoal hover:border-lily-charcoal hover:bg-lily-pink/40 hover:scale-102 transition-all cursor-pointer shadow-2xs flex items-center gap-1.5"
                        >
                          <span>{tag.icon}</span>
                          <span>{tag.label}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Trending Featured Bouquets Grid Preview */}
                  <div className="space-y-3 pt-2">
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-lily-charcoal">
                        <Sparkles className="w-3.5 h-3.5 text-lily-natural-green" />
                        <span>Rekomendasi Bunga Pilihan</span>
                      </div>
                      <button
                        onClick={() => {
                          onExploreAll();
                          onClose();
                        }}
                        className="text-xs font-bold text-lily-natural-green hover:text-emerald-800 transition-colors flex items-center gap-1 cursor-pointer"
                      >
                        <span>Lihat Semua</span>
                        <ArrowRight className="w-3 h-3" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {trendingBouquets.map((product) => (
                        <div
                          key={product.id}
                          onClick={() => handleProductClick(product.slug)}
                          className="flex items-center gap-3.5 p-3 rounded-2xl bg-white border border-lily-border/80 hover:border-lily-charcoal hover:shadow-soft transition-all duration-200 cursor-pointer group"
                        >
                          <div className="relative w-16 h-18 rounded-xl overflow-hidden shrink-0 bg-lily-cream/40">
                            <img
                              src={product.image}
                              alt={product.name}
                              className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                            />
                            {product.badge && (
                              <span className="absolute bottom-1 left-1 text-[9px] font-bold px-1.5 py-0.5 rounded bg-lily-charcoal/90 text-white leading-none">
                                {product.badge}
                              </span>
                            )}
                          </div>

                          <div className="flex-1 min-w-0">
                            <span className="text-[10px] uppercase font-bold tracking-widest text-lily-natural-green">
                              {product.category}
                            </span>
                            <h4 className="font-serif text-sm sm:text-base font-semibold text-lily-charcoal truncate group-hover:text-lily-natural-green transition-colors">
                              {product.name}
                            </h4>
                            <div className="flex items-center justify-between mt-1">
                              <span className="text-xs sm:text-sm font-bold text-lily-charcoal">
                                {formatIDR(product.price)}
                              </span>
                              <span className="text-[11px] font-semibold text-lily-muted group-hover:text-lily-charcoal group-hover:translate-x-0.5 transition-all">
                                Lihat →
                              </span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              )}

              {/* STATE 2: Active Search Results List */}
              {(query.trim() || selectedCategory !== 'All') && results.length > 0 && (
                <div className="space-y-3">
                  <div className="flex items-center justify-between pb-2 border-b border-lily-border/60 text-xs text-lily-muted font-medium">
                    <span>
                      Ditemukan <strong className="text-lily-charcoal font-bold">{results.length}</strong> rangkaian bunga
                      {query && <span> untuk "{query}"</span>}
                      {selectedCategory !== 'All' && <span> kategori {selectedCategory}</span>}
                    </span>
                    <button
                      onClick={() => {
                        setQuery('');
                        setSelectedCategory('All');
                      }}
                      className="text-xs text-rose-500 hover:underline cursor-pointer font-semibold"
                    >
                      Reset
                    </button>
                  </div>

                  <div className="space-y-2.5">
                    {results.map((product) => (
                      <motion.div
                        key={product.id}
                        initial={{ opacity: 0, y: 8 }}
                        animate={{ opacity: 1, y: 0 }}
                        onClick={() => handleProductClick(product.slug)}
                        className="flex items-center gap-4 p-3.5 rounded-2xl bg-white border border-lily-border/70 hover:border-lily-charcoal hover:shadow-card transition-all duration-200 cursor-pointer group"
                      >
                        <div className="relative w-18 h-20 sm:w-20 sm:h-22 rounded-xl overflow-hidden shrink-0 bg-lily-cream/40">
                          <img
                            src={product.image}
                            alt={product.name}
                            className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
                          />
                          {product.badge && (
                            <span className="absolute top-1.5 left-1.5 text-[9px] font-bold px-2 py-0.5 rounded-full bg-lily-pink text-lily-charcoal">
                              {product.badge}
                            </span>
                          )}
                        </div>

                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2">
                            <span className="text-[10px] font-bold uppercase tracking-wider text-lily-natural-green">
                              {product.category} • {product.flowerType}
                            </span>
                          </div>

                          <h4 className="font-serif text-base sm:text-lg font-semibold text-lily-charcoal truncate group-hover:text-lily-natural-green transition-colors mt-0.5">
                            {product.name}
                          </h4>

                          <p className="text-xs text-lily-muted line-clamp-1 mt-0.5 font-light">
                            {product.shortDescription}
                          </p>

                          <div className="flex items-center gap-2.5 mt-2">
                            <span className="text-sm sm:text-base font-bold text-lily-charcoal">
                              {formatIDR(product.price)}
                            </span>
                            {product.originalPrice && (
                              <span className="text-xs text-lily-muted line-through">
                                {formatIDR(product.originalPrice)}
                              </span>
                            )}
                          </div>
                        </div>

                        <div className="shrink-0 pl-2">
                          <div className="w-9 h-9 rounded-full bg-lily-cream group-hover:bg-lily-charcoal group-hover:text-white flex items-center justify-center transition-colors text-lily-charcoal">
                            <ArrowRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              )}

              {/* STATE 3: Empty Search Result State */}
              {(query.trim() || selectedCategory !== 'All') && results.length === 0 && (
                <div className="py-10 sm:py-14 px-4 text-center flex flex-col items-center space-y-4">
                  <div className="w-28 h-28 mx-auto">
                    <img src="/images/illustrations/empty-search.svg" alt="" className="w-full h-full object-contain" />
                  </div>
                  <div className="space-y-1.5 max-w-md">
                    <h3 className="font-serif text-2xl text-lily-charcoal font-normal">
                      Bunga tidak ditemukan
                    </h3>
                    <p className="text-xs sm:text-sm text-lily-muted leading-relaxed font-light">
                      Kami tidak menemukan rangkaian yang cocok dengan kata kunci "{query}". Coba cari jenis bunga seperti <em>Rose</em>, <em>Lily</em>, atau pilih momen <em>Birthday</em>.
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-2 justify-center pt-2">
                    {['Lily', 'Rose', 'Peony', 'Birthday', 'Romantic'].map((tag) => (
                      <button
                        key={tag}
                        onClick={() => handleTagClick(tag)}
                        className="px-4 py-2 rounded-full text-xs font-semibold bg-white border border-lily-border text-lily-charcoal hover:bg-lily-pink/40 transition-colors cursor-pointer"
                      >
                        Cari "{tag}"
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => {
                      onExploreAll();
                      onClose();
                    }}
                    className="mt-4 px-7 py-3 rounded-full bg-lily-charcoal text-white text-xs font-semibold hover:bg-lily-charcoal-dark transition-all cursor-pointer shadow-soft"
                  >
                    Jelajahi Semua Katalog Bunga
                  </button>
                </div>
              )}
            </div>

            {/* Bottom Footer Helper Bar */}
            <div className="px-6 py-3.5 bg-white border-t border-lily-border/80 flex flex-col sm:flex-row items-center justify-between gap-2 text-[11px] text-lily-muted">
              <div className="flex items-center gap-4">
                <span className="flex items-center gap-1">
                  <Clock className="w-3.5 h-3.5 text-lily-natural-green" />
                  Same-day Delivery Jabodetabek
                </span>
                <span className="hidden sm:inline text-lily-border">•</span>
                <span className="hidden sm:flex items-center gap-1">
                  <Gift className="w-3.5 h-3.5 text-lily-pink-dark" />
                  Free Greeting Card
                </span>
              </div>

              <div className="flex items-center gap-2 font-medium">
                <span className="bg-lily-cream px-2 py-0.5 rounded border border-lily-border text-[10px]">↵ Enter</span>
                <span>untuk memilih produk</span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};

export default SearchModal;
