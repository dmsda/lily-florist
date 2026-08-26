import React, { useState } from 'react';
import { SeoHelmet } from '../components/ui/SeoHelmet';
import { products } from '../data/products';
import { useCart } from '../context/CartContext';
import { useWishlist } from '../context/WishlistContext';
import { formatIDR } from '../utils/currency';
import { Rating } from '../components/ui/Rating';
import { Badge } from '../components/ui/Badge';
import { Button } from '../components/ui/Button';
import { ProductCard } from '../components/product/ProductCard';
import { 
  Heart, 
  ShoppingBag, 
  Truck, 
  ShieldCheck, 
  Sparkles, 
  Plus, 
  Minus, 
  MessageSquare, 
  ChevronDown, 
  ChevronUp, 
  ArrowLeft,
  Ruler,
  Flower,
  Check
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ProductDetailPageProps {
  slug: string;
  onNavigate: (path: string) => void;
}

export const ProductDetailPage: React.FC<ProductDetailPageProps> = ({
  slug,
  onNavigate,
}) => {
  const product = products.find((p) => p.slug === slug) || products[0];
  const { addToCart } = useCart();
  const { toggleWishlist, isInWishlist } = useWishlist();

  // Local state for product options
  const [selectedImage, setSelectedImage] = useState(product.gallery[0] || product.image);
  const [selectedSize, setSelectedSize] = useState<"Small" | "Medium" | "Large">("Medium");
  const [quantity, setQuantity] = useState(1);
  const [hasGreetingCard, setHasGreetingCard] = useState(true);
  const [recipientName, setRecipientName] = useState('');
  const [greetingMessage, setGreetingMessage] = useState('');
  const [openAccordion, setOpenAccordion] = useState<'care' | 'delivery' | 'flowers' | null>('flowers');
  const [isAddedToast, setIsAddedToast] = useState(false);

  // Reset state when product changes
  React.useEffect(() => {
    setSelectedImage(product.gallery[0] || product.image);
    setSelectedSize("Medium");
    setQuantity(1);
    setRecipientName('');
    setGreetingMessage('');
    setOpenAccordion('flowers');
    setIsAddedToast(false);
  }, [product.id]);

  const isFavorite = isInWishlist(product.id);

  // Price adjustment by size
  let currentPrice = product.price;
  if (selectedSize === "Small") currentPrice = Math.round(product.price * 0.85);
  if (selectedSize === "Large") currentPrice = Math.round(product.price * 1.25);

  const handleAddToCart = () => {
    addToCart(
      product,
      selectedSize,
      quantity,
      hasGreetingCard,
      recipientName,
      greetingMessage
    );
    setIsAddedToast(true);
    setTimeout(() => setIsAddedToast(false), 2000);
  };

  const handleBuyNow = () => {
    addToCart(
      product,
      selectedSize,
      quantity,
      hasGreetingCard,
      recipientName,
      greetingMessage
    );
    onNavigate('/checkout');
  };

  // Related products from same category or random
  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.flowerType === product.flowerType))
    .slice(0, 4);

  // JSON-LD Product Schema for AI SEO
  const productSchema = {
    "@context": "https://schema.org/",
    "@type": "Product",
    "name": product.name,
    "image": product.image,
    "description": product.description,
    "brand": {
      "@type": "Brand",
      "name": "Lily Florist"
    },
    "offers": {
      "@type": "Offer",
      "url": `https://lilyflorist.com/product/${product.slug}`,
      "priceCurrency": "IDR",
      "price": currentPrice,
      "availability": "https://schema.org/InStock",
      "seller": {
        "@type": "Organization",
        "name": "Lily Florist"
      }
    },
    "aggregateRating": {
      "@type": "AggregateRating",
      "ratingValue": product.rating,
      "reviewCount": product.reviewCount
    }
  };

  return (
    <div className="bg-lily-cream min-h-screen pb-24">
      <SeoHelmet
        title={`${product.name} | Lily Florist`}
        description={`${product.shortDescription} Pesan ${product.name} di Lily Florist dengan Same Day Delivery.`}
        keywords={`${product.name}, buket ${product.flowerType}, florist jakarta, buket ${product.category}`}
        canonicalPath={`/product/${product.slug}`}
        ogImage={product.image}
        schema={productSchema}
      />

      {/* Breadcrumb / Back Bar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        <button
          onClick={() => onNavigate('/shop')}
          className="inline-flex items-center gap-2 text-xs font-semibold text-lily-muted hover:text-lily-charcoal transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Katalog Bunga</span>
        </button>
      </div>

      {/* Main Product Layout */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 bg-white rounded-3xl p-6 sm:p-10 border border-lily-border shadow-soft">
          {/* Left: Gallery */}
          <div className="lg:col-span-6 space-y-4">
            {/* Main Stage Image with Crossfade */}
            <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-lily-cream/40 border border-lily-border/60 shadow-soft">
              <AnimatePresence mode="wait">
                <motion.img
                  key={selectedImage}
                  src={selectedImage}
                  alt={product.name}
                  initial={{ opacity: 0.4 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0.4 }}
                  transition={{ duration: 0.25 }}
                  className="w-full h-full object-cover object-center transform hover:scale-103 transition-transform duration-500"
                />
              </AnimatePresence>

              {product.badge && (
                <div className="absolute top-4 left-4">
                  <Badge variant={product.badge.toLowerCase() as any}>
                    {product.badge}
                  </Badge>
                </div>
              )}
              <motion.button
                whileTap={{ scale: 0.85 }}
                onClick={() => toggleWishlist(product.id, product.name)}
                aria-label="Wishlist"
                className={`absolute top-4 right-4 w-10 h-10 rounded-full flex items-center justify-center shadow-md backdrop-blur-sm transition-all cursor-pointer ${
                  isFavorite ? 'bg-rose-50 text-rose-500' : 'bg-white/90 text-lily-charcoal hover:bg-white'
                }`}
              >
                <Heart className={`w-5 h-5 ${isFavorite ? 'fill-rose-500' : ''}`} />
              </motion.button>
            </div>

            {/* Thumbnail selector */}
            <div className="flex items-center gap-3 overflow-x-auto pb-2">
              {product.gallery.map((img, idx) => (
                <button
                  key={idx}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 rounded-2xl overflow-hidden border-2 transition-all shrink-0 cursor-pointer ${
                    selectedImage === img
                      ? 'border-lily-charcoal shadow-soft scale-105'
                      : 'border-lily-border/80 opacity-70 hover:opacity-100'
                  }`}
                >
                  <img src={img} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Right: Product Details & Purchase Controls */}
          <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
            <div className="space-y-4">
              {/* Category & Rating */}
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-widest text-lily-natural-green">
                  {product.category} • {product.flowerType}
                </span>
                <Rating value={product.rating} count={product.reviewCount} size="md" />
              </div>

              {/* Title */}
              <h1 className="font-serif text-3xl sm:text-4xl text-lily-charcoal font-normal">
                {product.name}
              </h1>

              {/* Price */}
              <div className="flex items-baseline gap-3 pb-2 border-b border-lily-border/60">
                <span className="font-serif text-2xl sm:text-3xl font-bold text-lily-charcoal">
                  {formatIDR(currentPrice)}
                </span>
                {product.originalPrice && (
                  <span className="text-sm text-lily-muted line-through">
                    {formatIDR(product.originalPrice)}
                  </span>
                )}
                <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-50 text-emerald-800 font-semibold border border-emerald-200">
                  Ready Stock
                </span>
              </div>

              {/* Short Description */}
              <p className="text-sm sm:text-base text-lily-charcoal/80 leading-relaxed font-light">
                {product.description}
              </p>

              {/* Size Selector */}
              <div className="space-y-2 pt-2">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-lily-charcoal flex items-center gap-1.5">
                    <Ruler className="w-3.5 h-3.5 text-lily-natural-green" />
                    Pilih Ukuran Rangkaian:
                  </span>
                  <span className="text-lily-muted">
                    {product.dimensions[selectedSize]}
                  </span>
                </div>

                <div className="grid grid-cols-3 gap-3">
                  {product.sizes.map((sz) => (
                    <button
                      key={sz}
                      onClick={() => setSelectedSize(sz)}
                      className={`py-3 px-4 rounded-2xl border-2 text-xs font-semibold flex flex-col items-center justify-center transition-all cursor-pointer ${
                        selectedSize === sz
                          ? 'border-lily-charcoal bg-lily-pink/20 text-lily-charcoal shadow-soft'
                          : 'border-lily-border text-lily-muted hover:border-lily-charcoal hover:text-lily-charcoal'
                      }`}
                    >
                      <span>{sz}</span>
                      <span className="text-[10px] font-normal text-lily-muted mt-0.5">
                        {sz === 'Small' ? 'Petite' : sz === 'Medium' ? 'Standard' : 'Deluxe'}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Quantity Selector */}
              <div className="flex items-center justify-between pt-2">
                <span className="text-xs font-bold text-lily-charcoal">
                  Jumlah:
                </span>
                <div className="flex items-center border border-lily-border rounded-full bg-lily-cream/40 px-2 py-1">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="p-1 text-lily-charcoal hover:text-lily-natural-green transition-colors cursor-pointer"
                    aria-label="Kurangi kuantitas"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="px-4 text-xs font-bold text-lily-charcoal">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="p-1 text-lily-charcoal hover:text-lily-natural-green transition-colors cursor-pointer"
                    aria-label="Tambah kuantitas"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>

              {/* Greeting Card Toggle & Custom Message */}
              <div className="p-4 rounded-2xl bg-lily-cream/50 border border-lily-border space-y-3">
                <div className="flex items-center justify-between cursor-pointer" onClick={() => setHasGreetingCard(!hasGreetingCard)}>
                  <div className="flex items-center gap-2">
                    <MessageSquare className="w-4 h-4 text-lily-natural-green" />
                    <span className="text-xs font-bold text-lily-charcoal">
                      Sertakan Kartu Ucapan Handcrafted (Gratis)
                    </span>
                  </div>
                  <input
                    type="checkbox"
                    checked={hasGreetingCard}
                    onChange={(e) => setHasGreetingCard(e.target.checked)}
                    className="w-4 h-4 accent-lily-charcoal rounded cursor-pointer"
                  />
                </div>

                {hasGreetingCard && (
                  <div className="space-y-2 pt-2 border-t border-lily-border/60">
                    <input
                      type="text"
                      value={recipientName}
                      onChange={(e) => setRecipientName(e.target.value)}
                      placeholder="Nama Penerima (contoh: Untuk Sarah Tercinta)"
                      className="w-full px-3.5 py-2 rounded-xl border border-lily-border text-xs focus:outline-none focus:border-lily-charcoal bg-white"
                    />
                    <textarea
                      rows={2}
                      value={greetingMessage}
                      onChange={(e) => setGreetingMessage(e.target.value)}
                      placeholder="Tuliskan pesan tulusmu di sini... Kami akan menuliskannya di kartu ucapan premium."
                      className="w-full px-3.5 py-2 rounded-xl border border-lily-border text-xs focus:outline-none focus:border-lily-charcoal bg-white resize-none"
                    />
                    {greetingMessage && (
                      <div className="p-3 bg-white rounded-xl border border-dashed border-lily-border text-xs space-y-1">
                        <span className="text-[10px] font-bold text-lily-natural-green uppercase">Preview Kartu Ucapan:</span>
                        <p className="font-serif italic text-lily-charcoal">"{greetingMessage}"</p>
                        {recipientName && <p className="text-[11px] text-lily-muted text-right">— {recipientName}</p>}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>

            {/* Action CTAs */}
            <div className="space-y-3 pt-4 border-t border-lily-border/60">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={handleAddToCart}
                  icon={isAddedToast ? <Check className="w-4 h-4 text-emerald-800" /> : <ShoppingBag className="w-4 h-4 text-lily-charcoal" />}
                  iconPosition="left"
                  className="w-full"
                >
                  {isAddedToast ? 'Added to Bag!' : 'Add to Bag'}
                </Button>

                <Button
                  variant="primary"
                  size="lg"
                  onClick={handleBuyNow}
                  className="w-full"
                >
                  Buy Now
                </Button>
              </div>

              {/* Trust badges */}
              <div className="grid grid-cols-2 gap-3 pt-2">
                <div className="flex items-center gap-2 text-xs text-lily-muted p-2 rounded-xl bg-lily-cream/40">
                  <Truck className="w-4 h-4 text-lily-natural-green shrink-0" />
                  <span>Same Day Delivery</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-lily-muted p-2 rounded-xl bg-lily-cream/40">
                  <ShieldCheck className="w-4 h-4 text-lily-natural-green shrink-0" />
                  <span>100% Garansi Bunga Segar</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Accordion Tabs (Flowers included, Care tips, Delivery info) */}
        <div className="mt-10 bg-white rounded-3xl p-6 sm:p-8 border border-lily-border shadow-soft divide-y divide-lily-border/60">
          {/* Item 1: Flowers included */}
          <div className="py-4 first:pt-0">
            <button
              onClick={() => setOpenAccordion(openAccordion === 'flowers' ? null : 'flowers')}
              className="w-full flex items-center justify-between text-left font-serif text-lg font-semibold text-lily-charcoal cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Flower className="w-5 h-5 text-lily-natural-green" />
                <span>Bunga & Komposisi yang Termasuk</span>
              </div>
              {openAccordion === 'flowers' ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </button>
            {openAccordion === 'flowers' && (
              <div className="mt-3 text-xs sm:text-sm text-lily-muted leading-relaxed space-y-1.5 animate-fade-in">
                <ul className="list-disc list-inside space-y-1">
                  {product.flowersIncluded.map((f, i) => (
                    <li key={i}>{f}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Item 2: Care tips */}
          <div className="py-4">
            <button
              onClick={() => setOpenAccordion(openAccordion === 'care' ? null : 'care')}
              className="w-full flex items-center justify-between text-left font-serif text-lg font-semibold text-lily-charcoal cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-rose-400" />
                <span>Petunjuk Perawatan Bunga Segar</span>
              </div>
              {openAccordion === 'care' ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </button>
            {openAccordion === 'care' && (
              <div className="mt-3 text-xs sm:text-sm text-lily-muted leading-relaxed space-y-1.5 animate-fade-in">
                <ul className="list-disc list-inside space-y-1">
                  {product.careTips.map((tip, i) => (
                    <li key={i}>{tip}</li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {/* Item 3: Delivery information */}
          <div className="py-4 last:pb-0">
            <button
              onClick={() => setOpenAccordion(openAccordion === 'delivery' ? null : 'delivery')}
              className="w-full flex items-center justify-between text-left font-serif text-lg font-semibold text-lily-charcoal cursor-pointer"
            >
              <div className="flex items-center gap-2">
                <Truck className="w-5 h-5 text-emerald-800" />
                <span>Informasi Pengiriman & Area Layanan</span>
              </div>
              {openAccordion === 'delivery' ? <ChevronUp className="w-5 h-5" /> : <ChevronDown className="w-5 h-5" />}
            </button>
            {openAccordion === 'delivery' && (
              <div className="mt-3 text-xs sm:text-sm text-lily-muted leading-relaxed space-y-2 animate-fade-in">
                <p>
                  Kami melayani pengiriman Same Day Delivery untuk area Jakarta, Bogor, Depok, Tangerang, dan Bekasi (Jabodetabek).
                </p>
                <p>
                  Pemesanan sebelum pukul 15.00 WIB akan dikirim pada hari yang sama menggunakan kurir khusus berpendingin.
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-16">
            <div className="mb-8">
              <span className="text-xs font-bold uppercase tracking-widest text-lily-natural-green">
                Rekomendasi Lainnya
              </span>
              <h2 className="font-serif text-2xl sm:text-3xl text-lily-charcoal font-normal mt-1">
                You Might Also Love
              </h2>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
              {relatedProducts.map((rp) => (
                <ProductCard
                  key={rp.id}
                  product={rp}
                  onNavigate={(s) => onNavigate(`/product/${s}`)}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      {/* Mobile Sticky Bottom Purchase Bar */}
      <div className="fixed bottom-0 inset-x-0 p-3 bg-white/95 backdrop-blur-md border-t border-lily-border/80 shadow-elevated z-30 lg:hidden flex items-center justify-between gap-3">
        <div>
          <span className="text-[10px] text-lily-muted block">Total ({selectedSize})</span>
          <span className="font-serif text-base font-bold text-lily-charcoal">
            {formatIDR(currentPrice * quantity)}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Button
            variant="secondary"
            size="sm"
            onClick={handleAddToCart}
            className="px-4"
          >
            {isAddedToast ? 'Added!' : 'Add to Bag'}
          </Button>
          <Button
            variant="primary"
            size="sm"
            onClick={handleBuyNow}
            className="px-5"
          >
            Buy Now
          </Button>
        </div>
      </div>
    </div>
  );
};
