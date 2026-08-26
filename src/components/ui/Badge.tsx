import React from 'react';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'bestseller' | 'new' | 'popular' | 'handcrafted' | 'limited' | 'default';
  className?: string;
}

export const Badge: React.FC<BadgeProps> = ({
  children,
  variant = 'default',
  className = '',
}) => {
  const styles = {
    bestseller: 'bg-lily-pink text-lily-charcoal border border-lily-pink-dark/40 font-semibold',
    new: 'bg-lily-light-green text-lily-charcoal border border-lily-natural-green/50 font-semibold',
    popular: 'bg-amber-100 text-amber-900 border border-amber-300 font-medium',
    handcrafted: 'bg-emerald-50 text-emerald-900 border border-emerald-300 font-medium',
    limited: 'bg-rose-100 text-rose-900 border border-rose-300 font-semibold',
    default: 'bg-white/80 text-lily-charcoal border border-lily-border font-medium',
  };

  return (
    <span
      className={`inline-flex items-center px-3 py-1 rounded-full text-xs tracking-wide shadow-sm backdrop-blur-sm ${styles[variant]} ${className}`}
    >
      {children}
    </span>
  );
};
