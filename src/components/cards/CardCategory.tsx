'use client';

import type { CardData, PersonalCardData, HistoryCardData } from '@/lib/types';
import HistoryCard from './HistoryCard';
import PersonalCard from './PersonalCard';

interface CardCategoryProps {
  name: string;
  icon: string;
  description: string;
  cards: CardData[];
  isPersonal?: boolean;
  isSelected: (cardId: string) => boolean;
  onToggle: (card: CardData) => void;
  onDateChange?: (cardId: string, date: string) => void;
  isFull: boolean;
}

export default function CardCategory({
  name,
  icon,
  description,
  cards,
  isPersonal,
  isSelected,
  onToggle,
  onDateChange,
  isFull,
}: CardCategoryProps) {
  return (
    <div className="mb-8">
      <div className="flex items-center gap-3 mb-3">
        <span className="text-2xl">{icon}</span>
        <div>
          <h3 className="text-white font-bold text-lg">{name}</h3>
          <p className="text-gray-400 text-xs">{description}</p>
        </div>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide">
        {cards.map((card) =>
          isPersonal ? (
            <PersonalCard
              key={card.id}
              card={card as PersonalCardData}
              isSelected={isSelected(card.id)}
              onToggle={onToggle}
              onDateChange={onDateChange || (() => {})}
              disabled={isFull}
            />
          ) : (
            <HistoryCard
              key={card.id}
              card={card as HistoryCardData}
              isSelected={isSelected(card.id)}
              onToggle={onToggle}
              disabled={isFull}
            />
          )
        )}
      </div>
    </div>
  );
}
