import React from 'react';

export type BadgeVariant = 'mint' | 'peach' | 'lilac' | 'sky' | 'pink' | 'amber' | 'neutral';

interface BadgeProps {
  children: React.ReactNode;
  variant?: BadgeVariant;
  className?: string;
  dot?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
  mint: 'pill-mint',
  peach: 'pill-peach',
  lilac: 'pill-lilac',
  sky: 'pill-sky',
  pink: 'pill-pink',
  amber: 'pill-amber',
  neutral: 'bg-white/80 text-[#555555] border border-black/10'
};

const dotColors: Record<BadgeVariant, string> = {
  mint: 'bg-[#1b4332]',
  peach: 'bg-[#603813]',
  lilac: 'bg-[#3d3170]',
  sky: 'bg-[#1d4e68]',
  pink: 'bg-[#692231]',
  amber: 'bg-[#b45309]',
  neutral: 'bg-black/40'
};

export const Badge: React.FC<BadgeProps> = ({ 
  children, 
  variant = 'neutral', 
  className = '', 
  dot = false 
}) => {
  return (
    <span 
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium tracking-tight shadow-xs ${variantStyles[variant]} ${className}`}
    >
      {dot && <span className={`w-1.5 h-1.5 rounded-full ${dotColors[variant]}`} />}
      {children}
    </span>
  );
};
