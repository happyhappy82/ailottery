'use client';

import { useState } from 'react';
import type { PersonalCardData, CardData } from '@/lib/types';
import { GRADE_COLORS, GRADE_STARS } from '@/lib/constants';
import { isValidDate } from '@/lib/date-utils';

interface PersonalCardProps {
  card: PersonalCardData;
  isSelected: boolean;
  onToggle: (card: CardData) => void;
  onDateChange: (cardId: string, date: string) => void;
  disabled?: boolean;
}

export default function PersonalCard({
  card,
  isSelected,
  onToggle,
  onDateChange,
  disabled,
}: PersonalCardProps) {
  const gradeStyle = GRADE_COLORS[card.grade];
  const stars = GRADE_STARS[card.grade];
  const [dateInput, setDateInput] = useState(card.date || '');

  const handleDateChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setDateInput(val);
    if (isValidDate(val)) {
      onDateChange(card.id, val);
    }
  };

  const handleToggle = () => {
    if (!card.date && !dateInput) return;
    const updatedCard: CardData = { ...card, date: dateInput || card.date };
    onToggle(updatedCard);
  };

  return (
    <div
      className={`
        relative group flex-shrink-0
        w-[140px] h-[210px] md:w-[160px] md:h-[240px] lg:w-[180px] lg:h-[270px]
        rounded-xl border-2 overflow-hidden
        transition-all duration-300 transform
        ${isSelected
          ? `${gradeStyle.border} ${gradeStyle.glow} scale-105 z-10`
          : 'border-white/10 hover:border-white/30'
        }
        ${disabled && !isSelected ? 'opacity-40' : ''}
        ${card.grade === 'UR' ? 'card-ur-border' : ''}
      `}
    >
      <div className="absolute inset-0 bg-gradient-to-b from-indigo-900/50 to-slate-900" />

      {/* Top area */}
      <div className="relative h-[40%] flex items-center justify-center">
        <div className="text-4xl">⭐</div>
        {isSelected && (
          <div className="absolute top-2 right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
            </svg>
          </div>
        )}
      </div>

      {/* Info area */}
      <div className="relative flex flex-col items-center p-2 text-center h-[60%]">
        <div className={`${gradeStyle.badge} text-white text-[9px] font-black px-2 py-0.5 rounded-full mb-1`}>
          {'★'.repeat(stars)} {card.grade}
        </div>

        <h3 className="text-white font-bold text-xs md:text-sm leading-tight mb-2">
          {card.name}
        </h3>

        {/* Date input */}
        <input
          type="date"
          value={dateInput}
          onChange={handleDateChange}
          onClick={(e) => e.stopPropagation()}
          className="w-full bg-white/10 border border-white/20 rounded px-1 py-0.5 text-[10px] text-white text-center mb-2 focus:outline-none focus:border-purple-400"
        />

        <button
          onClick={handleToggle}
          disabled={(disabled && !isSelected) || (!card.date && !dateInput)}
          className={`
            w-full py-1 rounded text-[10px] font-bold transition-all
            ${isSelected
              ? 'bg-red-500/20 text-red-400 hover:bg-red-500/30'
              : 'bg-purple-500/20 text-purple-300 hover:bg-purple-500/30'
            }
            ${(!card.date && !dateInput) ? 'opacity-30 cursor-not-allowed' : 'cursor-pointer'}
          `}
        >
          {isSelected ? '선택 해제' : '선택'}
        </button>

        <p className="text-gray-500 text-[9px] mt-1">{card.description}</p>
      </div>
    </div>
  );
}
