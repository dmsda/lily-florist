import React, { useState, useEffect } from 'react';
import { X, Trash2, Plus, Minus, ShoppingBag, ArrowRight, Sparkles, Tag } from 'lucide-react';
import { useCart } from '../../context/CartContext';
import { formatIDR } from '../../utils/currency';
import { motion, AnimatePresence } from 'framer-motion';

interface CartDrawerProps {
  onNavigateToCheckout: () => void;
  onNavigateToShop: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  onNavigateToCheckout,
  onNavigateToShop,
}) => {
  const {
    items,
    isCartOpen,
    setIsCartOpen,
    removeFromCart,
    updateQuantity,
    subtotal,
    deliveryFee,
    discount,
    total,
    appliedPromo,
    applyPromoCode,
    removePromoCode,
  } = useCart();

  const [promoInput, setPromoInput] = useState('');

  // Close on Escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && isCartOpen) {
        setIsCartOpen(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isCartOpen, setIsCartOpen]);

  // Body scroll lock
  useEffect(() => {
    if (isCartOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isCartOpen]);

  const freeDeliveryThreshold = 500000;
  const remainingForFreeDelivery = Math.max(0, freeDeliveryThreshold - subtotal);
  const freeDeliveryProgress = Math.min(100, (subtotal / freeDeliveryThreshold) * 100);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (promoInput.trim()) {
      applyPromoCode(promoInput);
      setPromoInput('');
    }
  };

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-lily-charcoal/60 backdrop-blur-xs cursor-pointer"
            aria-hidden="true"
          />

          {/* Slide Drawer */}
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label="Bouquet Bag"
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 32 }}
            className="relative w-full max-w-md bg-white h-full shadow-drawer flex flex-col z-10"
          >
            {/* Header */}
            <div className="flex items-center justify-between p-5 sm:p-6 border-b border-lily-border/60 bg-lily-cream/40">
              <div className="flex items-center gap-2.5">
                <span className="w-8 h-8 rounded-full bg-lily-pink flex items-center justify-center text-lily-charcoal">
                  <ShoppingBag className="w-4 h-4" />
                </span>
                <h3 className="font-serif text-xl text-lily-charcoal font-semibold">
                  Bouquet Bag
                </h3>
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-lily-charcoal text-white font-bold">
                  {items.reduce((s, i) => s + i.quantity, 0)}
                </span>
              </div>

              <button
                onClick={() => setIsCartOpen(false)}
                className="p-2 rounded-full text-lily-muted hover:text-lily-charcoal hover:bg-white transition-colors cursor-pointer"
                aria-label="Tutup keranjang"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Free Delivery Bar */}
            <div className="px-6 py-3 bg-lily-cream/80 border-b border-lily-border/40 text-xs">
              {remainingForFreeDelivery === 0 ? (
                <div className="flex items-center gap-1.5 text-emerald-800 font-semibold">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Selamat! Anda mendapatkan <strong>Gratis Ongkir</strong> Jabodetabek 🚚</span>
                </div>
              ) : (
                <div className="space-y-1.5">
                  <p className="text-lily-charcoal">
                    Tambah <span className="font-bold">{formatIDR(remainingForFreeDelivery)}</span> lagi untuk <strong>Gratis Ongkir</strong>
                  </p>
                  <div className="w-full h-1.5 bg-lily-border rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${freeDeliveryProgress}%` }}
                      transition={{ duration: 0.5, ease: "easeOut" }}
                      className="h-full bg-lily-natural-green rounded-full"
                    />
                  </div>
                </div>
              )}
            </div>

            {/* Item List */}
            <div className="flex-1 overflow-y-auto p-6 divide-y divide-lily-border/60">
              {items.length === 0 ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4 animate-fade-in">
                  <div className="w-28 h-28 mx-auto">
                    <img src="/images/illustrations/empty-cart.svg" alt="" className="w-full h-full object-contain" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-serif text-xl text-lily-charcoal font-normal">
                      Your bouquet bag is waiting.
                    </h4>
                    <p className="text-xs text-lily-muted max-w-xs mx-auto font-light">
                      Add something beautiful to get started and send heartfelt blooms.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      setIsCartOpen(false);
                      onNavigateToShop();
                    }}
                    className="px-7 py-3 rounded-full bg-lily-charcoal text-white text-xs font-semibold hover:bg-lily-charcoal-dark transition-all shadow-soft cursor-pointer"
                  >
                    Explore Flowers
                  </button>
                </div>
              ) : (
                items.map((item) => (
                  <div key={item.id} className="py-4 first:pt-0 last:pb-0 flex gap-4">
                    <img
                      src={item.product.image}
                      alt={item.product.name}
                      className="w-20 h-24 rounded-2xl object-cover border border-lily-border/60 shrink-0 bg-lily-cream/40"
                    />

                    <div className="flex-1 flex flex-col justify-between min-w-0">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <h4 className="text-sm font-semibold text-lily-charcoal truncate font-serif">
                            {item.product.name}
                          </h4>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="text-lily-muted hover:text-rose-500 transition-colors p-1 cursor-pointer"
                            aria-label={`Hapus ${item.product.name}`}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>

                        <p className="text-xs text-lily-muted mt-0.5">
                          Ukuran: <span className="font-medium text-lily-charcoal">{item.size}</span>
                          {item.hasGreetingCard && (
                            <span className="text-lily-natural-green ml-2 font-medium">• Kartu Ucapan</span>
                          )}
                        </p>
                        {item.greetingCardMessage && (
                          <p className="text-[11px] text-lily-muted italic line-clamp-1 mt-0.5 bg-lily-cream/50 px-2 py-0.5 rounded">
                            "{item.greetingCardMessage}"
                          </p>
                        )}
                      </div>

                      <div className="flex items-center justify-between mt-3">
                        {/* Quantity Controls */}
                        <div className="flex items-center border border-lily-border rounded-full bg-lily-cream/40">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="p-1.5 text-lily-charcoal hover:text-lily-natural-green transition-colors cursor-pointer"
                            aria-label="Kurangi kuantitas"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-2.5 text-xs font-semibold text-lily-charcoal">
                            {item.quantity}
                          </span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="p-1.5 text-lily-charcoal hover:text-lily-natural-green transition-colors cursor-pointer"
                            aria-label="Tambah kuantitas"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>

                        <span className="text-sm font-bold text-lily-charcoal">
                          {formatIDR(item.price * item.quantity)}
                        </span>
                      </div>
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer with Summary & Checkout CTA */}
            {items.length > 0 && (
              <div className="p-6 border-t border-lily-border/60 bg-lily-cream/30 space-y-4">
                {/* Promo Code Input */}
                <div>
                  {appliedPromo ? (
                    <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-50 border border-emerald-200 text-xs">
                      <div className="flex items-center gap-1.5 text-emerald-800 font-semibold">
                        <Tag className="w-3.5 h-3.5" />
                        <span>Kode '{appliedPromo}' Aktif (-10%)</span>
                      </div>
                      <button
                        onClick={removePromoCode}
                        className="text-xs text-rose-600 hover:underline font-medium cursor-pointer"
                      >
                        Hapus
                      </button>
                    </div>
                  ) : (
                    <form onSubmit={handleApplyPromo} className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Kode promo (coba: BLOOM10)"
                        className="flex-1 px-3.5 py-2 text-xs rounded-xl border border-lily-border bg-white uppercase focus:outline-none focus:border-lily-charcoal"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 rounded-xl bg-lily-charcoal text-white text-xs font-semibold hover:bg-lily-charcoal-dark transition-colors cursor-pointer"
                      >
                        Terapkan
                      </button>
                    </form>
                  )}
                </div>

                {/* Calculations */}
                <div className="space-y-1.5 text-xs text-lily-charcoal">
                  <div className="flex justify-between">
                    <span className="text-lily-muted">Subtotal</span>
                    <span>{formatIDR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-lily-muted">Estimasi Pengiriman</span>
                    <span>{deliveryFee === 0 ? <strong className="text-emerald-700">GRATIS</strong> : formatIDR(deliveryFee)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-medium">
                      <span>Diskon Promo</span>
                      <span>-{formatIDR(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-bold pt-2 border-t border-lily-border text-lily-charcoal">
                    <span>Total</span>
                    <span>{formatIDR(total)}</span>
                  </div>
                </div>

                {/* Checkout Button */}
                <button
                  onClick={() => {
                    setIsCartOpen(false);
                    onNavigateToCheckout();
                  }}
                  className="w-full py-3.5 rounded-full bg-lily-charcoal text-white text-sm font-semibold hover:bg-lily-charcoal-dark transition-all flex items-center justify-center gap-2 shadow-soft cursor-pointer"
                >
                  <span>Proceed to Checkout</span>
                  <ArrowRight className="w-4 h-4 text-lily-pink" />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
