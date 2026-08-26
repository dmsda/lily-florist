import React, { useState } from 'react';
import { SeoHelmet } from '../components/ui/SeoHelmet';
import { useToast } from '../context/ToastContext';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  Sparkles, 
  MessageSquare,
  ExternalLink
} from 'lucide-react';
import { InstagramIcon } from '../components/ui/Icons';
import { Button } from '../components/ui/Button';

interface ContactPageProps {
  onNavigate?: (path: string) => void;
}

export const ContactPage: React.FC<ContactPageProps> = () => {
  const { showToast } = useToast();

  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    subject: 'Pemesanan Custom Bouquet',
    message: '',
  });

  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      showToast('Mohon lengkapi semua data formulir', 'info');
      return;
    }

    setIsSubmitted(true);
    showToast("Thanks! We'll get back to you soon. 🌷", 'success');
  };

  return (
    <div className="bg-lily-cream min-h-screen pb-24">
      <SeoHelmet
        title="Hubungi Kami | Lily Florist - Senopati Jakarta"
        description="Hubungi tim Lily Florist untuk konsultasi karangan bunga, pesanan kustom, atau kunjungi boutique studio kami di Senopati, Jakarta Selatan."
        keywords="kontak lily florist, whatsapp florist jakarta, lokasi toko bunga senopati, florist jakarta selatan"
        canonicalPath="/contact"
      />

      {/* Hero Header */}
      <section className="bg-white border-b border-lily-border/60 py-16 md:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-lily-pink text-lily-charcoal text-xs font-bold uppercase tracking-wider">
            <Sparkles className="w-3.5 h-3.5" />
            <span>We'd Love To Hear From You</span>
          </div>

          <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl text-lily-charcoal font-normal leading-tight">
            Contact Lily Florist
          </h1>

          <p className="text-base sm:text-lg text-lily-muted leading-relaxed max-w-xl mx-auto font-light">
            Punya pertanyaan mengenai rangkaian bunga, pesanan khusus, atau acara pernikahan? Tim florist kami siap membantu Anda dengan sepenuh hati.
          </p>
        </div>
      </section>

      {/* Content Layout: Info + Form */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Left: Contact Info Cards */}
          <div className="lg:col-span-5 space-y-6 text-left">
            <div className="bg-white p-8 rounded-3xl border border-lily-border shadow-soft space-y-6">
              <h2 className="font-serif text-2xl text-lily-charcoal font-semibold pb-4 border-b border-lily-border/60">
                Boutique Studio Information
              </h2>

              <div className="space-y-5 text-xs sm:text-sm">
                {/* Location */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-lily-cream flex items-center justify-center text-lily-charcoal shrink-0 border border-lily-border">
                    <MapPin className="w-5 h-5 text-lily-natural-green" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lily-charcoal">Lokasi Studio</h3>
                    <p className="text-lily-muted mt-0.5 leading-relaxed">
                      Jl. Senopati No. 42, Kebayoran Baru, Jakarta Selatan, DKI Jakarta 12190
                    </p>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-lily-cream flex items-center justify-center text-lily-charcoal shrink-0 border border-lily-border">
                    <Phone className="w-5 h-5 text-lily-natural-green" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lily-charcoal">WhatsApp Direct</h3>
                    <a
                      href="https://wa.me/6281234567890"
                      target="_blank"
                      rel="noreferrer"
                      className="text-lily-natural-green font-semibold hover:underline mt-0.5 inline-flex items-center gap-1"
                    >
                      <span>+62 812-3456-7890</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                    <p className="text-lily-muted text-[11px]">Respon cepat dalam hitungan menit</p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-lily-cream flex items-center justify-center text-lily-charcoal shrink-0 border border-lily-border">
                    <Mail className="w-5 h-5 text-lily-natural-green" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lily-charcoal">Email Resmi</h3>
                    <a
                      href="mailto:hello@lilyflorist.com"
                      className="text-lily-charcoal font-medium hover:text-lily-natural-green mt-0.5 block"
                    >
                      hello@lilyflorist.com
                    </a>
                  </div>
                </div>

                {/* Instagram */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-2xl bg-lily-cream flex items-center justify-center text-lily-charcoal shrink-0 border border-lily-border">
                    <InstagramIcon className="w-5 h-5 text-lily-natural-green" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lily-charcoal">Instagram</h3>
                    <a
                      href="https://instagram.com/lilyflorist"
                      target="_blank"
                      rel="noreferrer"
                      className="text-lily-natural-green font-semibold hover:underline mt-0.5 block"
                    >
                      @lilyflorist
                    </a>
                  </div>
                </div>

                {/* Opening Hours */}
                <div className="flex items-start gap-4 pt-2 border-t border-lily-border/60">
                  <div className="w-10 h-10 rounded-2xl bg-lily-pink/50 flex items-center justify-center text-lily-charcoal shrink-0 border border-lily-pink-dark/30">
                    <Clock className="w-5 h-5 text-lily-charcoal" />
                  </div>
                  <div>
                    <h3 className="font-bold text-lily-charcoal">Jam Operasional</h3>
                    <p className="text-lily-muted mt-0.5">
                      Senin - Minggu: 08.00 - 21.00 WIB
                    </p>
                    <p className="text-emerald-700 font-semibold text-[11px] mt-0.5">
                      • Buka setiap hari termasuk hari libur
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Google Maps Visual Embed Mock */}
            <div className="bg-white p-4 rounded-3xl border border-lily-border shadow-soft overflow-hidden">
              <div className="relative rounded-2xl overflow-hidden aspect-[16/9] bg-lily-cream">
                <iframe
                  title="Peta Lokasi Lily Florist"
                  src="https://maps.google.com/maps?q=Senopati%20Jakarta%20Selatan&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  className="w-full h-full border-0"
                  loading="lazy"
                />
              </div>
              <p className="text-center text-xs text-lily-muted mt-2">
                📍 Senopati Floral Studio • Parkir Tersedia
              </p>
            </div>
          </div>

          {/* Right: Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white p-8 sm:p-10 rounded-3xl border border-lily-border shadow-soft space-y-6">
              <div className="flex items-center gap-2 pb-3 border-b border-lily-border/60">
                <MessageSquare className="w-5 h-5 text-lily-natural-green" />
                <h2 className="font-serif text-2xl text-lily-charcoal font-semibold">
                  Kirimkan Pesan Anda
                </h2>
              </div>

              {isSubmitted ? (
                <div className="p-8 rounded-2xl bg-lily-cream border border-lily-border text-center space-y-4 animate-fade-in">
                  <div className="w-16 h-16 rounded-full bg-lily-pink/40 flex items-center justify-center text-3xl mx-auto">
                    🌷
                  </div>
                  <h3 className="font-serif text-2xl text-lily-charcoal">
                    Thanks! We'll get back to you soon.
                  </h3>
                  <p className="text-xs sm:text-sm text-lily-muted max-w-sm mx-auto">
                    Pesanmu telah kami terima. Tim florist Lily Florist akan membalas melalui email atau WhatsApp dalam 1x24 jam.
                  </p>
                  <Button
                    variant="primary"
                    size="md"
                    onClick={() => {
                      setIsSubmitted(false);
                      setForm({
                        name: '',
                        email: '',
                        phone: '',
                        subject: 'Pemesanan Custom Bouquet',
                        message: '',
                      });
                    }}
                  >
                    Kirim Pesan Lainnya
                  </Button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-xs sm:text-sm">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="font-bold text-lily-charcoal block mb-1">Nama Lengkap *</label>
                      <input
                        type="text"
                        required
                        value={form.name}
                        onChange={(e) => setForm({ ...form, name: e.target.value })}
                        placeholder="Contoh: Jessica Angeline"
                        className="w-full px-4 py-2.5 rounded-xl border border-lily-border bg-lily-cream/20 text-lily-charcoal focus:outline-none focus:border-lily-charcoal"
                      />
                    </div>
                    <div>
                      <label className="font-bold text-lily-charcoal block mb-1">Nomor WhatsApp *</label>
                      <input
                        type="tel"
                        required
                        value={form.phone}
                        onChange={(e) => setForm({ ...form, phone: e.target.value })}
                        placeholder="Contoh: 081234567890"
                        className="w-full px-4 py-2.5 rounded-xl border border-lily-border bg-lily-cream/20 text-lily-charcoal focus:outline-none focus:border-lily-charcoal"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="font-bold text-lily-charcoal block mb-1">Alamat Email *</label>
                    <input
                      type="email"
                      required
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="Contoh: jessica@example.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-lily-border bg-lily-cream/20 text-lily-charcoal focus:outline-none focus:border-lily-charcoal"
                    />
                  </div>

                  <div>
                    <label className="font-bold text-lily-charcoal block mb-1">Topik Pesan</label>
                    <select
                      value={form.subject}
                      onChange={(e) => setForm({ ...form, subject: e.target.value })}
                      className="w-full px-4 py-2.5 rounded-xl border border-lily-border bg-lily-cream/20 text-lily-charcoal focus:outline-none focus:border-lily-charcoal"
                    >
                      <option value="Pemesanan Custom Bouquet">Pemesanan Custom Bouquet</option>
                      <option value="Pertanyaan Status Pengiriman">Pertanyaan Status Pengiriman</option>
                      <option value="Dekorasi Acara / Pernikahan">Dekorasi Acara / Pernikahan</option>
                      <option value="Kerjasama Korporat / Bulk Order">Kerjasama Korporat / Bulk Order</option>
                      <option value="Lainnya">Lainnya</option>
                    </select>
                  </div>

                  <div>
                    <label className="font-bold text-lily-charcoal block mb-1">Pesan Lengkap *</label>
                    <textarea
                      rows={5}
                      required
                      value={form.message}
                      onChange={(e) => setForm({ ...form, message: e.target.value })}
                      placeholder="Ceritakan detail rangkaian bunga atau pertanyaan yang ingin Anda sampaikan..."
                      className="w-full px-4 py-2.5 rounded-xl border border-lily-border bg-lily-cream/20 text-lily-charcoal focus:outline-none focus:border-lily-charcoal resize-none"
                    />
                  </div>

                  <div className="pt-2">
                    <Button
                      variant="primary"
                      size="lg"
                      type="submit"
                      icon={<Send className="w-4 h-4 text-lily-pink" />}
                      iconPosition="right"
                      className="w-full sm:w-auto"
                    >
                      Send Message
                    </Button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  );
};
