'use client';

import LottoBall from './LottoBall';

interface LottoNumberSetProps {
  numbers: number[];
  bonusNumber?: number;
  size?: 'sm' | 'md' | 'lg';
  animated?: boolean;
}

export default function LottoNumberSet({
  numbers,
  bonusNumber,
  size = 'md',
  animated = false,
}: LottoNumberSetProps) {
  return (
    <div className="flex items-center gap-2 flex-wrap">
      {numbers.map((num, i) => (
        <LottoBall
          key={num}
          number={num}
          size={size}
          animated={animated}
          delay={i * 200}
        />
      ))}
      {bonusNumber && (
        <>
          <span className="text-gray-400 font-bold text-lg mx-1">+</span>
          <LottoBall
            number={bonusNumber}
            size={size}
            animated={animated}
            delay={numbers.length * 200}
            isBonus
          />
        </>
      )}
    </div>
  );
}
