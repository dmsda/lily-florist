import React, { useState } from 'react';
import { SeoHelmet } from '../components/ui/SeoHelmet';
import { useCart } from '../context/CartContext';
import { formatIDR } from '../utils/currency';
import confetti from 'canvas-confetti';
import { 
  CheckCircle2, 
  ArrowLeft, 
  ArrowRight, 
  CreditCard, 
  Truck, 
  User, 
  Gift, 
  QrCode, 
  Smartphone, 
  Building2, 
  ShoppingBag, 
  Sparkles,
} from 'lucide-react';
import { Button } from '../components/ui/Button';
import { motion } from 'framer-motion';

interface CheckoutPageProps {
  onNavigate: (path: string) => void;
}

export const CheckoutPage: React.FC<CheckoutPageProps> = ({ onNavigate }) => {
  const { items, subtotal, deliveryFee, discount, total, clearCart } = useCart();

  // Wizard step: 1 (Info), 2 (Delivery & Gift), 3 (Payment), 4 (Confirmation)
  const [step, setStep] = useState<1 | 2 | 3 | 4>(1);
  const [generatedOrderNumber, setGeneratedOrderNumber] = useState<string>('');

  // Form State
  const [formData, setFormData] = useState({
    // Step 1: Customer
    fullName: 'Sarah Wijaya',
    phone: '081298765432',
    email: 'sarah.wijaya@example.com',
    address: 'Jl. Senopati Dalam No. 18, RT 05/RW 03',
    city: 'Jakarta Selatan',
    postalCode: '12190',

    // Step 2: Delivery & Gift
    deliveryDate: new Date().toISOString().split('T')[0],
    preferredTime: 'afternoon' as 'morning' | 'afternoon' | 'evening',
    deliveryNotes: 'Tolong titipkan di pos sekuriti jika penerima sedang meeting.',
    isGift: true,
    recipientName: 'Nadia Michelle',
    recipientPhone: '081345678901',
    greetingMessage: 'Happy 5th Anniversary my love! Semoga cinta kita selalu mekar seindah bunga lily ini. ❤️',

    // Step 3: Payment
    paymentMethod: 'qris' as 'bank_transfer' | 'qris' | 'ewallet',
    selectedBank: 'bca' as 'bca' | 'mandiri' | 'bni',
    selectedEwallet: 'gopay' as 'gopay' | 'ovo' | 'dana',
  });

  const handleInputChange = (field: string, value: any) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  const handlePlaceOrder = () => {
    const orderId = `LF-2026-${Math.floor(10000 + Math.random() * 90000)}`;
    setGeneratedOrderNumber(orderId);
    setStep(4);
    clearCart();

    // Trigger soft confetti celebration
    try {
      confetti({
        particleCount: 50,
        spread: 60,
        origin: { y: 0.6 },
        colors: ['#FFD4D4', '#AACB73', '#FFFFE8', '#2C3327']
      });
    } catch (e) {
      // ignore in tests
    }
  };

  // If cart empty and not on confirmation step
  if (items.length === 0 && step !== 4) {
    return (
      <div className="bg-lily-cream min-h-screen py-20">
        <div className="max-w-md mx-auto px-4 text-center bg-white p-10 rounded-3xl border border-lily-border shadow-soft space-y-4">
          <div className="w-24 h-24 mx-auto">
            <img src="/images/illustrations/empty-cart.svg" alt="" className="w-full h-full object-contain" />
          </div>
          <h2 className="font-serif text-2xl text-lily-charcoal font-normal">
            Your bouquet bag is waiting.
          </h2>
          <p className="text-xs text-lily-muted font-light">
            Pilih bunga segar favoritmu terlebih dahulu sebelum melanjutkan ke proses checkout.
          </p>
          <Button variant="primary" size="md" onClick={() => onNavigate('/shop')}>
            Explore Flowers
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-lily-cream min-h-screen pb-24">
      <SeoHelmet
        title="Checkout Pesanan Bunga | Lily Florist"
        description="Selesaikan pesanan bunga segar Anda di Lily Florist dengan pengiriman Same Day Delivery cepat dan aman."
        canonicalPath="/checkout"
      />

      {/* Header Bar */}
      <div className="bg-white border-b border-lily-border/60 py-6">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between">
          <button
            onClick={() => onNavigate('/shop')}
            className="inline-flex items-center gap-2 text-xs font-semibold text-lily-charcoal hover:text-lily-natural-green transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Kembali ke Belanja</span>
          </button>

          <h1 className="font-serif text-xl font-bold text-lily-charcoal">
            Lily Florist Checkout
          </h1>

          <div className="text-xs text-lily-muted flex items-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-lily-natural-green" />
            <span>Prototype Mock Order</span>
          </div>
        </div>
      </div>

      {/* Main Checkout Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-8">
        {step !== 4 ? (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
            {/* Left: Step Form Wizard */}
            <div className="lg:col-span-8 space-y-6">
              {/* Step Navigation Pill */}
              <div className="flex items-center justify-between p-4 bg-white rounded-2xl border border-lily-border/60 shadow-soft text-xs font-semibold">
                <div className={`flex items-center gap-2 ${step >= 1 ? 'text-lily-charcoal' : 'text-lily-muted'}`}>
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= 1 ? 'bg-lily-charcoal text-white' : 'bg-lily-border text-lily-muted'}`}>
                    1
                  </span>
                  <span>Informasi</span>
                </div>
                <span className="text-lily-border">→</span>
                <div className={`flex items-center gap-2 ${step >= 2 ? 'text-lily-charcoal' : 'text-lily-muted'}`}>
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= 2 ? 'bg-lily-charcoal text-white' : 'bg-lily-border text-lily-muted'}`}>
                    2
                  </span>
                  <span>Pengiriman & Pesan</span>
                </div>
                <span className="text-lily-border">→</span>
                <div className={`flex items-center gap-2 ${step >= 3 ? 'text-lily-charcoal' : 'text-lily-muted'}`}>
                  <span className={`w-6 h-6 rounded-full flex items-center justify-center text-xs ${step >= 3 ? 'bg-lily-charcoal text-white' : 'bg-lily-border text-lily-muted'}`}>
                    3
                  </span>
                  <span>Pembayaran</span>
                </div>
              </div>

              {/* STEP 1: Customer Information */}
              {step === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 sm:p-8 bg-white rounded-3xl border border-lily-border shadow-soft space-y-6"
                >
                  <div className="flex items-center gap-2.5 pb-3 border-b border-lily-border/60">
                    <User className="w-5 h-5 text-lily-natural-green" />
                    <h3 className="font-serif text-xl font-bold text-lily-charcoal">
                      Data Pemesan
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-lily-charcoal block mb-1">
                        Nama Lengkap
                      </label>
                      <input
                        type="text"
                        value={formData.fullName}
                        onChange={(e) => handleInputChange('fullName', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-lily-border text-sm focus:outline-none focus:border-lily-charcoal"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-lily-charcoal block mb-1">
                        Nomor WhatsApp / Telepon
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => handleInputChange('phone', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-lily-border text-sm focus:outline-none focus:border-lily-charcoal"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-xs font-bold text-lily-charcoal block mb-1">
                        Email (untuk konfirmasi pesanan)
                      </label>
                      <input
                        type="email"
                        value={formData.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-lily-border text-sm focus:outline-none focus:border-lily-charcoal"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-xs font-bold text-lily-charcoal block mb-1">
                        Alamat Pengiriman Lengkap
                      </label>
                      <textarea
                        rows={2}
                        value={formData.address}
                        onChange={(e) => handleInputChange('address', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-lily-border text-sm focus:outline-none focus:border-lily-charcoal resize-none"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-lily-charcoal block mb-1">
                        Kota / Area
                      </label>
                      <input
                        type="text"
                        value={formData.city}
                        onChange={(e) => handleInputChange('city', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-lily-border text-sm focus:outline-none focus:border-lily-charcoal"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-lily-charcoal block mb-1">
                        Kode Pos
                      </label>
                      <input
                        type="text"
                        value={formData.postalCode}
                        onChange={(e) => handleInputChange('postalCode', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-lily-border text-sm focus:outline-none focus:border-lily-charcoal"
                      />
                    </div>
                  </div>

                  <div className="pt-4 flex justify-end">
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={() => setStep(2)}
                      icon={<ArrowRight className="w-4 h-4 text-lily-pink" />}
                      iconPosition="right"
                    >
                      Lanjut ke Pengiriman
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* STEP 2: Delivery Schedule & Gift Card */}
              {step === 2 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 sm:p-8 bg-white rounded-3xl border border-lily-border shadow-soft space-y-6"
                >
                  <div className="flex items-center gap-2.5 pb-3 border-b border-lily-border/60">
                    <Truck className="w-5 h-5 text-lily-natural-green" />
                    <h3 className="font-serif text-xl font-bold text-lily-charcoal">
                      Jadwal Pengiriman & Hadiah
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-xs font-bold text-lily-charcoal block mb-1">
                        Tanggal Pengiriman
                      </label>
                      <input
                        type="date"
                        value={formData.deliveryDate}
                        onChange={(e) => handleInputChange('deliveryDate', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-lily-border text-sm focus:outline-none focus:border-lily-charcoal"
                      />
                    </div>

                    <div>
                      <label className="text-xs font-bold text-lily-charcoal block mb-1">
                        Slot Waktu Pengiriman
                      </label>
                      <select
                        value={formData.preferredTime}
                        onChange={(e) => handleInputChange('preferredTime', e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl border border-lily-border text-sm focus:outline-none focus:border-lily-charcoal bg-white"
                      >
                        <option value="morning">Pagi (09.00 - 12.00 WIB)</option>
                        <option value="afternoon">Siang (13.00 - 16.00 WIB)</option>
                        <option value="evening">Sore (16.00 - 19.00 WIB)</option>
                      </select>
                    </div>

                    <div className="sm:col-span-2">
                      <label className="text-xs font-bold text-lily-charcoal block mb-1">
                        Catatan Khusus untuk Kurir
                      </label>
                      <input
                        type="text"
                        value={formData.deliveryNotes}
                        onChange={(e) => handleInputChange('deliveryNotes', e.target.value)}
                        placeholder="Contoh: Titipkan di satpam jika tidak ada orang"
                        className="w-full px-4 py-2.5 rounded-xl border border-lily-border text-sm focus:outline-none focus:border-lily-charcoal"
                      />
                    </div>
                  </div>

                  {/* Gift Info Box */}
                  <div className="p-5 rounded-2xl bg-lily-cream/50 border border-lily-border space-y-4">
                    <label className="flex items-center justify-between cursor-pointer">
                      <div className="flex items-center gap-2 text-sm font-bold text-lily-charcoal">
                        <Gift className="w-4 h-4 text-rose-500" />
                        <span>Kirim sebagai Hadiah untuk Orang Lain</span>
                      </div>
                      <input
                        type="checkbox"
                        checked={formData.isGift}
                        onChange={(e) => handleInputChange('isGift', e.target.checked)}
                        className="w-4 h-4 accent-lily-charcoal rounded cursor-pointer"
                      />
                    </label>

                    {formData.isGift && (
                      <div className="space-y-3 pt-3 border-t border-lily-border/60">
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                          <div>
                            <label className="text-xs font-semibold text-lily-muted block mb-1">
                              Nama Penerima Hadiah
                            </label>
                            <input
                              type="text"
                              value={formData.recipientName}
                              onChange={(e) => handleInputChange('recipientName', e.target.value)}
                              className="w-full px-3.5 py-2 rounded-xl border border-lily-border text-xs focus:outline-none focus:border-lily-charcoal bg-white"
                            />
                          </div>
                          <div>
                            <label className="text-xs font-semibold text-lily-muted block mb-1">
                              Nomor Telepon Penerima
                            </label>
                            <input
                              type="tel"
                              value={formData.recipientPhone}
                              onChange={(e) => handleInputChange('recipientPhone', e.target.value)}
                              className="w-full px-3.5 py-2 rounded-xl border border-lily-border text-xs focus:outline-none focus:border-lily-charcoal bg-white"
                            />
                          </div>
                        </div>

                        <div>
                          <label className="text-xs font-semibold text-lily-muted block mb-1">
                            Pesan Kartu Ucapan Handcrafted
                          </label>
                          <textarea
                            rows={3}
                            value={formData.greetingMessage}
                            onChange={(e) => handleInputChange('greetingMessage', e.target.value)}
                            className="w-full px-3.5 py-2 rounded-xl border border-lily-border text-xs focus:outline-none focus:border-lily-charcoal bg-white resize-none"
                          />
                        </div>
                      </div>
                    )}
                  </div>

                  <div className="pt-4 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(1)}
                      className="px-5 py-2.5 rounded-full border border-lily-border text-xs font-semibold text-lily-charcoal hover:bg-lily-cream transition-colors"
                    >
                      Kembali
                    </button>
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={() => setStep(3)}
                      icon={<ArrowRight className="w-4 h-4 text-lily-pink" />}
                      iconPosition="right"
                    >
                      Lanjut ke Pembayaran
                    </Button>
                  </div>
                </motion.div>
              )}

              {/* STEP 3: Payment Method Simulation */}
              {step === 3 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="p-6 sm:p-8 bg-white rounded-3xl border border-lily-border shadow-soft space-y-6"
                >
                  <div className="flex items-center gap-2.5 pb-3 border-b border-lily-border/60">
                    <CreditCard className="w-5 h-5 text-lily-natural-green" />
                    <h3 className="font-serif text-xl font-bold text-lily-charcoal">
                      Metode Pembayaran (Mockup)
                    </h3>
                  </div>

                  <div className="space-y-3">
                    {/* QRIS */}
                    <div
                      onClick={() => handleInputChange('paymentMethod', 'qris')}
                      className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                        formData.paymentMethod === 'qris'
                          ? 'border-lily-charcoal bg-lily-pink/15 shadow-soft'
                          : 'border-lily-border hover:border-lily-natural-green/60'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-lily-charcoal text-white flex items-center justify-center">
                          <QrCode className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-lily-charcoal">QRIS Instant Pay</p>
                          <p className="text-xs text-lily-muted">BCA, GoPay, OVO, ShopeePay, Dana</p>
                        </div>
                      </div>
                      <input
                        type="radio"
                        name="payMethod"
                        checked={formData.paymentMethod === 'qris'}
                        readOnly
                        className="w-4 h-4 accent-lily-charcoal cursor-pointer"
                      />
                    </div>

                    {/* Bank Transfer */}
                    <div
                      onClick={() => handleInputChange('paymentMethod', 'bank_transfer')}
                      className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                        formData.paymentMethod === 'bank_transfer'
                          ? 'border-lily-charcoal bg-lily-pink/15 shadow-soft'
                          : 'border-lily-border hover:border-lily-natural-green/60'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-lily-charcoal text-white flex items-center justify-center">
                          <Building2 className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-lily-charcoal">Transfer Virtual Account</p>
                          <p className="text-xs text-lily-muted">BCA, Mandiri, BNI, BRI</p>
                        </div>
                      </div>
                      <input
                        type="radio"
                        name="payMethod"
                        checked={formData.paymentMethod === 'bank_transfer'}
                        readOnly
                        className="w-4 h-4 accent-lily-charcoal cursor-pointer"
                      />
                    </div>

                    {/* E-Wallet */}
                    <div
                      onClick={() => handleInputChange('paymentMethod', 'ewallet')}
                      className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between ${
                        formData.paymentMethod === 'ewallet'
                          ? 'border-lily-charcoal bg-lily-pink/15 shadow-soft'
                          : 'border-lily-border hover:border-lily-natural-green/60'
                      }`}
                    >
                      <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-xl bg-lily-charcoal text-white flex items-center justify-center">
                          <Smartphone className="w-5 h-5" />
                        </div>
                        <div>
                          <p className="text-sm font-bold text-lily-charcoal">E-Wallet Direct</p>
                          <p className="text-xs text-lily-muted">GoPay, OVO, Dana</p>
                        </div>
                      </div>
                      <input
                        type="radio"
                        name="payMethod"
                        checked={formData.paymentMethod === 'ewallet'}
                        readOnly
                        className="w-4 h-4 accent-lily-charcoal cursor-pointer"
                      />
                    </div>
                  </div>

                  <div className="p-4 rounded-2xl bg-lily-cream border border-lily-border text-xs text-lily-charcoal space-y-1">
                    <p className="font-bold flex items-center gap-1.5 text-lily-natural-green">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Mode Prototype Frontend</span>
                    </p>
                    <p className="text-lily-muted">
                      Ini adalah simulasi pemesanan. Tidak ada penagihan uang asli. Tombol di bawah akan langsung menyimulasikan konfirmasi pesanan berhasil.
                    </p>
                  </div>

                  <div className="pt-4 flex items-center justify-between">
                    <button
                      type="button"
                      onClick={() => setStep(2)}
                      className="px-5 py-2.5 rounded-full border border-lily-border text-xs font-semibold text-lily-charcoal hover:bg-lily-cream transition-colors"
                    >
                      Kembali
                    </button>
                    <Button
                      variant="primary"
                      size="lg"
                      onClick={handlePlaceOrder}
                      icon={<Sparkles className="w-4 h-4 text-lily-pink" />}
                    >
                      Place Order ({formatIDR(total)})
                    </Button>
                  </div>
                </motion.div>
              )}
            </div>

            {/* Right: Order Summary Sticky Card */}
            <div className="lg:col-span-4">
              <div className="bg-white p-6 rounded-3xl border border-lily-border shadow-soft sticky top-28 space-y-4">
                <div className="flex items-center gap-2 pb-3 border-b border-lily-border/60">
                  <ShoppingBag className="w-4 h-4 text-lily-natural-green" />
                  <h3 className="font-serif text-lg font-bold text-lily-charcoal">
                    Ringkasan Pesanan
                  </h3>
                </div>

                {/* Items preview list */}
                <div className="max-h-60 overflow-y-auto space-y-3 divide-y divide-lily-border/40 pr-1">
                  {items.map((item) => (
                    <div key={item.id} className="pt-3 first:pt-0 flex gap-3 text-xs">
                      <img
                        src={item.product.image}
                        alt={item.product.name}
                        className="w-14 h-16 rounded-xl object-cover border border-lily-border/60 shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <p className="font-bold text-lily-charcoal truncate font-serif">
                          {item.product.name}
                        </p>
                        <p className="text-lily-muted text-[11px]">
                          {item.size} • Qty: {item.quantity}
                        </p>
                        <p className="font-bold text-lily-charcoal mt-1">
                          {formatIDR(item.price * item.quantity)}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>

                {/* Costs breakdown */}
                <div className="pt-4 border-t border-lily-border/60 space-y-2 text-xs text-lily-charcoal">
                  <div className="flex justify-between">
                    <span className="text-lily-muted">Subtotal Produk</span>
                    <span>{formatIDR(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-lily-muted">Ongkos Kirim</span>
                    <span>{deliveryFee === 0 ? <strong className="text-emerald-700">GRATIS</strong> : formatIDR(deliveryFee)}</span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-emerald-700 font-medium">
                      <span>Diskon Promo</span>
                      <span>-{formatIDR(discount)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-base font-bold pt-3 border-t border-lily-border text-lily-charcoal">
                    <span>Total Pembayaran</span>
                    <span>{formatIDR(total)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        ) : (
          /* Step 4: Order Confirmation Success Screen */
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="max-w-2xl mx-auto bg-white rounded-3xl p-8 sm:p-12 border border-lily-border shadow-card text-center space-y-6"
          >
            <div className="w-28 h-28 mx-auto">
              <img src="/images/illustrations/order-success.svg" alt="" className="w-full h-full object-contain" />
            </div>

            <div className="space-y-2">
              <h2 className="font-serif text-3xl sm:text-4xl text-lily-charcoal font-normal">
                Your flowers are on their way.
              </h2>
              <p className="text-sm sm:text-base text-lily-muted font-light max-w-lg mx-auto">
                Thank you for choosing Lily Florist. Rangkaian bungamu sedang disiapkan oleh artisan florist kami dengan penuh cinta.
              </p>
            </div>

            {/* Order Receipt Badge */}
            <div className="p-6 rounded-2xl bg-lily-cream border border-lily-border/80 text-left space-y-3 text-xs">
              <div className="flex items-center justify-between pb-3 border-b border-lily-border/60">
                <span className="text-lily-muted">Nomor Pesanan:</span>
                <span className="font-mono font-bold text-sm text-lily-charcoal">{generatedOrderNumber || 'LF-2026-00124'}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-lily-muted">Penerima:</span>
                <span className="font-semibold text-lily-charcoal">{formData.isGift ? formData.recipientName : formData.fullName}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-lily-muted">Jadwal Pengiriman:</span>
                <span className="font-semibold text-lily-charcoal">{formData.deliveryDate} ({formData.preferredTime})</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-lily-muted">Metode Pembayaran:</span>
                <span className="font-semibold text-lily-charcoal uppercase">{formData.paymentMethod} (Simulated Success)</span>
              </div>
              <div className="flex items-center justify-between pt-2 border-t border-lily-border/60">
                <span className="text-lily-muted">Status:</span>
                <span className="inline-flex items-center gap-1 font-bold text-emerald-700">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Pesanan Dikonfirmasi</span>
                </span>
              </div>
            </div>

            {/* Support info & Action */}
            <div className="space-y-4 pt-4">
              <p className="text-xs text-lily-muted">
                Konfirmasi dan pelacakan kurir telah disimulasikan dikirim ke WhatsApp <strong className="text-lily-charcoal">{formData.phone}</strong>.
              </p>

              <div className="flex flex-wrap items-center justify-center gap-4">
                <Button variant="primary" size="lg" onClick={() => onNavigate('/shop')}>
                  Continue Shopping
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={() => onNavigate('/')}
                >
                  Kembali ke Beranda
                </Button>
              </div>
            </div>
          </motion.div>
        )}
      </main>
    </div>
  );
};
