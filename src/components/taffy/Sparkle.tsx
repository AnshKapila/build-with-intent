import React from 'react';

interface SparkleProps {
  className?: string;
  size?: number;
}

export const Sparkle: React.FC<SparkleProps> = ({ className = 'w-4 h-4 text-[#111111]', size = 16 }) => {
  return (
    <svg 
      width={size} 
      height={size} 
      viewBox="0 0 24 24" 
      fill="currentColor" 
      className={`inline-block shrink-0 ${className}`}
      aria-hidden="true"
    >
      <path d="M12 0C12 6.627 6.627 12 0 12C6.627 12 12 17.373 12 24C12 17.373 17.373 12 24 12C17.373 12 12 6.627 12 0Z" />
    </svg>
  );
};
