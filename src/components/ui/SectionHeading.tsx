import React from 'react';

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: 'center' | 'left';
  action?: {
    label: string;
    onClick: () => void;
  };
  className?: string;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  title,
  subtitle,
  align = 'center',
  action,
  className = '',
}) => {
  return (
    <div
      className={`flex flex-col ${
        align === 'center'
          ? 'items-center text-center max-w-2xl mx-auto'
          : 'items-start text-left'
      } ${className}`}
    >
      {eyebrow && (
        <div className="inline-flex items-center gap-2 mb-2 text-xs md:text-sm font-semibold tracking-widest uppercase text-lily-natural-green">
          <span className="w-6 h-[1.5px] bg-lily-natural-green"></span>
          <span>{eyebrow}</span>
          <span className="w-6 h-[1.5px] bg-lily-natural-green"></span>
        </div>
      )}
      
      <div className="flex flex-col md:flex-row md:items-end justify-between w-full gap-4">
        <div>
          <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl text-lily-charcoal leading-tight font-normal tracking-tight">
            {title}
          </h2>
          {subtitle && (
            <p className="mt-3 text-sm md:text-base text-lily-muted leading-relaxed max-w-xl">
              {subtitle}
            </p>
          )}
        </div>

        {action && (
          <button
            onClick={action.onClick}
            className="inline-flex items-center gap-2 text-sm font-semibold text-lily-charcoal hover:text-lily-natural-green transition-colors pb-1 border-b-2 border-lily-charcoal hover:border-lily-natural-green shrink-0 self-start md:self-end"
          >
            {action.label}
            <span>→</span>
          </button>
        )}
      </div>
    </div>
  );
};
