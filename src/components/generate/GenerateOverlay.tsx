'use client';

import type { CardData, LottoSet, GenerateState } from '@/lib/types';
import LottoBall from '@/components/lotto/LottoBall';

interface GenerateOverlayProps {
  isActive: boolean;
  phase: GenerateState['animationPhase'];
  selectedCards: CardData[];
  results: LottoSet[];
  onClose: () => void;
}

export default function GenerateOverlay({
  isActive,
  phase,
  selectedCards,
  results,
  onClose,
}: GenerateOverlayProps) {
  if (!isActive && phase !== 'done') return null;

  return (
    <div
      className={`
        fixed inset-0 z-50 flex items-center justify-center
        transition-all duration-500
        ${phase === 'idle' || phase === 'done' ? 'pointer-events-none opacity-0' : 'pointer-events-auto'}
      `}
    >
      {/* Backdrop */}
      <div
        className={`
          absolute inset-0 bg-black/90 transition-opacity duration-500
          ${phase === 'gathering' || phase === 'charging' || phase === 'exploding' || phase === 'revealing' ? 'opacity-100' : 'opacity-0'}
        `}
      />

      {/* Gathering phase - cards fly to center */}
      {phase === 'gathering' && (
        <div className="relative z-10 flex flex-wrap justify-center gap-4 animate-pulse">
          {selectedCards.map((card) => (
            <div
              key={card.id}
              className="w-20 h-28 bg-gradient-to-br from-purple-600 to-purple-900 rounded-lg border border-purple-400 flex items-center justify-center animate-bounce"
            >
              <span className="text-white text-xs font-bold text-center px-1">{card.name}</span>
            </div>
          ))}
        </div>
      )}

      {/* Charging phase - spinning energy */}
      {phase === 'charging' && (
        <div className="relative z-10 flex items-center justify-center">
          {/* Central energy orb */}
          <div className="w-32 h-32 rounded-full bg-gradient-to-br from-yellow-400 to-purple-600 animate-energy blur-sm" />
          <div className="absolute w-20 h-20 rounded-full bg-white/50 animate-energy" />

          {/* Orbiting cards */}
          {selectedCards.map((card, i) => (
            <div
              key={card.id}
              className="absolute w-12 h-16 bg-gradient-to-br from-yellow-500 to-orange-600 rounded-lg flex items-center justify-center animate-orbit"
              style={{
                animationDelay: `${(i * 360) / selectedCards.length / 360}s`,
                transform: `rotate(${(i * 360) / selectedCards.length}deg) translateX(100px)`,
              }}
            >
              <span className="text-black text-[8px] font-bold">{card.name}</span>
            </div>
          ))}
        </div>
      )}

      {/* Exploding phase - flash */}
      {phase === 'exploding' && (
        <div className="relative z-10">
          <div className="w-[300px] h-[300px] rounded-full bg-white animate-flash" />
          {/* Particles */}
          {Array.from({ length: 20 }).map((_, i) => (
            <div
              key={i}
              className="absolute w-2 h-2 rounded-full bg-yellow-400 particle"
              style={{
                left: '50%',
                top: '50%',
                '--tx': `${(Math.random() - 0.5) * 400}px`,
                '--ty': `${(Math.random() - 0.5) * 400}px`,
              } as React.CSSProperties}
            />
          ))}
        </div>
      )}

      {/* Revealing phase - balls appear */}
      {phase === 'revealing' && results.length > 0 && (
        <div className="relative z-10 flex flex-col items-center gap-6">
          <h3 className="text-yellow-400 text-2xl font-black mb-4 animate-pulse">
            번호가 나타나고 있습니다...
          </h3>
          <div className="flex gap-3">
            {results[0].numbers.map((num, i) => (
              <LottoBall key={num} number={num} size="lg" animated delay={i * 200} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
