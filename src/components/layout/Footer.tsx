import React from 'react';
import { Flower2, Phone, Mail, MapPin, Heart } from 'lucide-react';
import { InstagramIcon } from '../ui/Icons';

interface FooterProps {
  onNavigate: (path: string) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-lily-charcoal text-lily-cream pt-16 pb-12 border-t border-lily-charcoal-dark">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-white/10">
          {/* Brand Col */}
          <div className="lg:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <span className="w-9 h-9 rounded-full bg-lily-pink text-lily-charcoal flex items-center justify-center">
                <Flower2 className="w-5 h-5" />
              </span>
              <span className="font-serif text-2xl font-semibold text-white tracking-tight">
                Lily Florist
              </span>
            </div>
            
            <p className="font-serif italic text-lily-pink text-sm">
              "Flowers That Speak From The Heart"
            </p>

            <p className="text-xs md:text-sm text-lily-cream/70 leading-relaxed max-w-sm">
              Boutique florist modern yang berdedikasi merangkai bunga segar pilihan untuk setiap momen istimewa. Dibuat dengan cinta, dikirimkan dengan kehati-hatian.
            </p>

            <div className="flex items-center gap-3 pt-2">
              <a
                href="https://instagram.com/lilyflorist"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-lily-cream hover:bg-lily-pink hover:text-lily-charcoal transition-all"
                aria-label="Instagram"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>
              <a
                href="https://wa.me/6281234567890"
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-lily-cream hover:bg-lily-natural-green hover:text-lily-charcoal transition-all"
                aria-label="WhatsApp"
              >
                <Phone className="w-4 h-4" />
              </a>
              <a
                href="mailto:hello@lilyflorist.com"
                className="w-9 h-9 rounded-full bg-white/10 flex items-center justify-center text-lily-cream hover:bg-lily-light-green hover:text-lily-charcoal transition-all"
                aria-label="Email"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 1: Shop */}
          <div className="space-y-3">
            <h4 className="font-serif text-base font-semibold text-white">
              Shop
            </h4>
            <ul className="space-y-2 text-xs md:text-sm text-lily-cream/70">
              <li>
                <button
                  onClick={() => onNavigate('/shop')}
                  className="hover:text-lily-pink transition-colors text-left"
                >
                  All Flowers
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/shop?filter=bestseller')}
                  className="hover:text-lily-pink transition-colors text-left"
                >
                  Best Sellers
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/shop?filter=new')}
                  className="hover:text-lily-pink transition-colors text-left"
                >
                  New Arrivals
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/#custom-bouquet')}
                  className="hover:text-lily-pink transition-colors text-left"
                >
                  Custom Bouquet
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/shop?category=Birthday')}
                  className="hover:text-lily-pink transition-colors text-left"
                >
                  Birthday Flowers
                </button>
              </li>
            </ul>
          </div>

          {/* Col 2: Help */}
          <div className="space-y-3">
            <h4 className="font-serif text-base font-semibold text-white">
              Help
            </h4>
            <ul className="space-y-2 text-xs md:text-sm text-lily-cream/70">
              <li>
                <button
                  onClick={() => onNavigate('/how-to-order')}
                  className="hover:text-lily-pink transition-colors text-left"
                >
                  How to Order
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/how-to-order#delivery')}
                  className="hover:text-lily-pink transition-colors text-left"
                >
                  Delivery Info
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/how-to-order#payment')}
                  className="hover:text-lily-pink transition-colors text-left"
                >
                  Payment Methods
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/how-to-order#faq')}
                  className="hover:text-lily-pink transition-colors text-left"
                >
                  FAQ & Care Tips
                </button>
              </li>
              <li>
                <button
                  onClick={() => onNavigate('/contact')}
                  className="hover:text-lily-pink transition-colors text-left"
                >
                  Contact Support
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Contact & Store Info */}
          <div className="space-y-3">
            <h4 className="font-serif text-base font-semibold text-white">
              Boutique Studio
            </h4>
            <div className="space-y-2.5 text-xs text-lily-cream/70">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-lily-natural-green shrink-0 mt-0.5" />
                <span>Jl. Senopati No. 42, Kebayoran Baru, Jakarta Selatan</span>
              </div>
              <div className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-lily-natural-green shrink-0" />
                <span>+62 812-3456-7890</span>
              </div>
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-lily-natural-green shrink-0" />
                <span>orders@lilyflorist.com</span>
              </div>
              <div className="pt-2 text-[11px] text-lily-pink">
                Buka Setiap Hari: 08.00 - 21.00 WIB
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-lily-cream/50">
          <p>© 2026 Lily Florist. All Rights Reserved.</p>
          <div className="flex items-center gap-1">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-rose-400 fill-rose-400" />
            <span>for flower lovers</span>
          </div>
        </div>
      </div>
    </footer>
  );
};
