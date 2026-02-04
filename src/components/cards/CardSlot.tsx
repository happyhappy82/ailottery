'use client';

import type { CardData } from '@/lib/types';
import { GRADE_COLORS } from '@/lib/constants';

interface CardSlotProps {
  selectedCards: CardData[];
  maxSlots: number;
  onRemove: (cardId: string) => void;
  onGenerate: () => void;
  isGenerating: boolean;
}

export default function CardSlot({
  selectedCards,
  maxSlots,
  onRemove,
  onGenerate,
  isGenerating,
}: CardSlotProps) {
  const slots = Array.from({ length: maxSlots }, (_, i) => selectedCards[i] || null);

  return (
    <div className="fixed bottom-0 left-0 right-0 z-40 bg-slate-900/95 backdrop-blur-md border-t border-white/10">
      <div className="container mx-auto px-4 py-3">
        <div className="flex items-center gap-3">
          {/* Card slots */}
          <div className="flex gap-2 flex-1 overflow-x-auto">
            {slots.map((card, i) => (
              <div
                key={i}
                className={`
                  flex-shrink-0 w-16 h-16 rounded-lg border-2
                  flex items-center justify-center text-center
                  transition-all duration-200
                  ${card
                    ? `${GRADE_COLORS[card.grade].border} bg-white/5 cursor-pointer hover:bg-red-500/10`
                    : 'border-dashed border-white/20 bg-white/5'
                  }
                `}
                onClick={() => card && onRemove(card.id)}
              >
                {card ? (
                  <div className="relative w-full h-full flex flex-col items-center justify-center p-1">
                    <span className="text-white text-[9px] font-bold leading-tight line-clamp-2">
                      {card.name}
                    </span>
                    <span className="text-gray-400 text-[8px]">{card.grade}</span>
                    <div className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 rounded-full text-white text-[8px] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity">
                      x
                    </div>
                  </div>
                ) : (
                  <span className="text-gray-600 text-xs">+</span>
                )}
              </div>
            ))}
          </div>

          {/* Generate button */}
          <button
            onClick={onGenerate}
            disabled={selectedCards.length === 0 || isGenerating}
            className={`
              flex-shrink-0 px-6 py-3 rounded-xl font-bold text-sm
              transition-all transform active:scale-95
              ${selectedCards.length > 0 && !isGenerating
                ? 'bg-gradient-to-r from-purple-600 to-purple-500 text-white shadow-lg shadow-purple-600/30 hover:brightness-110'
                : 'bg-gray-700 text-gray-500 cursor-not-allowed'
              }
            `}
          >
            {isGenerating ? (
              <span className="flex items-center gap-2">
                <svg className="w-4 h-4 animate-spin" fill="none" viewBox="0 0 24 24">
                  <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                  <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4z" />
                </svg>
                생성중...
              </span>
            ) : (
              `🔮 번호 생성 (${selectedCards.length}장)`
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
