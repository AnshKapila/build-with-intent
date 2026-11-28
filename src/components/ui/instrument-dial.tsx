import React, { useState, useEffect, useRef } from 'react';

export interface DialStat {
  label: string;
  value: number;
  min?: number;
  max?: number;
  prefix?: string;
  unit?: string;
  decimals?: number;
  description?: string;
}

export interface InstrumentDialProps {
  stats?: DialStat[];
  variant?: 'gauge' | 'chrono' | 'meter';
  motion?: 'sweep' | 'tick';
  size?: number;
  gap?: number;
  theme?: 'auto' | 'light' | 'dark';
  bounce?: number;
  duration?: number;
  stagger?: number;
  live?: boolean;
  liveAmount?: number;
  replayOnClick?: boolean;
  accentColor?: string;
  trackColor?: string;
  textColor?: string;
  className?: string;
  compact?: boolean;
}

export const InstrumentDial: React.FC<InstrumentDialProps> = ({
  stats = [
    { label: 'Business Usability', value: 96, min: 0, max: 100, unit: '%' }
  ],
  variant = 'gauge',
  motion = 'sweep',
  size = 200,
  gap = 24,
  theme = 'light',
  bounce = 0.25,
  duration = 1400,
  stagger = 120,
  live = true,
  liveAmount = 0.015,
  replayOnClick = true,
  accentColor = '#f28c38', // Taffy signature warm orange
  trackColor = 'rgba(17, 17, 17, 0.12)',
  textColor = '#111111',
  className = '',
  compact = false
}) => {
  const [animProgress, setAnimProgress] = useState<number[]>(stats.map(() => 0));
  const [liveJitter, setLiveJitter] = useState<number[]>(stats.map(() => 0));
  const [animKey, setAnimKey] = useState(0);
  const animRef = useRef<number | null>(null);

  // Trigger sweep-in mechanical spring animation
  useEffect(() => {
    const startTime = performance.now();

    const animate = (currentTime: number) => {
      const elapsed = currentTime - startTime;
      let allDone = true;

      const nextProgress = stats.map((_, i) => {
        const dialElapsed = Math.max(0, elapsed - i * stagger);
        const progress = Math.min(1, dialElapsed / duration);

        if (progress < 1) allDone = false;

        if (motion === 'tick') {
          // Discrete ratchet tick jump
          return Math.floor(progress * 20) / 20;
        }

        // Mechanical needle spring bounce formula:
        // 1 - e^(-6t) * cos(8t * bounce)
        if (progress === 1) return 1;
        const decay = Math.exp(-6 * progress);
        const oscillation = Math.cos(10 * progress * (1 + bounce));
        const eased = 1 - decay * oscillation;
        return Math.max(0, Math.min(1.1, eased));
      });

      setAnimProgress(nextProgress);

      if (!allDone) {
        animRef.current = requestAnimationFrame(animate);
      } else {
        setAnimProgress(stats.map(() => 1));
      }
    };

    animRef.current = requestAnimationFrame(animate);

    return () => {
      if (animRef.current) cancelAnimationFrame(animRef.current);
    };
  }, [animKey, stats.length, duration, stagger, bounce, motion]);

  // Subtle live reading jitter simulation
  useEffect(() => {
    if (!live) return;
    const interval = setInterval(() => {
      setLiveJitter(stats.map(() => (Math.random() - 0.5) * liveAmount * 2));
    }, 1800);
    return () => clearInterval(interval);
  }, [live, stats.length, liveAmount]);

  const handleReplay = () => {
    if (replayOnClick) {
      setAnimProgress(stats.map(() => 0));
      setAnimKey(prev => prev + 1);
    }
  };

  // Angle geometry per variant
  // 'gauge': 270 deg (from 135 deg to 405 deg / -225 deg to 45 deg)
  // 'chrono': 360 deg
  // 'meter': 180 deg (from 180 deg to 360 deg)
  const getAngleRange = () => {
    switch (variant) {
      case 'meter':
        return { start: -180, end: 0, total: 180, tickCount: 31 };
      case 'chrono':
        return { start: -90, end: 270, total: 360, tickCount: 60 };
      case 'gauge':
      default:
        return { start: -225, end: 45, total: 270, tickCount: 51 };
    }
  };

  const { start, total, tickCount } = getAngleRange();

  return (
    <div 
      className={`inline-flex flex-wrap items-center justify-center select-none ${className}`}
      style={{ gap }}
      onClick={handleReplay}
      role="button"
      tabIndex={replayOnClick ? 0 : undefined}
      onKeyDown={(e) => {
        if (replayOnClick && (e.key === 'Enter' || e.key === ' ')) {
          e.preventDefault();
          handleReplay();
        }
      }}
      title={replayOnClick ? "Click to re-sweep needle" : undefined}
    >
      {stats.map((stat, idx) => {
        const min = stat.min ?? 0;
        const max = stat.max ?? 100;
        const range = max - min;
        const rawTargetFraction = Math.max(0, Math.min(1, (stat.value - min) / range));
        
        const animatedFraction = Math.max(0, Math.min(1.15, rawTargetFraction * (animProgress[idx] ?? 0)));
        const finalFraction = Math.max(0, Math.min(1, animatedFraction + (live ? (liveJitter[idx] ?? 0) : 0)));
        
        const needleAngle = start + finalFraction * total;
        const displayValue = (min + finalFraction * range).toFixed(stat.decimals ?? 0);

        const center = size / 2;
        const radius = size * 0.42;
        const innerTickRadius = size * 0.35;
        const majorTickRadius = size * 0.32;

        return (
          <div 
            key={idx}
            className={`relative flex flex-col items-center justify-center ${compact ? 'p-1' : 'p-3'} ${replayOnClick ? 'cursor-pointer hover:scale-[1.02] active:scale-[0.98]' : ''} transition-transform`}
            style={{ width: size }}
          >
            {/* The SVG Hairline Dial */}
            <svg 
              width={size} 
              height={variant === 'meter' ? size * 0.65 : size} 
              viewBox={`0 0 ${size} ${variant === 'meter' ? size * 0.65 : size}`}
              className="overflow-visible"
            >
              {/* Dial Background Face */}
              <circle
                cx={center}
                cy={center}
                r={radius + 4}
                fill={theme === 'dark' ? '#18181b' : '#ffffff'}
                stroke="rgba(17, 17, 17, 0.06)"
                strokeWidth="1"
              />

              {/* Hairline Radial Tick Marks */}
              {Array.from({ length: tickCount }).map((_, tickIdx) => {
                const tickFraction = tickIdx / (tickCount - 1);
                const tickAngleDeg = start + tickFraction * total;
                const tickAngleRad = (tickAngleDeg * Math.PI) / 180;
                const isMajor = tickIdx % 5 === 0;

                const isLit = tickFraction <= finalFraction;
                const tickInnerR = isMajor ? majorTickRadius : innerTickRadius;

                const x1 = center + Math.cos(tickAngleRad) * radius;
                const y1 = center + Math.sin(tickAngleRad) * radius;
                const x2 = center + Math.cos(tickAngleRad) * tickInnerR;
                const y2 = center + Math.sin(tickAngleRad) * tickInnerR;

                return (
                  <line
                    key={tickIdx}
                    x1={x1}
                    y1={y1}
                    x2={x2}
                    y2={y2}
                    stroke={isLit ? accentColor : trackColor}
                    strokeWidth={isMajor ? 1.5 : 0.75}
                    strokeLinecap="round"
                    className="transition-colors duration-150"
                  />
                );
              })}

              {/* Needle Pivot Center Shadow */}
              <circle
                cx={center}
                cy={center}
                r={size * 0.08}
                fill="rgba(0,0,0,0.06)"
              />

              {/* Sweeping Hairline Mechanical Needle */}
              <g 
                transform={`rotate(${needleAngle} ${center} ${center})`}
                style={{ transition: motion === 'tick' ? 'transform 0.08s ease' : 'none' }}
              >
                {/* Needle Pointer */}
                <path
                  d={`M ${center - 1.5} ${center} L ${center - 0.5} ${center - radius * 0.92} L ${center} ${center - radius * 0.98} L ${center + 0.5} ${center - radius * 0.92} L ${center + 1.5} ${center} Z`}
                  fill={accentColor}
                  className="filter drop-shadow-[0_1px_2px_rgba(0,0,0,0.2)]"
                />
                {/* Counterweight Tail */}
                <line
                  x1={center}
                  y1={center}
                  x2={center}
                  y2={center + size * 0.12}
                  stroke={accentColor}
                  strokeWidth="1.5"
                  strokeLinecap="round"
                />
              </g>

              {/* Needle Hub Cap */}
              <circle
                cx={center}
                cy={center}
                r={size * 0.05}
                fill={textColor}
                stroke="#ffffff"
                strokeWidth="1.5"
              />
              <circle
                cx={center}
                cy={center}
                r={size * 0.02}
                fill={accentColor}
              />
            </svg>

            {/* Readout Display Below / Inside Dial */}
            <div className="text-center mt-1">
              <div className="flex items-baseline justify-center gap-0.5">
                {stat.prefix && <span className="text-xs font-semibold text-[#6f6f6f]">{stat.prefix}</span>}
                <span className="font-extrabold text-lg sm:text-xl text-[#111111] tracking-tight tabular-nums">
                  {displayValue}
                </span>
                {stat.unit && <span className="text-xs font-bold text-[#f28c38]">{stat.unit}</span>}
              </div>
              <div className="text-[11px] font-semibold text-[#6f6f6f] uppercase tracking-wider mt-0.5">
                {stat.label}
              </div>
              {stat.description && (
                <div className="text-[10px] text-[#9a9a9a] max-w-[170px] mx-auto mt-0.5 leading-tight font-light">
                  {stat.description}
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
