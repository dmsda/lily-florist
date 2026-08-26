import React, { useState, useEffect } from 'react';
import { ToastProvider } from './context/ToastContext';
import { CartProvider } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { AnnouncementBar } from './components/layout/AnnouncementBar';
import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { CartDrawer } from './components/layout/CartDrawer';
import { ToastContainer } from './components/ui/Toast';
import { SearchModal } from './components/ui/SearchModal';
import { CustomBouquetModal } from './components/ui/CustomBouquetModal';
import { ScrollProgress } from './components/ui/ScrollProgress';
import { HomePage } from './pages/HomePage';
import { ShopPage } from './pages/ShopPage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { CheckoutPage } from './pages/CheckoutPage';
import { AboutPage } from './pages/AboutPage';
import { HowToOrderPage } from './pages/HowToOrderPage';
import { ContactPage } from './pages/ContactPage';
import { scrollToTop } from './utils/helpers';
import { motion, AnimatePresence } from 'framer-motion';

export const AppContent: React.FC = () => {
  // Simple client-side SPA routing
  const [currentPath, setCurrentPath] = useState<string>(() => {
    return window.location.pathname || '/';
  });

  const [searchParams, setSearchParams] = useState<URLSearchParams>(() => {
    return new URLSearchParams(window.location.search);
  });

  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isCustomBuilderOpen, setIsCustomBuilderOpen] = useState(false);

  // Sync with browser history
  useEffect(() => {
    const handlePopState = () => {
      setCurrentPath(window.location.pathname || '/');
      setSearchParams(new URLSearchParams(window.location.search));
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Global shortcut (Cmd+K / Ctrl+K) to open Search
  useEffect(() => {
    const handleGlobalKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleGlobalKeyDown);
    return () => window.removeEventListener('keydown', handleGlobalKeyDown);
  }, []);

  const navigate = (path: string) => {
    const [pathname, queryString] = path.split('?');
    
    // Handle anchor hash scroll on homepage
    if (path.includes('#')) {
      const [basePath, hash] = path.split('#');
      if (basePath === '' || basePath === '/' || currentPath === '/') {
        setCurrentPath('/');
        window.history.pushState({}, '', path);
        setTimeout(() => {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: 'smooth' });
          }
        }, 100);
        return;
      }
    }

    setCurrentPath(pathname || '/');
    const newParams = new URLSearchParams(queryString || '');
    setSearchParams(newParams);

    window.history.pushState({}, '', path);
    scrollToTop();
  };

  // Render Page by Path
  const renderCurrentPage = () => {
    if (currentPath === '/' || currentPath === '') {
      return (
        <HomePage
          onNavigate={navigate}
          onOpenCustomBuilder={() => setIsCustomBuilderOpen(true)}
        />
      );
    }

    if (currentPath === '/shop') {
      const categoryParam = searchParams.get('category');
      const filterParam = searchParams.get('filter');
      return (
        <ShopPage
          onNavigate={navigate}
          initialCategory={categoryParam}
          initialFilter={filterParam}
        />
      );
    }

    if (currentPath.startsWith('/product/')) {
      const slug = currentPath.replace('/product/', '');
      return <ProductDetailPage slug={slug} onNavigate={navigate} />;
    }

    if (currentPath === '/checkout') {
      return <CheckoutPage onNavigate={navigate} />;
    }

    if (currentPath === '/about') {
      return <AboutPage onNavigate={navigate} />;
    }

    if (currentPath === '/how-to-order') {
      return <HowToOrderPage onNavigate={navigate} />;
    }

    if (currentPath === '/contact') {
      return <ContactPage onNavigate={navigate} />;
    }

    // Default fallback to home
    return (
      <HomePage
        onNavigate={navigate}
        onOpenCustomBuilder={() => setIsCustomBuilderOpen(true)}
      />
    );
  };

  return (
    <div className="flex flex-col min-h-screen bg-lily-cream text-lily-charcoal selection:bg-lily-pink selection:text-lily-charcoal">
      {/* 0. Top Scroll Progress Indicator */}
      <ScrollProgress />

      {/* 1. Announcement Bar */}
      <AnnouncementBar />

      {/* 2. Sticky Header */}
      <Header
        currentPath={currentPath}
        onNavigate={navigate}
        onOpenSearch={() => setIsSearchOpen(true)}
      />

      {/* Active Page View with subtle transition */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentPath}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="flex-1"
        >
          {renderCurrentPage()}
        </motion.div>
      </AnimatePresence>

      {/* 14. Footer */}
      <Footer onNavigate={navigate} />

      {/* Global Modals & Drawers */}
      <CartDrawer
        onNavigateToCheckout={() => navigate('/checkout')}
        onNavigateToShop={() => navigate('/shop')}
      />

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(slug) => navigate(`/product/${slug}`)}
        onExploreAll={() => navigate('/shop')}
      />

      <CustomBouquetModal
        isOpen={isCustomBuilderOpen}
        onClose={() => setIsCustomBuilderOpen(false)}
      />

      {/* Global Floating Toast Notifications */}
      <ToastContainer />
    </div>
  );
};

export const App: React.FC = () => {
  return (
    <ToastProvider>
      <CartProvider>
        <WishlistProvider>
          <AppContent />
        </WishlistProvider>
      </CartProvider>
    </ToastProvider>
  );
};

export default App;
