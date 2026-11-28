import React from 'react';
import { InstrumentDial } from '../ui/instrument-dial';

interface BusinessUsabilityDialProps {
  score: number;
  label?: string;
  size?: number;
  variant?: 'gauge' | 'chrono' | 'meter';
  description?: string;
  showDetails?: boolean;
}

export const BusinessUsabilityDial: React.FC<BusinessUsabilityDialProps> = ({
  score,
  label = 'Business Usability',
  size = 110,
  variant = 'gauge',
  description,
  showDetails = false
}) => {
  return (
    <div className="flex items-center gap-3 bg-white/95 backdrop-blur-md border border-black/8 p-2 rounded-2xl shadow-xs transition-all hover:border-black/20">
      <InstrumentDial
        stats={[
          {
            label: '',
            value: score,
            min: 0,
            max: 100,
            unit: '%',
          }
        ]}
        size={size}
        variant={variant}
        compact
        live={true}
        replayOnClick={true}
        accentColor={score >= 95 ? '#3bb273' : score >= 85 ? '#f28c38' : '#3b82f6'}
      />
      <div className="leading-tight text-left pr-2">
        <div className="flex items-center gap-1.5">
          <span className="text-xs font-extrabold text-[#111111]">
            {score}%
          </span>
          <span className="w-1.5 h-1.5 rounded-full bg-[#3bb273] animate-pulse" />
        </div>
        <div className="text-[11px] font-bold text-[#111111] uppercase tracking-tight mt-0.5">
          {label}
        </div>
        <div className="text-[10px] text-[#888888] font-medium mt-0.5">
          Mechanical dial · Live reading
        </div>
        {showDetails && description && (
          <p className="text-[10px] text-[#6f6f6f] mt-1 font-light max-w-[140px] leading-snug">
            {description}
          </p>
        )}
      </div>
    </div>
  );
};
