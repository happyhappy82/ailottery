'use client';

import type { LottoSet } from '@/lib/types';
import LottoNumberSet from './LottoNumberSet';

interface GeneratedResultsProps {
  results: LottoSet[];
  onRegenerate: () => void;
  onClear: () => void;
}

export default function GeneratedResults({
  results,
  onRegenerate,
  onClear,
}: GeneratedResultsProps) {
  if (results.length === 0) return null;

  return (
    <div className="bg-white/5 border border-white/10 rounded-2xl p-6">
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-white text-xl font-bold flex items-center gap-2">
          <span className="text-yellow-400">✨</span> 생성된 번호
        </h2>
        <div className="flex gap-2">
          <button
            onClick={onRegenerate}
            className="px-4 py-2 rounded-lg bg-purple-600/20 text-purple-300 text-xs font-bold hover:bg-purple-600/30 transition-colors"
          >
            다시 뽑기
          </button>
          <button
            onClick={onClear}
            className="px-4 py-2 rounded-lg bg-white/5 text-gray-400 text-xs font-bold hover:bg-white/10 transition-colors"
          >
            초기화
          </button>
        </div>
      </div>

      <div className="space-y-4">
        {results.map((set, idx) => (
          <div
            key={set.id}
            className="flex items-center gap-4 p-4 bg-black/20 rounded-xl border border-white/5 hover:border-white/10 transition-colors"
            style={{ animationDelay: `${idx * 100}ms` }}
          >
            <span className="text-gray-500 font-bold text-sm w-16 flex-shrink-0">
              세트 {idx + 1}
            </span>
            <LottoNumberSet numbers={set.numbers} size="sm" />
          </div>
        ))}
      </div>
    </div>
  );
}
