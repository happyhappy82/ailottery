'use client';

import type { LatestDrawResponse } from '@/lib/types';
import { formatKRW } from '@/lib/lotto-utils';
import LottoNumberSet from './LottoNumberSet';

interface LatestDrawResultProps {
  data: LatestDrawResponse | null;
  loading: boolean;
}

export default function LatestDrawResult({ data, loading }: LatestDrawResultProps) {
  if (loading) {
    return (
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6 animate-pulse">
        <div className="h-4 bg-white/10 rounded w-40 mb-4" />
        <div className="flex gap-2">
          {Array.from({ length: 7 }).map((_, i) => (
            <div key={i} className="w-10 h-10 bg-white/10 rounded-full" />
          ))}
        </div>
        <div className="h-3 bg-white/10 rounded w-60 mt-4" />
      </div>
    );
  }

  if (!data) {
    return (
      <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
        <p className="text-gray-500 text-sm">당첨 정보를 불러오는 중...</p>
      </div>
    );
  }

  const { draw } = data;

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      <div className="flex items-center gap-2 mb-4">
        <span className="text-yellow-400 text-lg">🏆</span>
        <h3 className="text-white font-bold">
          제{draw.round}회 당첨번호
        </h3>
        <span className="text-gray-500 text-xs ml-auto">{draw.date}</span>
      </div>

      <LottoNumberSet
        numbers={draw.numbers}
        bonusNumber={draw.bonusNumber}
        size="md"
      />

      <div className="mt-4 pt-4 border-t border-white/5">
        <div className="flex justify-between text-sm">
          <span className="text-gray-400">1등 당첨금</span>
          <span className="text-yellow-400 font-bold">{formatKRW(draw.firstPrizeAmount)}</span>
        </div>
        <div className="flex justify-between text-sm mt-1">
          <span className="text-gray-400">1등 당첨자</span>
          <span className="text-white font-bold">{draw.firstPrizeWinners}명</span>
        </div>
      </div>
    </div>
  );
}
