import React, { useState, useEffect } from 'react';
import { X, Sparkles, Heart, Check, Flower2, Palette, Ruler, Gift, MessageSquare, ArrowRight, Eye } from 'lucide-react';
import { FlowerType, ColorTone, CustomBouquetConfig } from '../../types';
import { useCart } from '../../context/CartContext';
import { useToast } from '../../context/ToastContext';
import { formatIDR } from '../../utils/currency';
import { motion, AnimatePresence } from 'framer-motion';

interface CustomBouquetModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const CustomBouquetModal: React.FC<CustomBouquetModalProps> = ({
  isOpen,
  onClose,
}) => {
  const { addToCart } = useCart();
  const { showToast } = useToast();

  const [config, setConfig] = useState<CustomBouquetConfig>({
    flowerType: 'Lily',
    colorTone: 'Pink',
    size: 'Medium',
    ribbonColor: 'Soft Pink',
    wrappingStyle: 'Korean Matte Paper',
    hasCard: true,
    recipientName: '',
    message: '',
    specialRequest: '',
  });

  const [step, setStep] = useState<1 | 2 | 3>(1);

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

  // Body scroll lock
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  const flowerOptions: { type: FlowerType; label: string; image: string }[] = [
    { type: 'Lily', label: 'Oriental Lily', image: '/images/products/lily-pink-bouquet-01.jpg' },
    { type: 'Rose', label: 'Ecuadorian Rose', image: '/images/products/blush-romance-01.jpg' },
    { type: 'Peony', label: 'Sarah Peony', image: '/images/products/sweet-peony-01.jpg' },
    { type: 'Tulip', label: 'Holland Tulip', image: '/images/products/spring-bloom-01.jpg' },
    { type: 'Hydrangea', label: 'Fluffy Hydrangea', image: '/images/products/pastel-garden-01.jpg' },
    { type: 'Mixed', label: 'Botanical Garden Mix', image: '/images/products/garden-love-01.jpg' },
  ];

  const colorOptions: { color: ColorTone; hex: string; label: string }[] = [
    { color: 'Pink', hex: '#FFD4D4', label: 'Blush Pink' },
    { color: 'White', hex: '#FFFFFF', label: 'Pure White' },
    { color: 'Pastel', hex: '#E8DCC7', label: 'Pastel Garden' },
    { color: 'Cream', hex: '#FFFFE8', label: 'Warm Cream' },
    { color: 'Peach', hex: '#FFDAB9', label: 'Soft Peach' },
    { color: 'Red', hex: '#C2185B', label: 'Romantic Crimson' },
  ];

  const sizeOptions: { size: 'Small' | 'Medium' | 'Large'; price: number; desc: string; stalks: string }[] = [
    { size: 'Small', price: 220000, desc: 'Petite & Manis', stalks: '6-8 tangkai bunga utama' },
    { size: 'Medium', price: 350000, desc: 'Signature Favorite', stalks: '12-15 tangkai bunga utama' },
    { size: 'Large', price: 490000, desc: 'Grand & Luxuriously Full', stalks: '20-25 tangkai bunga utama' },
  ];

  const ribbonOptions = ['Soft Pink', 'Cream Silk', 'Sage Green', 'Champagne', 'Burgundy'] as const;
  const wrappingOptions = ['Korean Matte Paper', 'Textured Linen', 'Minimalist Kraft', 'Luxury Gloss'] as const;

  const currentPrice = sizeOptions.find((s) => s.size === config.size)?.price || 350000;
  const activeFlowerImage = flowerOptions.find((f) => f.type === config.flowerType)?.image || flowerOptions[0].image;

  const handleAddCustomToCart = () => {
    const customProduct = {
      id: 9999 + Math.floor(Math.random() * 1000),
      name: `Custom Bouquet (${config.flowerType} - ${config.colorTone})`,
      slug: `custom-bouquet-${Date.now()}`,
      price: currentPrice,
      category: 'Romantic' as const,
      flowerType: config.flowerType,
      colorTone: config.colorTone,
      rating: 5.0,
      reviewCount: 1,
      image: activeFlowerImage,
      gallery: [activeFlowerImage],
      shortDescription: `Custom bouquet pilihan Anda: ${config.flowerType}, tone ${config.colorTone}, pita ${config.ribbonColor}, pembungkus ${config.wrappingStyle}.`,
      description: `Rangkaian khusus handcrafted sesuai request Anda dengan bunga ${config.flowerType} berkualitas terbaik.`,
      flowersIncluded: [`Bunga ${config.flowerType} Pilihan`, 'Seasonal Filler', 'Botanical Eucalyptus'],
      sizes: ['Small' as const, 'Medium' as const, 'Large' as const],
      dimensions: {
        Small: '35cm x 25cm',
        Medium: '45cm x 35cm',
        Large: '55cm x 45cm',
      },
      careTips: ['Ganti air vas setiap 2 hari sekali.'],
      available: true,
    };

    addToCart(
      customProduct,
      config.size,
      1,
      config.hasCard,
      config.recipientName,
      config.message
    );

    showToast("Added to your bouquet bag 🌷", "success");
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-lily-charcoal/70 backdrop-blur-xs cursor-pointer"
            aria-hidden="true"
          />

          {/* Modal Container */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 16 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="relative w-full max-w-3xl bg-lily-cream rounded-3xl shadow-elevated border border-lily-border overflow-hidden z-10 my-8 flex flex-col max-h-[90vh]"
          >
            {/* Modal Header */}
            <div className="flex items-center justify-between px-6 py-5 border-b border-lily-border/60 bg-white">
              <div className="flex items-center gap-3">
                <span className="flex items-center justify-center w-10 h-10 rounded-full bg-lily-pink/60 text-lily-charcoal">
                  <Sparkles className="w-5 h-5" />
                </span>
                <div>
                  <h3 className="font-serif text-xl sm:text-2xl text-lily-charcoal font-normal">
                    Personalized Bouquet Studio
                  </h3>
                  <p className="text-xs text-lily-muted font-light">
                    Rancang buket bunga impianmu langkah demi langkah
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 rounded-full text-lily-muted hover:text-lily-charcoal hover:bg-lily-cream transition-colors cursor-pointer"
                aria-label="Tutup modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Step Indicator & Progress */}
            <div className="px-6 sm:px-8 py-3 bg-white/70 border-b border-lily-border/40 text-xs font-semibold">
              <div className="flex items-center justify-between">
                <button
                  onClick={() => setStep(1)}
                  className={`flex items-center gap-2 cursor-pointer ${step === 1 ? 'text-lily-charcoal font-bold' : 'text-lily-muted'}`}
                >
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step === 1 ? 'bg-lily-charcoal text-white' : 'bg-lily-border text-lily-muted'}`}>
                    1
                  </span>
                  <span className="hidden sm:inline">Bunga & Warna</span>
                </button>
                <span className="text-lily-border">→</span>
                <button
                  onClick={() => setStep(2)}
                  className={`flex items-center gap-2 cursor-pointer ${step === 2 ? 'text-lily-charcoal font-bold' : 'text-lily-muted'}`}
                >
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step === 2 ? 'bg-lily-charcoal text-white' : 'bg-lily-border text-lily-muted'}`}>
                    2
                  </span>
                  <span className="hidden sm:inline">Ukuran & Pembungkus</span>
                </button>
                <span className="text-lily-border">→</span>
                <button
                  onClick={() => setStep(3)}
                  className={`flex items-center gap-2 cursor-pointer ${step === 3 ? 'text-lily-charcoal font-bold' : 'text-lily-muted'}`}
                >
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step === 3 ? 'bg-lily-charcoal text-white' : 'bg-lily-border text-lily-muted'}`}>
                    3
                  </span>
                  <span className="hidden sm:inline">Pesan & Preview</span>
                </button>
              </div>
            </div>

            {/* Modal Body with Animated Step Slide */}
            <div className="p-6 sm:p-8 overflow-y-auto flex-1 space-y-6">
              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step-1"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="flex items-center gap-2 text-sm font-bold text-lily-charcoal mb-3">
                        <Flower2 className="w-4 h-4 text-lily-natural-green" />
                        1. Pilih Jenis Bunga Utama
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {flowerOptions.map((flower) => (
                          <motion.div
                            whileHover={{ y: -2 }}
                            whileTap={{ scale: 0.98 }}
                            key={flower.type}
                            onClick={() => setConfig({ ...config, flowerType: flower.type })}
                            className={`relative flex flex-col items-center p-3 rounded-2xl border-2 transition-all cursor-pointer bg-white group ${
                              config.flowerType === flower.type
                                ? 'border-lily-charcoal shadow-soft'
                                : 'border-lily-border hover:border-lily-natural-green/60'
                            }`}
                          >
                            <img
                              src={flower.image}
                              alt={flower.label}
                              className="w-full h-24 rounded-xl object-cover mb-2"
                            />
                            <span className="text-xs font-semibold text-lily-charcoal text-center">
                              {flower.label}
                            </span>
                            {config.flowerType === flower.type && (
                              <span className="absolute top-2.5 right-2.5 w-5 h-5 rounded-full bg-lily-charcoal text-white flex items-center justify-center shadow-xs">
                                <Check className="w-3 h-3" />
                              </span>
                            )}
                          </motion.div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="flex items-center gap-2 text-sm font-bold text-lily-charcoal mb-3">
                        <Palette className="w-4 h-4 text-lily-natural-green" />
                        2. Pilih Palet Nuansa Warna
                      </label>
                      <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                        {colorOptions.map((c) => (
                          <div
                            key={c.color}
                            onClick={() => setConfig({ ...config, colorTone: c.color })}
                            className={`flex items-center gap-3 p-3 rounded-2xl border-2 transition-all cursor-pointer bg-white ${
                              config.colorTone === c.color
                                ? 'border-lily-charcoal shadow-soft'
                                : 'border-lily-border hover:border-lily-natural-green/60'
                            }`}
                          >
                            <span
                              className="w-7 h-7 rounded-full border border-black/10 shrink-0"
                              style={{ backgroundColor: c.hex }}
                            />
                            <div className="flex-1 min-w-0">
                              <p className="text-xs font-bold text-lily-charcoal truncate">{c.label}</p>
                            </div>
                            {config.colorTone === c.color && (
                              <Check className="w-4 h-4 text-lily-charcoal shrink-0" />
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step-2"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    <div>
                      <label className="flex items-center gap-2 text-sm font-bold text-lily-charcoal mb-3">
                        <Ruler className="w-4 h-4 text-lily-natural-green" />
                        1. Pilih Ukuran Rangkaian
                      </label>
                      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                        {sizeOptions.map((s) => (
                          <div
                            key={s.size}
                            onClick={() => setConfig({ ...config, size: s.size })}
                            className={`p-4 rounded-2xl border-2 transition-all cursor-pointer bg-white flex flex-col justify-between ${
                              config.size === s.size
                                ? 'border-lily-charcoal bg-lily-pink/15 shadow-soft'
                                : 'border-lily-border hover:border-lily-natural-green/60'
                            }`}
                          >
                            <div>
                              <div className="flex items-center justify-between mb-1">
                                <span className="font-serif text-lg text-lily-charcoal font-medium">{s.size}</span>
                                {config.size === s.size && (
                                  <span className="w-5 h-5 rounded-full bg-lily-charcoal text-white flex items-center justify-center">
                                    <Check className="w-3 h-3" />
                                  </span>
                                )}
                              </div>
                              <p className="text-xs text-lily-muted mb-2 font-light">{s.desc}</p>
                              <p className="text-xs font-semibold text-lily-natural-green">{s.stalks}</p>
                            </div>
                            <p className="mt-4 text-base font-bold text-lily-charcoal">
                              {formatIDR(s.price)}
                            </p>
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="flex items-center gap-2 text-sm font-bold text-lily-charcoal mb-3">
                        <Gift className="w-4 h-4 text-lily-natural-green" />
                        2. Gaya Pembungkus (Wrapping Paper)
                      </label>
                      <div className="grid grid-cols-2 gap-3">
                        {wrappingOptions.map((wrap) => (
                          <div
                            key={wrap}
                            onClick={() => setConfig({ ...config, wrappingStyle: wrap })}
                            className={`p-3.5 rounded-2xl border-2 transition-all cursor-pointer bg-white flex items-center justify-between ${
                              config.wrappingStyle === wrap
                                ? 'border-lily-charcoal font-bold text-lily-charcoal shadow-soft'
                                : 'border-lily-border text-lily-muted hover:border-lily-natural-green/60'
                            }`}
                          >
                            <span className="text-xs">{wrap}</span>
                            {config.wrappingStyle === wrap && <Check className="w-4 h-4 text-lily-charcoal" />}
                          </div>
                        ))}
                      </div>
                    </div>

                    <div>
                      <label className="text-sm font-bold text-lily-charcoal block mb-3">
                        3. Warna Pita Sutra (Silk Ribbon)
                      </label>
                      <div className="flex flex-wrap gap-2">
                        {ribbonOptions.map((ribbon) => (
                          <button
                            key={ribbon}
                            type="button"
                            onClick={() => setConfig({ ...config, ribbonColor: ribbon })}
                            className={`px-4 py-2 rounded-full text-xs font-medium border-2 transition-all cursor-pointer ${
                              config.ribbonColor === ribbon
                                ? 'bg-lily-charcoal text-white border-lily-charcoal'
                                : 'bg-white text-lily-charcoal border-lily-border hover:border-lily-natural-green'
                            }`}
                          >
                            {ribbon}
                          </button>
                        ))}
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step-3"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    transition={{ duration: 0.25 }}
                    className="space-y-6"
                  >
                    {/* Live Preview Mockup Card */}
                    <div className="p-5 rounded-3xl bg-white border border-lily-border shadow-soft grid grid-cols-1 sm:grid-cols-12 gap-5 items-center">
                      <div className="sm:col-span-5 aspect-[4/5] rounded-2xl overflow-hidden bg-lily-cream/40 border border-lily-border/60">
                        <img src={activeFlowerImage} alt="" className="w-full h-full object-cover" />
                      </div>
                      <div className="sm:col-span-7 space-y-2 text-left">
                        <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-lily-pink text-lily-charcoal text-[10px] font-bold uppercase">
                          <Eye className="w-3 h-3 text-rose-600" />
                          <span>Bouquet Preview</span>
                        </div>
                        <h4 className="font-serif text-xl font-bold text-lily-charcoal">
                          Custom {config.flowerType} ({config.colorTone})
                        </h4>
                        <div className="grid grid-cols-2 gap-2 text-xs text-lily-charcoal pt-2 border-t border-lily-border/60">
                          <p><span className="text-lily-muted">Ukuran:</span> {config.size}</p>
                          <p><span className="text-lily-muted">Pita:</span> {config.ribbonColor}</p>
                          <p className="col-span-2"><span className="text-lily-muted">Wrapping:</span> {config.wrappingStyle}</p>
                        </div>
                      </div>
                    </div>

                    {/* Greeting card box */}
                    <div className="p-5 rounded-3xl bg-white border border-lily-border space-y-4">
                      <div className="flex items-center justify-between">
                        <label className="flex items-center gap-2 text-sm font-bold text-lily-charcoal cursor-pointer">
                          <MessageSquare className="w-4 h-4 text-lily-natural-green" />
                          Sertakan Kartu Ucapan Handcrafted (Gratis)
                        </label>
                        <input
                          type="checkbox"
                          checked={config.hasCard}
                          onChange={(e) => setConfig({ ...config, hasCard: e.target.checked })}
                          className="w-5 h-5 text-lily-charcoal rounded cursor-pointer accent-lily-charcoal"
                        />
                      </div>

                      {config.hasCard && (
                        <div className="space-y-3 pt-2 border-t border-lily-border/60">
                          <div>
                            <label className="text-xs font-semibold text-lily-muted block mb-1">
                              Nama Penerima
                            </label>
                            <input
                              type="text"
                              value={config.recipientName}
                              onChange={(e) => setConfig({ ...config, recipientName: e.target.value })}
                              placeholder="Contoh: Sarah, Michelle, Ibu..."
                              className="w-full px-4 py-2.5 rounded-xl border border-lily-border text-sm focus:outline-none focus:border-lily-charcoal bg-lily-cream/20"
                            />
                          </div>
                          <div>
                            <label className="text-xs font-semibold text-lily-muted block mb-1">
                              Pesan Ucapan (Ditulis rapi oleh florist)
                            </label>
                            <textarea
                              rows={3}
                              value={config.message}
                              onChange={(e) => setConfig({ ...config, message: e.target.value })}
                              placeholder="Tuliskan ucapan selamat, doa, atau pesan cintamu di sini..."
                              className="w-full px-4 py-2.5 rounded-xl border border-lily-border text-sm focus:outline-none focus:border-lily-charcoal bg-lily-cream/20 resize-none"
                            />
                          </div>
                        </div>
                      )}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Modal Footer */}
            <div className="flex items-center justify-between px-6 sm:px-8 py-4 border-t border-lily-border/60 bg-white">
              <div className="flex flex-col">
                <span className="text-xs text-lily-muted">Estimasi Harga</span>
                <span className="font-serif text-xl sm:text-2xl font-bold text-lily-charcoal">
                  {formatIDR(currentPrice)}
                </span>
              </div>

              <div className="flex items-center gap-3">
                {step > 1 && (
                  <button
                    type="button"
                    onClick={() => setStep((s) => (s - 1) as 1 | 2 | 3)}
                    className="px-4 py-2.5 rounded-full border border-lily-border text-xs font-semibold text-lily-charcoal hover:bg-lily-cream transition-colors cursor-pointer"
                  >
                    Kembali
                  </button>
                )}

                {step < 3 ? (
                  <button
                    type="button"
                    onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3)}
                    className="px-6 py-2.5 rounded-full bg-lily-charcoal text-white text-xs font-semibold hover:bg-lily-charcoal-dark transition-colors shadow-soft cursor-pointer flex items-center gap-1.5"
                  >
                    <span>Lanjutkan</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={handleAddCustomToCart}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-lily-natural-green text-lily-charcoal text-xs font-bold hover:bg-lily-natural-green-dark transition-all shadow-soft cursor-pointer"
                  >
                    <Heart className="w-4 h-4 fill-lily-charcoal" />
                    <span>Add Custom Bouquet</span>
                  </button>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
