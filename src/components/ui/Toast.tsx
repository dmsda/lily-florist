import React from 'react';
import { useToast } from '../../context/ToastContext';
import { CheckCircle2, Heart, Info, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, removeToast } = useToast();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col gap-2 pointer-events-none max-w-sm w-full px-4">
      {toasts.map((toast) => (
        <div
          key={toast.id}
          className="pointer-events-auto flex items-center justify-between gap-3 p-4 rounded-2xl bg-lily-charcoal text-lily-cream shadow-elevated border border-white/10 animate-slide-up transition-all"
        >
          <div className="flex items-center gap-3">
            {toast.type === 'heart' && (
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-lily-pink/20 text-lily-pink shrink-0">
                <Heart className="w-4 h-4 fill-lily-pink" />
              </span>
            )}
            {toast.type === 'success' && (
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-lily-light-green/20 text-lily-light-green shrink-0">
                <CheckCircle2 className="w-4 h-4" />
              </span>
            )}
            {toast.type === 'info' && (
              <span className="flex items-center justify-center w-8 h-8 rounded-full bg-white/10 text-white shrink-0">
                <Info className="w-4 h-4" />
              </span>
            )}
            <p className="text-sm font-medium text-lily-cream leading-tight">
              {toast.message}
            </p>
          </div>
          <button
            onClick={() => removeToast(toast.id)}
            className="p-1 rounded-full text-lily-muted hover:text-white transition-colors"
            aria-label="Tutup notifikasi"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
      ))}
    </div>
  );
};
