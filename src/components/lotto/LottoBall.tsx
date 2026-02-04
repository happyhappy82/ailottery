'use client';

import { getBallColorClass } from '@/lib/lotto-utils';

interface LottoBallProps {
  number: number;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
  delay?: number;
  isBonus?: boolean;
}

const sizeClasses = {
  sm: 'w-9 h-9 text-sm',
  md: 'w-12 h-12 text-lg',
  lg: 'w-14 h-14 text-xl',
};

export default function LottoBall({
  number,
  size = 'md',
  animated = false,
  delay = 0,
  isBonus = false,
}: LottoBallProps) {
  const colorClass = getBallColorClass(number);
  const sizeClass = sizeClasses[size];

  return (
    <div
      className={`
        ${sizeClass} ${colorClass}
        rounded-full flex items-center justify-center font-black
        shadow-lg
        ${isBonus ? 'ring-2 ring-dashed ring-white/50' : ''}
        ${animated ? 'animate-ball-in opacity-0' : ''}
      `}
      style={animated ? { animationDelay: `${delay}ms` } : undefined}
    >
      {number}
    </div>
  );
}
