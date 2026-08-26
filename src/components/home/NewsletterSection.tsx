import React, { useState } from 'react';
import { useToast } from '../../context/ToastContext';
import { Mail, Sparkles, Send, Check } from 'lucide-react';
import { motion } from 'framer-motion';
import { FloatingPetal, FadeInView } from '../ui/BotanicalDecorations';

export const NewsletterSection: React.FC = () => {
  const [email, setEmail] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const { showToast } = useToast();

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !email.includes('@')) {
      showToast('Masukkan alamat email yang valid', 'info');
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      showToast("You're on the list! 🌷", 'success');
      setEmail('');
      setTimeout(() => setIsSuccess(false), 4000);
    }, 800);
  };

  return (
    <section className="py-16 md:py-24 bg-lily-light-green relative overflow-hidden">
      {/* Floating petals */}
      <div className="absolute top-8 left-12 hidden md:block">
        <FloatingPetal delay={1} duration={6} className="w-7 h-7" />
      </div>
      <div className="absolute bottom-8 right-16 hidden md:block">
        <FloatingPetal delay={3} duration={7} className="w-8 h-8" />
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
        <FadeInView>
          <div className="space-y-4 max-w-xl mx-auto">
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/70 text-lily-charcoal text-xs font-bold uppercase tracking-wider shadow-xs">
              <Sparkles className="w-3.5 h-3.5 text-emerald-800" />
              <span>Floral Newsletter</span>
            </div>

            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-lily-charcoal font-normal">
              Stay In Bloom
            </h2>

            <p className="text-sm md:text-base text-lily-charcoal/80 leading-relaxed font-light">
              Dapatkan inspirasi bunga, promo spesial, dan cerita terbaru dari Lily Florist langsung ke inbox kamu.
            </p>

            <form onSubmit={handleSubscribe} className="pt-4 flex flex-col sm:flex-row gap-2.5 max-w-md mx-auto">
              <div className="relative flex-1">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-lily-muted" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your email address"
                  required
                  disabled={isSubmitting || isSuccess}
                  className="w-full pl-11 pr-4 py-3.5 rounded-full bg-white text-sm text-lily-charcoal placeholder:text-lily-muted/70 focus:outline-none focus:ring-2 focus:ring-lily-charcoal focus:bg-white shadow-soft transition-all"
                />
              </div>

              <motion.button
                whileHover={{ y: -1.5 }}
                whileTap={{ scale: 0.96 }}
                type="submit"
                disabled={isSubmitting || isSuccess}
                className={`px-8 py-3.5 rounded-full text-sm font-semibold transition-all flex items-center justify-center gap-2 shadow-soft shrink-0 cursor-pointer ${
                  isSuccess
                    ? 'bg-emerald-800 text-white'
                    : 'bg-lily-charcoal text-white hover:bg-lily-charcoal-dark'
                }`}
              >
                {isSubmitting ? (
                  <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
                ) : isSuccess ? (
                  <>
                    <Check className="w-4 h-4 text-lily-light-green" />
                    <span>Subscribed!</span>
                  </>
                ) : (
                  <>
                    <span>Subscribe</span>
                    <Send className="w-3.5 h-3.5 text-lily-pink" />
                  </>
                )}
              </motion.button>
            </form>

            <p className="text-[11px] text-lily-charcoal/60 pt-1">
              *Kami menghormati privasimu. Unsubscribe kapan saja dengan satu klik.
            </p>
          </div>
        </FadeInView>
      </div>
    </section>
  );
};
