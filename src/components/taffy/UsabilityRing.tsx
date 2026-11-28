import React from 'react';

interface UsabilityRingProps {
  score: number; // 0 - 100
  label?: string;
  size?: number;
  strokeWidth?: number;
}

export const UsabilityRing: React.FC<UsabilityRingProps> = ({
  score,
  label = 'Usability Score',
  size = 46,
  strokeWidth = 4
}) => {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (score / 100) * circumference;

  const getColor = (val: number) => {
    if (val >= 90) return '#22c55e'; // emerald/green
    if (val >= 80) return '#f59e0b'; // amber
    return '#f28c38'; // signature warm orange
  };

  return (
    <div className="flex items-center gap-2" title={`${score}% ${label}`}>
      <div className="relative shrink-0 flex items-center justify-center" style={{ width: size, height: size }}>
        <svg className="w-full h-full -rotate-90" viewBox={`0 0 ${size} ${size}`}>
          {/* Background Track */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke="#f1ede6"
            strokeWidth={strokeWidth}
            fill="none"
          />
          {/* Progress Arc */}
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            stroke={getColor(score)}
            strokeWidth={strokeWidth}
            strokeDasharray={circumference}
            strokeDashoffset={offset}
            strokeLinecap="round"
            fill="none"
            className="transition-all duration-700 ease-out"
          />
        </svg>
        <span className="absolute text-[10px] font-bold text-[#111111]">
          {score}%
        </span>
      </div>
      {label && (
        <div className="text-[11px] leading-tight text-[#6f6f6f] font-medium">
          <div className="text-[#111111] font-semibold">{score}%</div>
          <div className="text-[10px] text-[#888888]">{label}</div>
        </div>
      )}
    </div>
  );
};
