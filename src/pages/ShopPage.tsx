import React, { useState, useMemo, useEffect } from 'react';
import { SeoHelmet } from '../components/ui/SeoHelmet';
import { ProductGrid } from '../components/product/ProductGrid';
import { products } from '../data/products';
import { OccasionType, FlowerType, ColorTone } from '../types';
import { useWishlist } from '../context/WishlistContext';
import { SlidersHorizontal, Search, RotateCcw, Heart, Sparkles, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ShopPageProps {
  onNavigate: (path: string) => void;
  initialCategory?: string | null;
  initialFilter?: string | null;
}

export const ShopPage: React.FC<ShopPageProps> = ({
  onNavigate,
  initialCategory,
  initialFilter,
}) => {
  const { wishlistIds } = useWishlist();

  // Filter states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<OccasionType | 'All'>(
    (initialCategory as OccasionType) || 'All'
  );
  const [selectedFlower, setSelectedFlower] = useState<FlowerType | 'All'>('All');
  const [selectedColor, setSelectedColor] = useState<ColorTone | 'All'>('All');
  const [priceBracket, setPriceBracket] = useState<'All' | 'under270' | '270to350' | 'above350'>('All');
  const [onlyWishlist, setOnlyWishlist] = useState<boolean>(initialFilter === 'wishlist');
  const [sortBy, setSortBy] = useState<'recommended' | 'bestseller' | 'price-asc' | 'price-desc' | 'rating'>('recommended');
  const [isMobileFilterOpen, setIsMobileFilterOpen] = useState(false);

  useEffect(() => {
    if (initialCategory) {
      setSelectedCategory(initialCategory as OccasionType);
    }
  }, [initialCategory]);

  useEffect(() => {
    if (initialFilter === 'wishlist') {
      setOnlyWishlist(true);
    }
  }, [initialFilter]);

  // Body scroll lock for mobile filter drawer
  useEffect(() => {
    if (isMobileFilterOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isMobileFilterOpen]);

  const categoriesList: (OccasionType | 'All')[] = [
    'All',
    'Birthday',
    'Romantic',
    'Anniversary',
    'Graduation',
    'Wedding',
    'Thank You',
    'Congratulations',
    'Sympathy',
  ];

  const flowerList: (FlowerType | 'All')[] = [
    'All',
    'Lily',
    'Rose',
    'Peony',
    'Tulip',
    'Hydrangea',
    'Carnation',
    'Orchid',
    'Mixed',
  ];

  const colorList: (ColorTone | 'All')[] = [
    'All',
    'Pink',
    'White',
    'Pastel',
    'Cream',
    'Peach',
    'Red',
  ];

  // Filtering logic
  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      // Search
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase().trim();
        const matches =
          p.name.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.flowerType.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q);
        if (!matches) return false;
      }

      // Category
      if (selectedCategory !== 'All' && p.category !== selectedCategory) {
        return false;
      }

      // Flower Type
      if (selectedFlower !== 'All' && p.flowerType !== selectedFlower) {
        return false;
      }

      // Color Tone
      if (selectedColor !== 'All' && p.colorTone !== selectedColor) {
        return false;
      }

      // Wishlist
      if (onlyWishlist && !wishlistIds.includes(p.id)) {
        return false;
      }

      // Price Bracket
      if (priceBracket === 'under270' && p.price >= 270000) return false;
      if (priceBracket === '270to350' && (p.price < 270000 || p.price > 350000)) return false;
      if (priceBracket === 'above350' && p.price <= 350000) return false;

      return true;
    }).sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price;
      if (sortBy === 'price-desc') return b.price - a.price;
      if (sortBy === 'bestseller') return (b.isBestSeller ? 1 : 0) - (a.isBestSeller ? 1 : 0);
      if (sortBy === 'rating') return b.rating - a.rating;
      return a.id - b.id; // default recommended
    });
  }, [
    searchQuery,
    selectedCategory,
    selectedFlower,
    selectedColor,
    priceBracket,
    onlyWishlist,
    sortBy,
    wishlistIds,
  ]);

  const activeFilterCount =
    (selectedCategory !== 'All' ? 1 : 0) +
    (selectedFlower !== 'All' ? 1 : 0) +
    (selectedColor !== 'All' ? 1 : 0) +
    (priceBracket !== 'All' ? 1 : 0) +
    (onlyWishlist ? 1 : 0) +
    (searchQuery.trim() ? 1 : 0);

  const handleResetFilters = () => {
    setSearchQuery('');
    setSelectedCategory('All');
    setSelectedFlower('All');
    setSelectedColor('All');
    setPriceBracket('All');
    setOnlyWishlist(false);
    setSortBy('recommended');
  };

  const filterSidebarContent = (
    <div className="space-y-6">
      {/* Wishlist quick toggle */}
      <div className="p-4 rounded-2xl bg-white border border-lily-border/80 shadow-xs">
        <label className="flex items-center justify-between cursor-pointer">
          <div className="flex items-center gap-2 text-xs font-bold text-lily-charcoal">
            <Heart className={`w-4 h-4 ${onlyWishlist ? 'fill-rose-500 text-rose-500' : 'text-lily-charcoal'}`} />
            <span>Wishlist Disimpan ({wishlistIds.length})</span>
          </div>
          <input
            type="checkbox"
            checked={onlyWishlist}
            onChange={(e) => setOnlyWishlist(e.target.checked)}
            className="w-4 h-4 rounded text-rose-500 accent-rose-500 cursor-pointer"
          />
        </label>
      </div>

      {/* Occasions */}
      <div className="space-y-2">
        <h4 className="text-xs font-bold uppercase tracking-wider text-lily-charcoal">
          Moments & Occasions
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {categoriesList.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                selectedCategory === cat
                  ? 'bg-lily-charcoal text-white shadow-xs font-semibold'
                  : 'bg-white text-lily-charcoal border border-lily-border hover:bg-lily-cream/60'
              }`}
            >
              {cat === 'All' ? 'Semua Momen' : cat}
            </button>
          ))}
        </div>
      </div>

      {/* Flower Types */}
      <div className="space-y-2">
        <h4 className="text-xs font-bold uppercase tracking-wider text-lily-charcoal">
          Jenis Bunga (Flower Types)
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {flowerList.map((f) => (
            <button
              key={f}
              onClick={() => setSelectedFlower(f)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                selectedFlower === f
                  ? 'bg-lily-charcoal text-white shadow-xs font-semibold'
                  : 'bg-white text-lily-charcoal border border-lily-border hover:bg-lily-cream/60'
              }`}
            >
              {f === 'All' ? 'Semua Bunga' : f}
            </button>
          ))}
        </div>
      </div>

      {/* Color Palette */}
      <div className="space-y-2">
        <h4 className="text-xs font-bold uppercase tracking-wider text-lily-charcoal">
          Palet Warna (Color Tones)
        </h4>
        <div className="flex flex-wrap gap-1.5">
          {colorList.map((c) => (
            <button
              key={c}
              onClick={() => setSelectedColor(c)}
              className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                selectedColor === c
                  ? 'bg-lily-charcoal text-white shadow-xs font-semibold'
                  : 'bg-white text-lily-charcoal border border-lily-border hover:bg-lily-cream/60'
              }`}
            >
              {c === 'All' ? 'Semua Warna' : c}
            </button>
          ))}
        </div>
      </div>

      {/* Price Range */}
      <div className="space-y-2">
        <h4 className="text-xs font-bold uppercase tracking-wider text-lily-charcoal">
          Find Your Price
        </h4>
        <div className="space-y-1 text-xs">
          {[
            { id: 'All', label: 'Semua Harga' },
            { id: 'under270', label: 'Di bawah Rp 270.000 (Petite)' },
            { id: '270to350', label: 'Rp 270.000 - Rp 350.000 (Signature)' },
            { id: 'above350', label: 'Di atas Rp 350.000 (Grand Luxury)' },
          ].map((item) => (
            <label
              key={item.id}
              className={`flex items-center gap-2 p-2 rounded-xl cursor-pointer transition-colors ${
                priceBracket === item.id ? 'bg-white font-bold text-lily-charcoal' : 'text-lily-muted hover:bg-white/50'
              }`}
            >
              <input
                type="radio"
                name="priceBracket"
                checked={priceBracket === item.id}
                onChange={() => setPriceBracket(item.id as any)}
                className="w-3.5 h-3.5 text-lily-charcoal accent-lily-charcoal cursor-pointer"
              />
              <span>{item.label}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Reset Filter Button */}
      {activeFilterCount > 0 && (
        <button
          onClick={handleResetFilters}
          className="w-full py-2.5 rounded-xl border border-lily-border text-xs font-bold text-lily-charcoal hover:bg-rose-50 hover:text-rose-600 transition-colors flex items-center justify-center gap-1.5 cursor-pointer bg-white"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Reset Semua Filter ({activeFilterCount})</span>
        </button>
      )}
    </div>
  );

  return (
    <div className="bg-lily-cream min-h-screen pb-24">
      <SeoHelmet
        title="Katalog Bunga & Bouquet Segar | Lily Florist Jakarta"
        description="Belanja karangan bunga segar, buket mawar, lily, peony, dan tulip dengan garansi kesegaran dan layanan pengiriman Same Day Delivery Jakarta."
        keywords="katalog bunga lily florist, buket bunga jakarta, toko bunga online senopati, beli bouquet murah fresh"
        canonicalPath="/shop"
      />

      {/* Hero / Header Banner */}
      <section className="bg-white border-b border-lily-border/60 py-10 md:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-lily-pink text-lily-charcoal text-xs font-bold uppercase tracking-wider">
              <Sparkles className="w-3.5 h-3.5 text-emerald-800" />
              <span>Full Flower Collection</span>
            </div>
            <h1 className="font-serif text-3xl sm:text-4xl md:text-5xl text-lily-charcoal font-normal">
              {onlyWishlist ? 'Koleksi Bunga Favoritmu' : 'Koleksi Bunga Segar Pilihan'}
            </h1>
            <p className="text-xs sm:text-sm text-lily-muted leading-relaxed font-light">
              Setiap tangkai dirangkai dengan teliti dan penuh kehangatan oleh artisan florist kami untuk menyampaikan cerita tulusmu.
            </p>
          </div>
        </div>
      </section>

      {/* Main Shop Body */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {/* Controls Toolbar (Search, Filter Trigger, Sort) */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4 p-4 rounded-3xl bg-white border border-lily-border/80 shadow-soft mb-8">
          {/* Search bar inside shop */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-lily-muted" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari nama bunga atau deskripsi..."
              className="w-full pl-10 pr-8 py-2.5 text-xs rounded-full border border-lily-border/80 bg-lily-cream/30 focus:outline-none focus:border-lily-charcoal focus:bg-white transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-0.5 rounded-full text-lily-muted hover:text-lily-charcoal cursor-pointer"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            )}
          </div>

          <div className="flex items-center gap-3">
            {/* Mobile Filter Button */}
            <button
              onClick={() => setIsMobileFilterOpen(true)}
              className="lg:hidden flex-1 sm:flex-none flex items-center justify-center gap-2 px-4 py-2.5 rounded-full bg-lily-cream border border-lily-border text-xs font-semibold text-lily-charcoal cursor-pointer"
            >
              <SlidersHorizontal className="w-4 h-4 text-lily-natural-green" />
              <span>Filter ({activeFilterCount})</span>
            </button>

            {/* Sort Dropdown */}
            <div className="relative flex items-center gap-2 text-xs">
              <span className="text-lily-muted hidden md:inline">Urutkan:</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as any)}
                className="px-3.5 py-2.5 rounded-full bg-white border border-lily-border text-lily-charcoal font-semibold focus:outline-none focus:border-lily-charcoal cursor-pointer"
              >
                <option value="recommended">Rekomendasi Terbaik</option>
                <option value="bestseller">Paling Populer</option>
                <option value="rating">Rating Tertinggi</option>
                <option value="price-asc">Harga: Rendah ke Tinggi</option>
                <option value="price-desc">Harga: Tinggi ke Rendah</option>
              </select>
            </div>
          </div>
        </div>

        {/* Active Filter Badges */}
        {activeFilterCount > 0 && (
          <div className="flex items-center flex-wrap gap-2 mb-6">
            <span className="text-xs text-lily-muted font-medium">Filter Aktif:</span>
            {selectedCategory !== 'All' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-lily-border text-xs font-semibold text-lily-charcoal">
                Momen: {selectedCategory}
                <button onClick={() => setSelectedCategory('All')} className="text-lily-muted hover:text-lily-charcoal"><X className="w-3 h-3" /></button>
              </span>
            )}
            {selectedFlower !== 'All' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-lily-border text-xs font-semibold text-lily-charcoal">
                Bunga: {selectedFlower}
                <button onClick={() => setSelectedFlower('All')} className="text-lily-muted hover:text-lily-charcoal"><X className="w-3 h-3" /></button>
              </span>
            )}
            {selectedColor !== 'All' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-lily-border text-xs font-semibold text-lily-charcoal">
                Warna: {selectedColor}
                <button onClick={() => setSelectedColor('All')} className="text-lily-muted hover:text-lily-charcoal"><X className="w-3 h-3" /></button>
              </span>
            )}
            {priceBracket !== 'All' && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white border border-lily-border text-xs font-semibold text-lily-charcoal">
                Harga Khusus
                <button onClick={() => setPriceBracket('All')} className="text-lily-muted hover:text-lily-charcoal"><X className="w-3 h-3" /></button>
              </span>
            )}
            {onlyWishlist && (
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-rose-50 border border-rose-200 text-xs font-semibold text-rose-600">
                Wishlist Saja
                <button onClick={() => setOnlyWishlist(false)} className="text-rose-400 hover:text-rose-600"><X className="w-3 h-3" /></button>
              </span>
            )}
            <button
              onClick={handleResetFilters}
              className="text-xs text-rose-600 hover:underline font-bold ml-1 cursor-pointer"
            >
              Hapus Semua
            </button>
          </div>
        )}

        {/* Layout Grid (Desktop Sidebar + Main Grid) */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Desktop Left Filter Sidebar */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24">
            <div className="p-6 rounded-3xl bg-lily-cream/60 border border-lily-border/80 space-y-6">
              <div className="flex items-center justify-between pb-3 border-b border-lily-border/60">
                <h3 className="font-serif text-lg font-bold text-lily-charcoal">
                  Filter Rangkaian
                </h3>
                <span className="text-xs font-semibold text-lily-natural-green">
                  {filteredProducts.length} Produk
                </span>
              </div>
              {filterSidebarContent}
            </div>
          </aside>

          {/* Right Product Grid */}
          <div className="lg:col-span-9">
            {filteredProducts.length > 0 ? (
              <ProductGrid
                products={filteredProducts}
                onNavigate={(slug) => onNavigate(`/product/${slug}`)}
                columns={3}
              />
            ) : (
              <div className="bg-white rounded-3xl p-12 text-center border border-lily-border shadow-soft flex flex-col items-center space-y-4">
                <div className="w-28 h-28 mx-auto">
                  <img src="/images/illustrations/empty-search.svg" alt="" className="w-full h-full object-contain" />
                </div>
                <div className="space-y-1">
                  <h3 className="font-serif text-2xl text-lily-charcoal font-normal">
                    {onlyWishlist ? 'Wishlist Kosong' : 'Tidak ada bunga yang cocok'}
                  </h3>
                  <p className="text-xs text-lily-muted max-w-md mx-auto font-light">
                    {onlyWishlist
                      ? 'Klik tombol hati pada rangkaian bunga yang Anda sukai untuk menyimpannya di sini.'
                      : 'Coba sesuaikan filter atau gunakan kata kunci pencarian yang lebih umum.'}
                  </p>
                </div>
                <button
                  onClick={handleResetFilters}
                  className="px-6 py-2.5 rounded-full bg-lily-charcoal text-white text-xs font-semibold hover:bg-lily-charcoal-dark transition-colors cursor-pointer shadow-soft"
                >
                  Tampilkan Semua Bunga
                </button>
              </div>
            )}
          </div>
        </div>
      </main>

      {/* Mobile Filter Bottom Sheet Drawer */}
      <AnimatePresence>
        {isMobileFilterOpen && (
          <div className="fixed inset-0 z-50 flex items-end lg:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMobileFilterOpen(false)}
              className="fixed inset-0 bg-lily-charcoal/60 backdrop-blur-xs cursor-pointer"
            />
            <motion.div
              initial={{ y: '100%' }}
              animate={{ y: 0 }}
              exit={{ y: '100%' }}
              transition={{ type: "spring", stiffness: 300, damping: 30 }}
              className="relative w-full max-h-[85vh] bg-lily-cream rounded-t-[2.5rem] shadow-elevated border-t border-lily-border flex flex-col overflow-hidden z-10"
            >
              <div className="flex items-center justify-between p-6 border-b border-lily-border/60 bg-white">
                <div className="flex items-center gap-2">
                  <SlidersHorizontal className="w-5 h-5 text-lily-natural-green" />
                  <h3 className="font-serif text-xl font-bold text-lily-charcoal">
                    Filter Bunga
                  </h3>
                </div>
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="p-2 rounded-full hover:bg-lily-cream text-lily-charcoal cursor-pointer"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="p-6 overflow-y-auto flex-1">
                {filterSidebarContent}
              </div>

              <div className="p-4 border-t border-lily-border/60 bg-white">
                <button
                  onClick={() => setIsMobileFilterOpen(false)}
                  className="w-full py-3.5 rounded-full bg-lily-charcoal text-white text-xs font-semibold hover:bg-lily-charcoal-dark transition-colors cursor-pointer"
                >
                  Tampilkan {filteredProducts.length} Hasil
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};
