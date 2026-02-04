'use client';

import { useState, useEffect } from 'react';
import { getNextDrawDate, getNextRound } from '@/lib/lotto-utils';
import type { CountdownState } from '@/lib/types';

export function useCountdown(): CountdownState {
  const [state, setState] = useState<CountdownState>({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0,
    isDrawDay: false,
    nextRound: getNextRound(),
  });

  useEffect(() => {
    const update = () => {
      const now = new Date();
      const target = getNextDrawDate();
      const diff = target.getTime() - now.getTime();

      if (diff <= 0) {
        setState({
          days: 0,
          hours: 0,
          minutes: 0,
          seconds: 0,
          isDrawDay: true,
          nextRound: getNextRound(),
        });
        return;
      }

      const days = Math.floor(diff / (1000 * 60 * 60 * 24));
      const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
      const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
      const seconds = Math.floor((diff % (1000 * 60)) / 1000);

      const kstNow = new Date(now.toLocaleString('en-US', { timeZone: 'Asia/Seoul' }));
      const isDrawDay = kstNow.getDay() === 6;

      setState({
        days,
        hours,
        minutes,
        seconds,
        isDrawDay,
        nextRound: getNextRound(),
      });
    };

    update();
    const interval = setInterval(update, 1000);
    return () => clearInterval(interval);
  }, []);

  return state;
}
