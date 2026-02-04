'use client';

import { useState } from 'react';
import type { CardData, CardCategory as CardCategoryType } from '@/lib/types';
import { CARD_CATEGORIES, DEFAULT_PERSONAL_CARDS } from '@/lib/cards-data';
import CardCategory from './CardCategory';

interface CardCollectionProps {
  selection: {
    selectedCards: CardData[];
    toggleCard: (card: CardData) => void;
    isSelected: (cardId: string) => boolean;
    isFull: boolean;
  };
}

export default function CardCollection({ selection }: CardCollectionProps) {
  const [personalCards, setPersonalCards] = useState(DEFAULT_PERSONAL_CARDS);
  const [activeTab, setActiveTab] = useState<string>('independence');

  const handleDateChange = (cardId: string, date: string) => {
    setPersonalCards((prev) =>
      prev.map((c) => (c.id === cardId ? { ...c, date } : c))
    );
  };

  const tabs = CARD_CATEGORIES.map((cat) => ({
    id: cat.id,
    name: cat.name,
    icon: cat.icon,
  }));

  const activeCategory = CARD_CATEGORIES.find((c) => c.id === activeTab);

  return (
    <div>
      {/* Tab navigation */}
      <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`
              flex items-center gap-2 px-4 py-2 rounded-full text-sm font-bold whitespace-nowrap
              transition-all
              ${activeTab === tab.id
                ? 'bg-purple-600 text-white shadow-lg shadow-purple-600/30'
                : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
              }
            `}
          >
            <span>{tab.icon}</span>
            <span>{tab.name}</span>
          </button>
        ))}
      </div>

      {/* Active category cards */}
      {activeCategory && (
        <CardCategory
          name={activeCategory.name}
          icon={activeCategory.icon}
          description={activeCategory.description}
          cards={activeCategory.id === 'personal' ? personalCards : activeCategory.cards}
          isPersonal={activeCategory.id === 'personal'}
          isSelected={selection.isSelected}
          onToggle={selection.toggleCard}
          onDateChange={handleDateChange}
          isFull={selection.isFull}
        />
      )}
    </div>
  );
}
