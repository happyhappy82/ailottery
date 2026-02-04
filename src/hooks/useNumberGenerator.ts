'use client';

import { useState, useCallback } from 'react';
import type { CardData, LottoSet, GenerateState } from '@/lib/types';

export function useNumberGenerator() {
  const [state, setState] = useState<GenerateState>({
    isGenerating: false,
    animationPhase: 'idle',
    results: [],
  });

  const generate = useCallback(async (cards: CardData[]) => {
    if (cards.length === 0) return;

    setState({ isGenerating: true, animationPhase: 'gathering', results: [] });

    await delay(500);
    setState((prev) => ({ ...prev, animationPhase: 'charging' }));

    await delay(1000);
    setState((prev) => ({ ...prev, animationPhase: 'exploding' }));

    try {
      const res = await fetch('/api/lotto/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ cards, count: 5 }),
      });

      if (!res.ok) throw new Error('생성 실패');
      const data = await res.json();

      await delay(500);
      setState({
        isGenerating: true,
        animationPhase: 'revealing',
        results: data.sets,
      });

      await delay(1500);
      setState({
        isGenerating: false,
        animationPhase: 'done',
        results: data.sets,
      });
    } catch (err) {
      console.error(err);
      setState({ isGenerating: false, animationPhase: 'idle', results: [] });
    }
  }, []);

  const clearResults = useCallback(() => {
    setState({ isGenerating: false, animationPhase: 'idle', results: [] });
  }, []);

  return {
    generate,
    results: state.results,
    state,
    clearResults,
  };
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
