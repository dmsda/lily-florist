import React from 'react';
import { Flower, Sparkles, Truck, HeartHandshake } from 'lucide-react';

export const TrustFeatures: React.FC = () => {
  const features = [
    {
      icon: <Flower className="w-6 h-6 text-lily-charcoal" />,
      title: "Fresh Flowers",
      description: "Bunga segar pilihan terbaik untuk setiap pesanan Anda.",
      badge: "Grade A Bloom",
    },
    {
      icon: <Sparkles className="w-6 h-6 text-lily-charcoal" />,
      title: "Handcrafted",
      description: "Setiap rangkaian dirancang detail oleh artisan florist profesional.",
      badge: "Custom Floral Art",
    },
    {
      icon: <Truck className="w-6 h-6 text-lily-charcoal" />,
      title: "Same Day Delivery",
      description: "Pengiriman cepat dan aman di hari yang sama untuk Jabodetabek.",
      badge: "Fast & Safe",
    },
    {
      icon: <HeartHandshake className="w-6 h-6 text-lily-charcoal" />,
      title: "Made With Love",
      description: "Setiap bouquet dirancang untuk menyampaikan perasaan tulus.",
      badge: "From The Heart",
    },
  ];

  return (
    <section className="py-12 md:py-16 bg-white border-y border-lily-border/60">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, idx) => (
            <div
              key={feature.title}
              className="flex items-start gap-4 p-4 rounded-2xl transition-all duration-200 hover:bg-lily-cream/40 group"
            >
              <div className="w-12 h-12 rounded-2xl bg-lily-cream flex items-center justify-center shrink-0 border border-lily-border group-hover:scale-110 group-hover:bg-lily-pink/40 transition-all">
                {feature.icon}
              </div>

              <div className="space-y-1">
                <div className="flex items-center gap-2">
                  <span className="text-[10px] font-bold text-lily-natural-green tracking-wider uppercase">
                    0{idx + 1}
                  </span>
                  <h3 className="font-serif text-base md:text-lg font-semibold text-lily-charcoal">
                    {feature.title}
                  </h3>
                </div>
                <p className="text-xs text-lily-muted leading-relaxed">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
