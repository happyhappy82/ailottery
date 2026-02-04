'use client';

import { useCountdown } from '@/hooks/useCountdown';

export default function DrawCountdown() {
  const { days, hours, minutes, seconds, isDrawDay, nextRound } = useCountdown();

  const pad = (n: number) => String(n).padStart(2, '0');

  return (
    <div className={`
      bg-gradient-to-r from-purple-900/30 to-indigo-900/30
      border border-purple-500/20 rounded-2xl p-6 text-center
      ${isDrawDay ? 'animate-pulse-slow' : ''}
    `}>
      <p className="text-gray-400 text-sm mb-2">
        {isDrawDay ? '🎉 오늘 추첨일입니다!' : '다음 추첨까지'}
      </p>
      <h2 className="text-white font-bold text-lg mb-3">
        제{nextRound}회 추첨
      </h2>
      <div className="flex items-center justify-center gap-3">
        <TimeBlock value={days} label="일" />
        <span className="text-purple-400 text-2xl font-bold animate-digit">:</span>
        <TimeBlock value={hours} label="시" />
        <span className="text-purple-400 text-2xl font-bold animate-digit">:</span>
        <TimeBlock value={pad(minutes)} label="분" />
        <span className="text-purple-400 text-2xl font-bold animate-digit">:</span>
        <TimeBlock value={pad(seconds)} label="초" />
      </div>
    </div>
  );
}

function TimeBlock({ value, label }: { value: number | string; label: string }) {
  return (
    <div className="flex flex-col items-center">
      <span className="text-white text-3xl md:text-4xl font-black tabular-nums tracking-tight">
        {value}
      </span>
      <span className="text-gray-500 text-[10px] uppercase tracking-wider mt-1">{label}</span>
    </div>
  );
}
