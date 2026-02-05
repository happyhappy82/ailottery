'use client';

import { useState, useMemo } from 'react';

const TOTAL_COMBINATIONS = 8_145_060; // C(45,6)

const RANK_DATA = [
  { rank: 1, label: '1등', desc: '6개 번호 일치', ways: 1, color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/30' },
  { rank: 2, label: '2등', desc: '5개 + 보너스 일치', ways: 6, color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/30' },
  { rank: 3, label: '3등', desc: '5개 번호 일치', ways: 228, color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/30' },
  { rank: 4, label: '4등', desc: '4개 번호 일치', ways: 11_115, color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/30' },
  { rank: 5, label: '5등', desc: '3개 번호 일치', ways: 182_780, color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/30' },
];

function formatProbability(prob: number): string {
  if (prob >= 1) return '100%';
  if (prob >= 0.01) return `${(prob * 100).toFixed(2)}%`;
  if (prob >= 0.0001) return `${(prob * 100).toFixed(4)}%`;
  return `${(prob * 100).toFixed(6)}%`;
}

function formatNumber(n: number): string {
  return n.toLocaleString('ko-KR');
}

export default function ProbabilityCalculator() {
  const [gameCount, setGameCount] = useState(1);

  const calculations = useMemo(() => {
    return RANK_DATA.map((rank) => {
      const singleProb = rank.ways / TOTAL_COMBINATIONS;
      // P(at least 1 win) = 1 - P(no win)^n = 1 - (1 - p)^n
      const cumulativeProb = 1 - Math.pow(1 - singleProb, gameCount);
      const expectedGames = Math.ceil(1 / singleProb);
      return {
        ...rank,
        singleProb,
        cumulativeProb,
        expectedGames,
        odds: `1 / ${formatNumber(Math.round(TOTAL_COMBINATIONS / rank.ways))}`,
      };
    });
  }, [gameCount]);

  const presets = [1, 5, 10, 50, 100, 520, 1000];

  return (
    <div className="space-y-6">
      {/* Input section */}
      <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
        <h3 className="text-lg font-bold text-white mb-4">구매 게임 수</h3>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <input
              type="number"
              min={1}
              max={100000}
              value={gameCount}
              onChange={(e) => setGameCount(Math.max(1, Math.min(100000, Number(e.target.value) || 1)))}
              className="w-32 px-4 py-3 bg-slate-800 border border-white/20 rounded-xl text-white text-center text-lg font-bold focus:outline-none focus:border-yellow-500 transition-colors"
            />
            <span className="text-gray-400">게임</span>
            <span className="text-gray-500 text-sm ml-2">
              ({formatNumber(gameCount * 1000)}원)
            </span>
          </div>
          <div className="flex flex-wrap gap-2">
            {presets.map((n) => (
              <button
                key={n}
                onClick={() => setGameCount(n)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  gameCount === n
                    ? 'bg-yellow-600 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                {n}게임
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Total combinations info */}
      <div className="bg-gradient-to-r from-yellow-900/20 to-orange-900/20 rounded-2xl border border-yellow-600/20 p-5">
        <div className="flex items-center gap-3 mb-2">
          <span className="text-2xl">🔢</span>
          <div>
            <p className="text-yellow-400 font-bold">전체 조합 수</p>
            <p className="text-white text-2xl font-black">{formatNumber(TOTAL_COMBINATIONS)}</p>
          </div>
        </div>
        <p className="text-gray-400 text-sm">45개 숫자 중 6개를 선택하는 경우의 수 C(45,6)</p>
      </div>

      {/* Results */}
      <div className="space-y-3">
        {calculations.map((calc) => (
          <div
            key={calc.rank}
            className={`rounded-2xl border p-5 transition-all ${calc.bg}`}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className={`text-2xl font-black ${calc.color}`}>{calc.label}</span>
                <span className="text-gray-400 text-sm">{calc.desc}</span>
              </div>
              <span className="text-gray-500 text-xs font-mono">{calc.odds}</span>
            </div>

            {/* Single game probability */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="bg-black/20 rounded-xl p-3">
                <p className="text-gray-500 text-xs mb-1">1게임 당첨 확률</p>
                <p className={`text-lg font-bold ${calc.color}`}>
                  {formatProbability(calc.singleProb)}
                </p>
              </div>
              <div className="bg-black/20 rounded-xl p-3">
                <p className="text-gray-500 text-xs mb-1">
                  {formatNumber(gameCount)}게임 중 1번 이상 당첨 확률
                </p>
                <p className="text-lg font-bold text-white">
                  {formatProbability(calc.cumulativeProb)}
                </p>
              </div>
              <div className="bg-black/20 rounded-xl p-3">
                <p className="text-gray-500 text-xs mb-1">평균 당첨까지 필요 게임 수</p>
                <p className="text-lg font-bold text-gray-300">
                  {formatNumber(calc.expectedGames)}게임
                </p>
              </div>
            </div>

            {/* Probability bar */}
            <div className="mt-3">
              <div className="w-full h-2 bg-black/30 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full transition-all duration-500 ${
                    calc.rank === 1 ? 'bg-yellow-500' :
                    calc.rank === 2 ? 'bg-blue-500' :
                    calc.rank === 3 ? 'bg-green-500' :
                    calc.rank === 4 ? 'bg-purple-500' :
                    'bg-orange-500'
                  }`}
                  style={{ width: `${Math.max(0.5, calc.cumulativeProb * 100)}%` }}
                />
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Fun facts */}
      <div className="bg-white/5 rounded-2xl border border-white/10 p-5">
        <h3 className="text-white font-bold mb-3">재미있는 비교</h3>
        <div className="space-y-2 text-sm text-gray-400">
          <p>⚡ 벼락에 맞을 확률: 약 1/100만 → 로또 1등보다 <span className="text-yellow-400 font-bold">8배</span> 높음</p>
          <p>🌟 별똥별을 볼 확률: 약 1/100만 → 로또 1등보다 <span className="text-yellow-400 font-bold">8배</span> 높음</p>
          <p>🃏 로얄 플러시 확률: 약 1/65만 → 로또 1등보다 <span className="text-yellow-400 font-bold">12배</span> 높음</p>
          <p>🎯 매주 1게임씩 산다면 1등까지 평균 <span className="text-yellow-400 font-bold">{formatNumber(Math.ceil(TOTAL_COMBINATIONS / 52))}년</span> 소요</p>
        </div>
      </div>
    </div>
  );
}
