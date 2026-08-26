import React from 'react';
import { Star } from 'lucide-react';

interface RatingProps {
  value: number;
  count?: number;
  showText?: boolean;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const Rating: React.FC<RatingProps> = ({
  value,
  count,
  showText = true,
  size = 'sm',
  className = '',
}) => {
  const iconSizes = {
    sm: 'w-3.5 h-3.5',
    md: 'w-4 h-4',
    lg: 'w-5 h-5',
  };

  const textSizes = {
    sm: 'text-xs',
    md: 'text-sm',
    lg: 'text-base',
  };

  return (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <div className="flex items-center gap-0.5 text-amber-500">
        {[1, 2, 3, 4, 5].map((star) => (
          <Star
            key={star}
            className={`${iconSizes[size]} ${
              star <= Math.round(value)
                ? 'fill-amber-400 text-amber-400'
                : 'fill-lily-border text-lily-border'
            }`}
          />
        ))}
      </div>
      {showText && (
        <span className={`font-medium text-lily-charcoal ${textSizes[size]}`}>
          {value.toFixed(1)}
          {count !== undefined && (
            <span className="text-lily-muted font-normal ml-1">({count})</span>
          )}
        </span>
      )}
    </div>
  );
};
