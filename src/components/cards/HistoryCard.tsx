'use client';

import type { CardData } from '@/lib/types';
import { GRADE_COLORS, GRADE_STARS } from '@/lib/constants';

interface HistoryCardProps {
  card: CardData;
  isSelected: boolean;
  onToggle: (card: CardData) => void;
  disabled?: boolean;
}

export default function HistoryCard({ card, isSelected, onToggle, disabled }: HistoryCardProps) {
  const gradeStyle = GRADE_COLORS[card.grade];
  const stars = GRADE_STARS[card.grade];

  return (
    <button
      onClick={() => onToggle(card)}
      disabled={disabled && !isSelected}
      className={`
        relative group flex-shrink-0
        w-[140px] h-[210px] md:w-[160px] md:h-[240px] lg:w-[180px] lg:h-[270px]
        rounded-xl border-2 overflow-hidden
        transition-all duration-300 transform
        ${isSelected
          ? `${gradeStyle.border} ${gradeStyle.glow} scale-105 z-10`
          : 'border-white/10 hover:border-white/30 hover:-translate-y-2'
        }
        ${disabled && !isSelected ? 'opacity-40 cursor-not-allowed' : 'cursor-pointer'}
        ${card.grade === 'UR' ? 'card-ur-border' : ''}
      `}
    >
      {/* Background gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-slate-800 to-slate-900" />

      {/* Card image area */}
      <div className="relative h-[55%] bg-gradient-to-br from-slate-700 to-slate-800 flex items-center justify-center overflow-hidden">
        <div className="text-4xl opacity-30">
          {card.category === 'independence' ? '🔥' :
           card.category === 'republic' ? '🏛️' :
           card.category === 'festival' ? '🎊' : '⭐'}
        </div>
        {isSelected && (
          <div className="absolute top-2 right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>

      {/* Card info */}
      <div className="relative flex flex-col items-center p-2 pt-3 text-center h-[45%]">
        {/* Grade badge */}
        <div className={`${gradeStyle.badge} text-white text-[9px] font-black px-2 py-0.5 rounded-full mb-1`}>
          {'★'.repeat(stars)} {card.grade}
        </div>

        {/* Name */}
        <h3 className="text-white font-bold text-xs md:text-sm leading-tight mb-1 line-clamp-1">
          {card.name}
        </h3>

        {/* Date */}
        <p className="text-gray-400 text-[10px] mb-1">
          {card.date || '날짜 미설정'}
        </p>

        {/* Description */}
        <p className="text-gray-500 text-[9px] leading-tight line-clamp-2">
          {card.description}
        </p>
      </div>
    </button>
  );
}
