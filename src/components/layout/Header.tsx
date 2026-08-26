import React, { useState, useEffect } from 'react';
import { 
  Flower2, 
  Search, 
  Heart, 
  ShoppingBag, 
  Menu, 
  X, 
  Sparkles, 
  Home, 
  ShoppingBasket, 
  Palette, 
  Truck, 
  Info, 
  Phone,
  ChevronRight
} from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import { motion, AnimatePresence } from 'framer-motion';

interface HeaderProps {
  currentPath: string;
  onNavigate: (path: string) => void;
  onOpenSearch: () => void;
}

export const Header: React.FC<HeaderProps> = ({
  currentPath,
  onNavigate,
  onOpenSearch,
}) => {
  const { cartCount, setIsCartOpen } = useCart();
  const { wishlistIds } = useWishlist();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Scroll detection
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 15);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Lock body scroll when mobile menu is open & handle Escape key
  useEffect(() => {
    if (isMobileMenuOpen) {
      document.body.style.overflow = 'hidden';
      const handleKeyDown = (e: KeyboardEvent) => {
        if (e.key === 'Escape') {
          setIsMobileMenuOpen(false);
        }
      };
      window.addEventListener('keydown', handleKeyDown);
      return () => {
        window.removeEventListener('keydown', handleKeyDown);
        document.body.style.overflow = '';
      };
    } else {
      document.body.style.overflow = '';
    }
  }, [isMobileMenuOpen]);

  const navLinks = [
    { label: 'Home', path: '/', icon: <Home className="w-4 h-4" /> },
    { label: 'Shop All', path: '/shop', icon: <ShoppingBasket className="w-4 h-4" /> },
    { label: 'Custom Bouquet', path: '/#custom-bouquet', icon: <Palette className="w-4 h-4" /> },
    { label: 'How to Order', path: '/how-to-order', icon: <Truck className="w-4 h-4" /> },
    { label: 'About Us', path: '/about', icon: <Info className="w-4 h-4" /> },
    { label: 'Contact', path: '/contact', icon: <Phone className="w-4 h-4" /> },
  ];

  const handleNavClick = (path: string) => {
    onNavigate(path);
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      <header
        className={`sticky top-0 z-30 transition-all duration-300 ${
          isScrolled
            ? 'bg-white/95 backdrop-blur-md border-b border-lily-border/80 shadow-soft py-2.5 sm:py-3'
            : 'bg-lily-cream border-b border-lily-border/40 py-3 sm:py-4'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between gap-4">
            
            {/* Left: Mobile Menu Hamburger & Brand Logo */}
            <div className="flex items-center gap-3 sm:gap-4">
              {/* Mobile Hamburger Button */}
              <button
                onClick={() => setIsMobileMenuOpen(true)}
                className="lg:hidden w-10 h-10 rounded-full flex items-center justify-center text-lily-charcoal bg-white/80 hover:bg-white border border-lily-border/80 shadow-2xs transition-colors cursor-pointer"
                aria-label="Buka Menu Navigasi"
              >
                <Menu className="w-5 h-5" />
              </button>

              {/* Brand Logo */}
              <button
                onClick={() => onNavigate('/')}
                className="flex items-center gap-2.5 group text-left cursor-pointer select-none"
              >
                <motion.div
                  whileHover={{ rotate: 12, scale: 1.05 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 15 }}
                  className="w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-lily-pink flex items-center justify-center text-lily-charcoal shadow-xs shrink-0"
                >
                  <Flower2 className="w-5 h-5 text-lily-charcoal" />
                </motion.div>
                <div className="flex flex-col">
                  <span className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-lily-charcoal leading-none">
                    Lily Florist
                  </span>
                  <span className="text-[9px] sm:text-[10px] tracking-widest text-lily-muted uppercase font-sans mt-0.5 hidden sm:block">
                    Flowers That Speak
                  </span>
                </div>
              </button>
            </div>

            {/* Center: Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-6 xl:gap-8 text-xs font-semibold tracking-wide">
              {navLinks.map((link) => {
                const isActive =
                  currentPath === link.path ||
                  (link.path !== '/' && currentPath.startsWith(link.path));
                return (
                  <button
                    key={link.path}
                    onClick={() => onNavigate(link.path)}
                    className={`relative py-1.5 transition-colors cursor-pointer group ${
                      isActive
                        ? 'text-lily-charcoal font-bold'
                        : 'text-lily-charcoal/70 hover:text-lily-charcoal'
                    }`}
                  >
                    <span>{link.label}</span>
                    {isActive && (
                      <motion.span
                        layoutId="activeNavIndicator"
                        className="absolute -bottom-1 left-0 right-0 h-[2px] bg-lily-charcoal rounded-full"
                        transition={{ type: 'spring', stiffness: 380, damping: 30 }}
                      />
                    )}
                    {!isActive && (
                      <span className="absolute -bottom-1 left-0 right-0 h-[2px] bg-lily-pink rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Right: Actions (Search, Wishlist, Cart) */}
            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              {/* Search Pill Trigger */}
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.96 }}
                onClick={onOpenSearch}
                className="flex items-center gap-2 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-white border border-lily-border/80 text-lily-charcoal hover:border-lily-charcoal transition-all shadow-2xs cursor-pointer group"
                aria-label="Cari Bunga (Cmd+K)"
              >
                <Search className="w-4 h-4 text-lily-charcoal group-hover:text-lily-natural-green transition-colors" />
                <span className="text-xs font-medium text-lily-muted hidden md:inline group-hover:text-lily-charcoal transition-colors">
                  Cari Bunga...
                </span>
                <kbd className="hidden lg:inline-flex items-center px-1.5 py-0.5 text-[10px] font-semibold text-lily-muted bg-lily-cream rounded border border-lily-border/60 leading-none">
                  ⌘K
                </kbd>
              </motion.button>

              {/* Wishlist Link Button */}
              <motion.button
                whileHover={{ scale: 1.06 }}
                whileTap={{ scale: 0.94 }}
                onClick={() => onNavigate('/shop?filter=wishlist')}
                className="relative w-9 h-9 sm:w-10 sm:h-10 rounded-full bg-white border border-lily-border/80 text-lily-charcoal hover:border-lily-charcoal transition-all shadow-2xs flex items-center justify-center cursor-pointer"
                aria-label="Lihat Wishlist"
              >
                <Heart
                  className={`w-4 h-4 ${
                    wishlistIds.length > 0 ? 'fill-rose-500 text-rose-500' : 'text-lily-charcoal'
                  }`}
                />
                <AnimatePresence>
                  {wishlistIds.length > 0 && (
                    <motion.span
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                      className="absolute -top-1 -right-1 w-4 h-4 bg-rose-500 text-white rounded-full text-[10px] font-bold flex items-center justify-center shadow-xs"
                    >
                      {wishlistIds.length}
                    </motion.span>
                  )}
                </AnimatePresence>
              </motion.button>

              {/* Cart Drawer Trigger Button */}
              <motion.button
                whileHover={{ scale: 1.04 }}
                whileTap={{ scale: 0.96 }}
                onClick={() => setIsCartOpen(true)}
                className="relative flex items-center gap-2 px-3 sm:px-3.5 py-1.5 sm:py-2 rounded-full bg-lily-charcoal text-white hover:bg-lily-charcoal-dark transition-all shadow-soft cursor-pointer"
                aria-label="Buka Keranjang Bunga"
              >
                <ShoppingBag className="w-4 h-4 text-lily-pink" />
                <span className="text-xs font-bold hidden sm:inline">Bag</span>
                <AnimatePresence mode="wait">
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.7, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    className="w-5 h-5 rounded-full bg-lily-pink text-lily-charcoal text-[10px] font-bold flex items-center justify-center leading-none"
                  >
                    {cartCount}
                  </motion.span>
                </AnimatePresence>
              </motion.button>
            </div>

          </div>
        </div>
      </header>

      {/* Full-Screen Mobile Drawer Menu (Outside header container for clean stacking) */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <div className="fixed inset-0 z-50 lg:hidden flex">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setIsMobileMenuOpen(false)}
              className="fixed inset-0 bg-lily-charcoal/60 backdrop-blur-sm cursor-pointer"
              aria-hidden="true"
            />

            {/* Slide Drawer Panel */}
            <motion.div
              role="dialog"
              aria-modal="true"
              aria-label="Menu Navigasi Mobile"
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="relative w-full max-w-xs sm:max-w-sm bg-lily-cream border-r border-lily-border shadow-2xl h-full flex flex-col justify-between overflow-y-auto z-10"
            >
              {/* Drawer Top Header */}
              <div className="p-5 border-b border-lily-border/80 bg-white flex items-center justify-between sticky top-0 z-20">
                <div className="flex items-center gap-2.5">
                  <div className="w-9 h-9 rounded-full bg-lily-pink flex items-center justify-center">
                    <Flower2 className="w-5 h-5 text-lily-charcoal" />
                  </div>
                  <div className="flex flex-col">
                    <span className="font-serif text-lg font-bold text-lily-charcoal leading-none">
                      Lily Florist
                    </span>
                    <span className="text-[9px] tracking-widest text-lily-muted uppercase font-sans mt-0.5">
                      Boutique Florist
                    </span>
                  </div>
                </div>

                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="w-9 h-9 rounded-full bg-lily-cream hover:bg-lily-pink/40 text-lily-charcoal flex items-center justify-center border border-lily-border transition-colors cursor-pointer"
                  aria-label="Tutup menu navigasi"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Navigation Items List */}
              <div className="p-5 space-y-2 flex-1">
                <div className="text-[10px] font-bold uppercase tracking-widest text-lily-muted px-3 pb-1">
                  Menu Utama
                </div>

                {navLinks.map((link, idx) => {
                  const isActive =
                    currentPath === link.path ||
                    (link.path !== '/' && currentPath.startsWith(link.path));
                  return (
                    <motion.button
                      key={link.path}
                      initial={{ opacity: 0, x: -16 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 }}
                      onClick={() => handleNavClick(link.path)}
                      className={`w-full flex items-center justify-between p-3.5 rounded-2xl text-sm font-semibold transition-all text-left cursor-pointer ${
                        isActive
                          ? 'bg-lily-charcoal text-white shadow-soft font-bold'
                          : 'text-lily-charcoal hover:bg-white bg-white/50 border border-lily-border/60'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <span className={isActive ? 'text-lily-pink' : 'text-lily-natural-green'}>
                          {link.icon}
                        </span>
                        <span>{link.label}</span>
                      </div>
                      <ChevronRight
                        className={`w-4 h-4 transition-transform ${
                          isActive ? 'text-lily-pink' : 'text-lily-muted'
                        }`}
                      />
                    </motion.button>
                  );
                })}

                {/* Quick Wishlist in Drawer */}
                <button
                  onClick={() => handleNavClick('/shop?filter=wishlist')}
                  className="w-full flex items-center justify-between p-3.5 rounded-2xl text-sm font-semibold bg-rose-50/80 border border-rose-200/80 text-rose-700 hover:bg-rose-100 transition-colors text-left cursor-pointer mt-2"
                >
                  <div className="flex items-center gap-3">
                    <Heart className="w-4 h-4 fill-rose-500 text-rose-500" />
                    <span>Wishlist Bunga Favorit</span>
                  </div>
                  <span className="text-xs bg-rose-200/80 text-rose-800 font-bold px-2 py-0.5 rounded-full">
                    {wishlistIds.length}
                  </span>
                </button>
              </div>

              {/* Drawer Bottom Info */}
              <div className="p-5 border-t border-lily-border/80 bg-white/80 space-y-3">
                <div className="p-3.5 rounded-2xl bg-lily-cream border border-lily-border text-xs space-y-1">
                  <div className="flex items-center gap-1.5 font-bold text-lily-charcoal">
                    <Sparkles className="w-3.5 h-3.5 text-lily-natural-green" />
                    <span>Same Day Delivery</span>
                  </div>
                  <p className="text-lily-muted text-[11px] leading-relaxed">
                    Pesan sebelum 15.00 WIB untuk pengiriman segar hari ini di Jabodetabek.
                  </p>
                </div>

                <div className="flex items-center justify-between text-[11px] text-lily-muted pt-1 px-1">
                  <span>Jakarta Selatan, Indonesia</span>
                  <span>© 2026 Lily Florist</span>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
