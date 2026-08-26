import React, { useState } from 'react';
import { SeoHelmet } from '../components/ui/SeoHelmet';
import { faqs } from '../data/faqs';
import { 
  ShoppingBag, 
  MessageSquare, 
  Truck, 
  CheckCircle2, 
  CreditCard, 
  ChevronDown, 
  ChevronUp, 
  HelpCircle,
  Clock,
  Sparkles,
  ArrowRight
} from 'lucide-react';
import { Button } from '../components/ui/Button';

interface HowToOrderPageProps {
  onNavigate: (path: string) => void;
}

export const HowToOrderPage: React.FC<HowToOrderPageProps> = ({ onNavigate }) => {
  const [activeFaqCategory, setActiveFaqCategory] = useState<'all' | 'ordering' | 'delivery' | 'flower-care' | 'payment'>('all');
  const [expandedFaqIndex, setExpandedFaqIndex] = useState<number | null>(0);

  const filteredFaqs = activeFaqCategory === 'all'
    ? faqs
    : faqs.filter((f) => f.category === activeFaqCategory);

  const steps = [
    {
      step: "01",
      title: "Pilih Rangkaian Bunga Favorit",
      desc: "Jelajahi halaman Shop dan temukan bouquet yang sesuai dengan momen bahagiamu. Kamu juga bisa memilih opsi 'Custom Bouquet' jika menginginkan kombinasi personal.",
      icon: <ShoppingBag className="w-5 h-5 text-lily-charcoal" />,
    },
    {
      step: "02",
      title: "Kustomisasi Ukuran & Pesan Kartu",
      desc: "Pilih ukuran (Small, Medium, Large), lalu centang opsi kartu ucapan gratis. Tuliskan pesan tulusmu yang akan ditulis rapi dengan tangan oleh tim florist.",
      icon: <MessageSquare className="w-5 h-5 text-lily-charcoal" />,
    },
    {
      step: "03",
      title: "Tentukan Jadwal & Alamat Pengiriman",
      desc: "Masukkan tanggal dan slot waktu pengiriman (Pagi, Siang/Sore, Malam). Cantumkan catatan khusus untuk kurir jika diperlukan.",
      icon: <Truck className="w-5 h-5 text-lily-charcoal" />,
    },
    {
      step: "04",
      title: "Review Pesanan & Selesaikan Pembayaran",
      desc: "Periksa kembali ringkasan pesananmu, gunakan kode promo jika ada, lalu pilih metode pembayaran mudah via QRIS, Transfer Bank, atau E-Wallet.",
      icon: <CreditCard className="w-5 h-5 text-lily-charcoal" />,
    },
    {
      step: "05",
      title: "Pesanan Diproses & Terkirim Segar",
      desc: "Kamu akan menerima konfirmasi instan dan kurir kami akan mengantarkan bunga segar ke alamat tujuan dengan perlindungan optimal.",
      icon: <CheckCircle2 className="w-5 h-5 text-lily-charcoal" />,
    },
  ];

  return (
    <div className="bg-lily-cream min-h-screen pb-24">
      <SeoHelmet
        title="Cara Pemesanan & FAQ | Lily Florist"
        description="Panduan lengkap cara pesan bunga online di Lily Florist, info same day delivery Jabodetabek, dan tips merawat bunga agar tahan lama."
        keywords="cara pesan bunga, info pengiriman lily florist, faq florist online, same day delivery bunga jakarta"
        canonicalPath="/how-to-order"
      />

      {/* Hero Header */}
      <section className="bg-white border-b border-lily-border/60 py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-lily-light-green text-lily-charcoal text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Easy Ordering Guide</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-lily-charcoal font-normal leading-tight">
            How to Order at Lily Florist
          </h1>

          <p className="text-base sm:text-lg text-lily-muted leading-relaxed max-w-xl mx-auto font-light">
            Panduan 5 langkah mudah untuk memesan buket bunga segar dan jawaban lengkap atas pertanyaan yang sering diajukan.
          </p>
        </div>
      </section>

      {/* 5 Steps Section */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16 space-y-20">
        <div className="space-y-8">
          <div className="text-center max-w-xl mx-auto">
            <span className="text-xs font-bold uppercase tracking-widest text-lily-natural-green">
              Langkah Demi Langkah
            </span>
            <h2 className="font-serif text-3xl md:text-4xl text-lily-charcoal font-normal mt-1">
              Panduan Pemesanan
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {steps.map((s, idx) => (
              <div
                key={s.step}
                className={`p-8 rounded-3xl bg-white border border-lily-border shadow-soft flex flex-col justify-between ${
                  idx === 0 ? 'md:col-span-2 lg:col-span-1 bg-lily-pink/15' : ''
                }`}
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="font-serif text-3xl font-bold text-lily-pink-dark">
                      {s.step}
                    </span>
                    <div className="w-10 h-10 rounded-2xl bg-lily-cream flex items-center justify-center border border-lily-border">
                      {s.icon}
                    </div>
                  </div>

                  <h3 className="font-serif text-xl font-bold text-lily-charcoal">
                    {s.title}
                  </h3>
                  <p className="text-xs md:text-sm text-lily-muted leading-relaxed font-light">
                    {s.desc}
                  </p>
                </div>

                <div className="pt-6 mt-6 border-t border-lily-border/60 text-[11px] font-semibold text-lily-natural-green">
                  Tahap 0{idx + 1} dari 05
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Delivery Schedule Info Box */}
        <div className="bg-white rounded-[2.5rem] p-8 sm:p-12 border border-lily-border shadow-soft">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-7 space-y-4 text-left">
              <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-lily-pink text-lily-charcoal text-xs font-bold">
                <Clock className="w-3.5 h-3.5" />
                <span>Jadwal Pengiriman Same Day</span>
              </div>
              <h3 className="font-serif text-2xl md:text-3xl text-lily-charcoal font-normal">
                Ketentuan Pengiriman & Same Day Delivery
              </h3>
              <div className="space-y-2 text-xs md:text-sm text-lily-charcoal/80 leading-relaxed font-light">
                <p>• <strong>Same Day Delivery:</strong> Pesanan yang terkonfirmasi sebelum pukul <strong>15.00 WIB</strong> setiap hari akan langsung dirangkai dan dikirim di hari yang sama.</p>
                <p>• <strong>Pemesanan H-1 atau Lebih Awal:</strong> Direkomendasikan untuk rangkaian bunga pernikahan, graduation batch, dan custom bouquet besar.</p>
                <p>• <strong>Area Jangkauan:</strong> Seluruh DKI Jakarta, Tangerang, Tangerang Selatan, Depok, dan Bekasi.</p>
                <p>• <strong>Gratis Ongkir:</strong> Berlaku otomatis untuk total pesanan di atas <strong>Rp500.000</strong>.</p>
              </div>
            </div>

            <div className="lg:col-span-5 bg-lily-cream p-6 rounded-3xl border border-lily-border/80 text-center space-y-4">
              <span className="text-3xl">🚚</span>
              <h4 className="font-serif text-lg font-bold text-lily-charcoal">
                Armada Kurir Khusus Bunga
              </h4>
              <p className="text-xs text-lily-muted leading-relaxed">
                Setiap bouquet diantar menggunakan kendaraan berpendingin dan wadah penopang khusus agar bentuk buket tetap prima saat tiba.
              </p>
              <Button
                variant="primary"
                size="md"
                onClick={() => onNavigate('/shop')}
                className="w-full"
              >
                Pesan Bunga Sekarang
              </Button>
            </div>
          </div>
        </div>

        {/* Searchable FAQ Accordion */}
        <div id="faq" className="space-y-8 pt-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-lily-natural-green">
              <HelpCircle className="w-4 h-4" />
              <span>Frequently Asked Questions</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl text-lily-charcoal font-normal">
              Pertanyaan yang Sering Diajukan
            </h2>
            <p className="text-xs md:text-sm text-lily-muted">
              Temukan jawaban cepat seputar pemesanan, pengiriman, dan tips merawat bunga segar.
            </p>
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2">
            {[
              { id: 'all', label: 'Semua Pertanyaan' },
              { id: 'ordering', label: 'Pemesanan' },
              { id: 'delivery', label: 'Pengiriman' },
              { id: 'flower-care', label: 'Perawatan Bunga' },
              { id: 'payment', label: 'Pembayaran' },
            ].map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveFaqCategory(tab.id as any)}
                className={`px-4 py-2 rounded-full text-xs font-medium border transition-all ${
                  activeFaqCategory === tab.id
                    ? 'bg-lily-charcoal text-white border-lily-charcoal shadow-soft'
                    : 'bg-white text-lily-charcoal border-lily-border hover:bg-lily-cream'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* FAQ Accordion List */}
          <div className="max-w-3xl mx-auto space-y-3">
            {filteredFaqs.map((faq, idx) => (
              <div
                key={idx}
                className="bg-white rounded-2xl border border-lily-border/80 overflow-hidden shadow-soft transition-all"
              >
                <button
                  onClick={() => setExpandedFaqIndex(expandedFaqIndex === idx ? null : idx)}
                  className="w-full p-5 text-left flex items-center justify-between gap-4 font-serif text-base sm:text-lg text-lily-charcoal font-medium hover:text-lily-natural-green transition-colors"
                >
                  <span>{faq.question}</span>
                  {expandedFaqIndex === idx ? (
                    <ChevronUp className="w-5 h-5 shrink-0 text-lily-natural-green" />
                  ) : (
                    <ChevronDown className="w-5 h-5 shrink-0 text-lily-muted" />
                  )}
                </button>

                {expandedFaqIndex === idx && (
                  <div className="px-5 pb-5 text-xs sm:text-sm text-lily-muted leading-relaxed border-t border-lily-border/40 pt-3 animate-fade-in font-light">
                    {faq.answer}
                  </div>
                )}
              </div>
            ))}
          </div>

          {/* Need More Help Prompt */}
          <div className="text-center pt-8">
            <p className="text-xs text-lily-muted mb-3">
              Masih punya pertanyaan yang belum terjawab?
            </p>
            <Button
              variant="outline"
              size="md"
              onClick={() => onNavigate('/contact')}
              icon={<ArrowRight className="w-4 h-4" />}
              iconPosition="right"
            >
              Hubungi Tim Florist Kami
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
};
