'use client';

import { useState, useCallback } from 'react';
import type { CardData } from '@/lib/types';
import { MAX_SELECTED_CARDS } from '@/lib/constants';

export function useCardSelection() {
  const [selectedCards, setSelectedCards] = useState<CardData[]>([]);

  const selectCard = useCallback((card: CardData) => {
    setSelectedCards((prev) => {
      if (prev.length >= MAX_SELECTED_CARDS) return prev;
      if (prev.find((c) => c.id === card.id)) return prev;
      return [...prev, card];
    });
  }, []);

  const deselectCard = useCallback((cardId: string) => {
    setSelectedCards((prev) => prev.filter((c) => c.id !== cardId));
  }, []);

  const toggleCard = useCallback((card: CardData) => {
    setSelectedCards((prev) => {
      const exists = prev.find((c) => c.id === card.id);
      if (exists) {
        return prev.filter((c) => c.id !== card.id);
      }
      if (prev.length >= MAX_SELECTED_CARDS) return prev;
      return [...prev, card];
    });
  }, []);

  const isSelected = useCallback(
    (cardId: string) => selectedCards.some((c) => c.id === cardId),
    [selectedCards]
  );

  const clearAll = useCallback(() => {
    setSelectedCards([]);
  }, []);

  return {
    selectedCards,
    selectCard,
    deselectCard,
    toggleCard,
    isSelected,
    isFull: selectedCards.length >= MAX_SELECTED_CARDS,
    clearAll,
  };
}
