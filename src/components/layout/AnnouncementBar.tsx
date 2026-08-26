import React, { useState, useEffect } from 'react';
import { Sparkles, Heart } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const AnnouncementBar: React.FC = () => {
  const messages = [
    {
      text: "Fresh Flowers • Same Day Delivery Se-Jabodetabek • Free Greeting Card 🌷",
      icon: <Sparkles className="w-3.5 h-3.5 text-emerald-800" />,
    },
    {
      text: "Gunakan Kode Promo 'BLOOM10' untuk Diskon 10% Semua Bouquet ✨",
      icon: <Heart className="w-3.5 h-3.5 text-rose-600 fill-rose-600" />,
    },
    {
      text: "Gratis Ongkir untuk Setiap Pemesanan di Atas Rp500.000 🌿",
      icon: <Sparkles className="w-3.5 h-3.5 text-emerald-800" />,
    },
  ];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % messages.length);
    }, 4500);
    return () => clearInterval(interval);
  }, [isPaused, messages.length]);

  return (
    <div
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
      className="bg-lily-pink text-lily-charcoal text-xs font-semibold py-2 px-4 border-b border-lily-pink-dark/40 overflow-hidden relative select-none"
    >
      <div className="max-w-7xl mx-auto flex items-center justify-center min-h-[22px]">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.35, ease: "easeOut" }}
            className="flex items-center gap-2 text-center"
          >
            <span className="shrink-0">{messages[currentIndex].icon}</span>
            <span className="tracking-wide">{messages[currentIndex].text}</span>
          </motion.div>
        </AnimatePresence>
      </div>
    </div>
  );
};
