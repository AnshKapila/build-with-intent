import React from 'react';

interface PlatformPillProps {
  platform?: string;
  statusText?: string;
  icon?: React.ReactNode;
}

export const PlatformPill: React.FC<PlatformPillProps> = ({
  platform = 'Shopify & Headless D2C',
  statusText = 'Available for Q2/Q3 builds',
  icon
}) => {
  return (
    <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/90 border border-black/8 shadow-xs text-xs font-medium text-[#111111] backdrop-blur-md">
      <span className="relative flex h-2 w-2">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#3bb273] opacity-75"></span>
        <span className="relative inline-flex rounded-full h-2 w-2 bg-[#3bb273]"></span>
      </span>
      {icon && <span className="shrink-0">{icon}</span>}
      <span className="font-semibold text-[#111111]">{platform}</span>
      <span className="text-[#9a9a9a]">·</span>
      <span className="text-[#6f6f6f]">{statusText}</span>
    </div>
  );
};
