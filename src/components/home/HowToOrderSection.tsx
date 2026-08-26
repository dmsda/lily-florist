import React from 'react';
import { SectionHeading } from '../ui/SectionHeading';

export const HowToOrderSection: React.FC = () => {
  const steps = [
    {
      num: "01",
      title: "Choose Your Flowers",
      desc: "Pilih bouquet favorit dari koleksi kurasi kami atau buat custom bouquet sesuai selera.",
      illustration: "/images/illustrations/how-to-order-01.svg",
    },
    {
      num: "02",
      title: "Add Your Message",
      desc: "Tuliskan pesan tulusmu. Tim kami akan menuliskannya di kartu ucapan premium berdesain elegan.",
      illustration: "/images/illustrations/how-to-order-02.svg",
    },
    {
      num: "03",
      title: "Choose Delivery",
      desc: "Tentukan tanggal & waktu pengiriman. Layanan Same Day siap mengantar bunga segarmu tepat waktu.",
      illustration: "/images/illustrations/how-to-order-03.svg",
    },
    {
      num: "04",
      title: "Enjoy The Moment",
      desc: "Bunga sampai dengan selamat, siap menghadirkan senyum dan kebahagiaan bagi penerima.",
      illustration: "/images/illustrations/how-to-order-04.svg",
    },
  ];

  return (
    <section className="py-16 md:py-24 bg-lily-cream relative overflow-hidden">
      {/* Decorative center divider */}
      <div className="max-w-md mx-auto mb-10 opacity-30">
        <img src="/images/illustrations/floral-separator.svg" alt="" className="w-full h-auto" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Simple & Seamless"
          title="How to Order at Lily Florist"
          subtitle="Empat langkah mudah untuk mengirimkan kebahagiaan bunga segar ke orang-orang tercinta."
          align="center"
          className="mb-16"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {steps.map((step, idx) => (
            <div
              key={step.num}
              className="relative flex flex-col p-6 rounded-3xl bg-white border border-lily-border/60 shadow-soft hover:shadow-card transition-all duration-300 group"
            >
              {/* Step Illustration & Number */}
              <div className="flex items-center justify-between mb-4">
                <span className="font-serif text-4xl lg:text-5xl font-bold text-lily-pink group-hover:text-lily-pink-dark transition-colors">
                  {step.num}
                </span>
                <div className="w-14 h-14 rounded-2xl bg-lily-cream/60 flex items-center justify-center p-1.5 border border-lily-border/60 group-hover:scale-105 transition-transform shadow-xs">
                  <img src={step.illustration} alt={step.title} className="w-full h-full object-contain" />
                </div>
              </div>

              {/* Title & Desc */}
              <h3 className="font-serif text-lg font-semibold text-lily-charcoal mb-2">
                {step.title}
              </h3>
              <p className="text-xs text-lily-muted leading-relaxed font-light">
                {step.desc}
              </p>

              {/* Step indicator dot */}
              <div className="mt-auto pt-4 border-t border-lily-border/40 flex items-center gap-1.5 text-[11px] font-semibold text-lily-natural-green">
                <span>Langkah 0{idx + 1} dari 04</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
