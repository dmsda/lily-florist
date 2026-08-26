import React from 'react';
import { SeoHelmet } from '../components/ui/SeoHelmet';
import { Sparkles, Heart, Leaf, Award, ArrowRight } from 'lucide-react';
import { Button } from '../components/ui/Button';

interface AboutPageProps {
  onNavigate: (path: string) => void;
}

export const AboutPage: React.FC<AboutPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-lily-cream min-h-screen pb-24">
      <SeoHelmet
        title="Tentang Kami | Lily Florist - Flowers With A Little More Meaning"
        description="Pelajari kisah di balik Lily Florist, filosofi merangkai bunga kami yang penuh cinta, dan komitmen kami menyediakan bunga segar berkualitas terbaik."
        keywords="tentang lily florist, cerita florist jakarta, boutique florist senopati, filosofi bunga"
        canonicalPath="/about"
      />

      {/* Hero Banner */}
      <section className="bg-white border-b border-lily-border/60 py-16 md:py-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 opacity-25 pointer-events-none hidden md:block">
          <img src="/images/illustrations/botanical-corner.svg" alt="" className="w-full h-full transform scale-x-[-1]" />
        </div>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-lily-pink text-lily-charcoal text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5 text-lily-natural-green fill-lily-natural-green" />
            <span>Our Story & Craft</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-lily-charcoal font-normal leading-tight">
            Flowers With A Little More Meaning
          </h1>

          <p className="text-base sm:text-lg text-lily-muted leading-relaxed max-w-2xl mx-auto font-light">
            Kami percaya bahwa setiap tangkai bunga memiliki bahasa tersendiri untuk menyampaikan perasaan yang tak sempat terucap oleh kata-kata.
          </p>
        </div>
      </section>

      {/* Story & Philosophy */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 space-y-20">
        {/* Section 1: Our Story */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-[2.5rem] overflow-hidden shadow-elevated border-8 border-white aspect-[4/3] bg-white">
              <img
                src="/images/about/florist-studio.jpg"
                alt="Florist merangkai bunga di studio Lily Florist"
                className="w-full h-full object-cover"
              />
            </div>
            <div className="absolute -bottom-6 -right-6 bg-white p-5 rounded-2xl shadow-card border border-lily-border hidden sm:block">
              <span className="font-serif text-2xl font-bold text-lily-charcoal">Est. 2021</span>
              <p className="text-xs text-lily-muted">Senopati, Jakarta</p>
            </div>
          </div>

          <div className="lg:col-span-6 space-y-5 text-left">
            <div className="text-xs font-bold uppercase tracking-widest text-lily-natural-green">
              Babak Awal
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl text-lily-charcoal font-normal">
              Our Story
            </h2>
            <p className="text-sm md:text-base text-lily-charcoal/80 leading-relaxed font-light">
              Lily Florist bermula dari sebuah studio floral kecil di kawasan Senopati, Jakarta Selatan. Terinspirasi dari keindahan alami taman Eropa dan seni ikebana kontemporer, kami bertekad menciptakan rangkaian bunga yang bernilai seni tinggi, terasa personal, dan tidak monoton.
            </p>
            <p className="text-sm md:text-base text-lily-charcoal/80 leading-relaxed font-light">
              Kini, kami telah melayani ribuan momen istimewa—mulai dari perayaan ulang tahun, ungkapan cinta anniversary, wisuda kelulusan, hingga dekorasi pernikahan sakral.
            </p>
          </div>
        </div>

        {/* Section 2: 4 Core Values */}
        <div className="bg-white rounded-[2.5rem] p-8 sm:p-12 lg:p-16 border border-lily-border shadow-soft">
          <div className="text-center max-w-xl mx-auto mb-12 space-y-2">
            <span className="text-xs font-bold uppercase tracking-widest text-lily-natural-green">
              Fondasi Kami
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-lily-charcoal font-normal">
              Our Philosophy & Promise
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="p-6 rounded-3xl bg-lily-cream/40 border border-lily-border/80 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-lily-pink/50 flex items-center justify-center text-lily-charcoal">
                <Heart className="w-6 h-6 text-rose-500" />
              </div>
              <h3 className="font-serif text-lg font-bold text-lily-charcoal">
                From The Heart
              </h3>
              <p className="text-xs text-lily-muted leading-relaxed">
                Setiap bunga dirangkai dengan intensi tulus untuk membantu Anda menyampaikan pesan cinta dan penghargaan.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-lily-cream/40 border border-lily-border/80 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-lily-light-green/50 flex items-center justify-center text-lily-charcoal">
                <Leaf className="w-6 h-6 text-emerald-800" />
              </div>
              <h3 className="font-serif text-lg font-bold text-lily-charcoal">
                Eco-Conscious
              </h3>
              <p className="text-xs text-lily-muted leading-relaxed">
                Menggunakan kertas pembungkus biodegradable, pita sutra daur ulang, dan mengurangi penggunaan floral foam plastik.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-lily-cream/40 border border-lily-border/80 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-lily-pink/50 flex items-center justify-center text-lily-charcoal">
                <Award className="w-6 h-6 text-amber-600" />
              </div>
              <h3 className="font-serif text-lg font-bold text-lily-charcoal">
                Grade A Sourcing
              </h3>
              <p className="text-xs text-lily-muted leading-relaxed">
                Bekerjasama langsung dengan perkebunan lokal di Lembang dan petani bunga impor terbaik dari Belanda dan Ekuador.
              </p>
            </div>

            <div className="p-6 rounded-3xl bg-lily-cream/40 border border-lily-border/80 space-y-3">
              <div className="w-12 h-12 rounded-2xl bg-lily-light-green/50 flex items-center justify-center text-lily-charcoal">
                <Sparkles className="w-6 h-6 text-emerald-800" />
              </div>
              <h3 className="font-serif text-lg font-bold text-lily-charcoal">
                Freshness Guarantee
              </h3>
              <p className="text-xs text-lily-muted leading-relaxed">
                Garansi bunga sampai dalam kondisi mekar prima dengan proteksi water-tube di setiap tangkai.
              </p>
            </div>
          </div>
        </div>

        {/* CTA section */}
        <div className="bg-lily-charcoal text-lily-cream rounded-[2.5rem] p-8 sm:p-12 lg:p-16 text-center space-y-6 shadow-card">
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-white font-normal max-w-xl mx-auto">
            Biarkan Bunga Menyampaikan Ceritamu Hari Ini
          </h2>
          <p className="text-sm md:text-base text-lily-cream/70 max-w-lg mx-auto font-light">
            Temukan koleksi bunga segar kami atau konsultasikan buket custom impianmu bersama florist kami.
          </p>
          <div className="pt-2 flex flex-wrap items-center justify-center gap-4">
            <Button
              variant="secondary"
              size="lg"
              onClick={() => onNavigate('/shop')}
              icon={<ArrowRight className="w-4 h-4" />}
              iconPosition="right"
            >
              Explore Shop
            </Button>
            <Button
              variant="outline"
              size="lg"
              onClick={() => onNavigate('/contact')}
              className="text-white border-white hover:bg-white hover:text-lily-charcoal"
            >
              Hubungi Kami
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};
