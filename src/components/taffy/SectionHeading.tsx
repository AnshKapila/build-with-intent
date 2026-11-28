import React from 'react';
import { Sparkle } from './Sparkle';

interface SectionHeadingProps {
  eyebrow?: string;
  titlePrimary: string;
  titleSerifAccent: string;
  titleSuffix?: string;
  description?: string;
  align?: 'center' | 'left';
  showSparkle?: boolean;
}

export const SectionHeading: React.FC<SectionHeadingProps> = ({
  eyebrow,
  titlePrimary,
  titleSerifAccent,
  titleSuffix = '',
  description,
  align = 'center',
  showSparkle = false
}) => {
  const alignClass = align === 'center' ? 'text-center items-center' : 'text-left items-start';

  return (
    <div className={`flex flex-col ${alignClass} max-w-3xl mx-auto mb-14 px-4`}>
      {showSparkle && (
        <div className="mb-4 p-2 rounded-full bg-white border border-black/8 shadow-xs">
          <Sparkle className="w-5 h-5 text-[#111111]" />
        </div>
      )}
      
      {eyebrow && (
        <span className="text-xs font-semibold uppercase tracking-wider text-[#9a9a9a] mb-3">
          {eyebrow}
        </span>
      )}

      <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-[#111111] leading-[1.15]">
        {titlePrimary}{' '}
        <span className="taffy-serif-accent text-3xl sm:text-4xl lg:text-5xl font-normal">
          {titleSerifAccent}
        </span>
        {titleSuffix && ` ${titleSuffix}`}
      </h2>

      {description && (
        <p className="mt-4 text-base sm:text-lg text-[#6f6f6f] leading-relaxed max-w-2xl font-normal">
          {description}
        </p>
      )}
    </div>
  );
};
