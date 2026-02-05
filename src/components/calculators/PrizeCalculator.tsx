'use client';

import { useState, useMemo } from 'react';

function formatKRW(amount: number): string {
  if (amount >= 100_000_000) {
    const eok = Math.floor(amount / 100_000_000);
    const man = Math.floor((amount % 100_000_000) / 10_000);
    if (man > 0) return `${eok}억 ${man.toLocaleString()}만원`;
    return `${eok}억원`;
  }
  if (amount >= 10_000) {
    return `${Math.floor(amount / 10_000).toLocaleString()}만원`;
  }
  return `${amount.toLocaleString()}원`;
}

function formatNumber(n: number): string {
  return n.toLocaleString('ko-KR');
}

const SALES_PRESETS = [
  { label: '800억', value: 80_000_000_000 },
  { label: '900억', value: 90_000_000_000 },
  { label: '1000억', value: 100_000_000_000 },
  { label: '1100억', value: 110_000_000_000 },
  { label: '1200억', value: 120_000_000_000 },
];

export default function PrizeCalculator() {
  const [totalSales, setTotalSales] = useState(100_000_000_000); // 1000억
  const [firstWinners, setFirstWinners] = useState(1);
  const [secondWinners, setSecondWinners] = useState(6);
  const [thirdWinners, setThirdWinners] = useState(228);

  const result = useMemo(() => {
    const totalPrizePool = totalSales * 0.5; // 50% of sales
    const fourthTotal = 11_115 * 50_000; // 4등: 고정 50,000원
    const fifthTotal = 182_780 * 5_000; // 5등: 고정 5,000원
    const remainingPool = totalPrizePool - fourthTotal - fifthTotal;

    const firstPool = remainingPool * 0.75;
    const secondPool = remainingPool * 0.125;
    const thirdPool = remainingPool * 0.125;

    const firstPerWinner = firstWinners > 0 ? Math.floor(firstPool / firstWinners) : 0;
    const secondPerWinner = secondWinners > 0 ? Math.floor(secondPool / secondWinners) : 0;
    const thirdPerWinner = thirdWinners > 0 ? Math.floor(thirdPool / thirdWinners) : 0;

    return {
      totalPrizePool,
      remainingPool,
      ranks: [
        {
          rank: 1, label: '1등', desc: '6개 번호 일치',
          totalPool: firstPool, winners: firstWinners, perWinner: firstPerWinner,
          share: '75%', color: 'text-yellow-400', bg: 'bg-yellow-500/10 border-yellow-500/30',
        },
        {
          rank: 2, label: '2등', desc: '5개 + 보너스 일치',
          totalPool: secondPool, winners: secondWinners, perWinner: secondPerWinner,
          share: '12.5%', color: 'text-blue-400', bg: 'bg-blue-500/10 border-blue-500/30',
        },
        {
          rank: 3, label: '3등', desc: '5개 번호 일치',
          totalPool: thirdPool, winners: thirdWinners, perWinner: thirdPerWinner,
          share: '12.5%', color: 'text-green-400', bg: 'bg-green-500/10 border-green-500/30',
        },
        {
          rank: 4, label: '4등', desc: '4개 번호 일치',
          totalPool: fourthTotal, winners: 11_115, perWinner: 50_000,
          share: '고정', color: 'text-purple-400', bg: 'bg-purple-500/10 border-purple-500/30',
        },
        {
          rank: 5, label: '5등', desc: '3개 번호 일치',
          totalPool: fifthTotal, winners: 182_780, perWinner: 5_000,
          share: '고정', color: 'text-orange-400', bg: 'bg-orange-500/10 border-orange-500/30',
        },
      ],
    };
  }, [totalSales, firstWinners, secondWinners, thirdWinners]);

  return (
    <div className="space-y-6">
      {/* Input: Total sales */}
      <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
        <h3 className="text-lg font-bold text-white mb-4">총 판매액 설정</h3>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <input
              type="number"
              min={10_000_000_000}
              max={500_000_000_000}
              step={10_000_000_000}
              value={totalSales}
              onChange={(e) => setTotalSales(Number(e.target.value) || 100_000_000_000)}
              className="w-48 px-4 py-3 bg-slate-800 border border-white/20 rounded-xl text-white text-center text-lg font-bold focus:outline-none focus:border-yellow-500 transition-colors"
            />
            <span className="text-gray-400 text-sm">원 ({formatKRW(totalSales)})</span>
          </div>
          <div className="flex flex-wrap gap-2">
            {SALES_PRESETS.map((preset) => (
              <button
                key={preset.value}
                onClick={() => setTotalSales(preset.value)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  totalSales === preset.value
                    ? 'bg-yellow-600 text-white'
                    : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-white'
                }`}
              >
                {preset.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Input: Winners */}
      <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
        <h3 className="text-lg font-bold text-white mb-4">당첨자 수 설정</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className="text-yellow-400 text-sm font-medium block mb-2">1등 당첨자</label>
            <input
              type="number"
              min={0}
              max={100}
              value={firstWinners}
              onChange={(e) => setFirstWinners(Math.max(0, Number(e.target.value) || 0))}
              className="w-full px-4 py-3 bg-slate-800 border border-white/20 rounded-xl text-white text-center font-bold focus:outline-none focus:border-yellow-500 transition-colors"
            />
          </div>
          <div>
            <label className="text-blue-400 text-sm font-medium block mb-2">2등 당첨자</label>
            <input
              type="number"
              min={0}
              max={1000}
              value={secondWinners}
              onChange={(e) => setSecondWinners(Math.max(0, Number(e.target.value) || 0))}
              className="w-full px-4 py-3 bg-slate-800 border border-white/20 rounded-xl text-white text-center font-bold focus:outline-none focus:border-yellow-500 transition-colors"
            />
          </div>
          <div>
            <label className="text-green-400 text-sm font-medium block mb-2">3등 당첨자</label>
            <input
              type="number"
              min={0}
              max={10000}
              value={thirdWinners}
              onChange={(e) => setThirdWinners(Math.max(0, Number(e.target.value) || 0))}
              className="w-full px-4 py-3 bg-slate-800 border border-white/20 rounded-xl text-white text-center font-bold focus:outline-none focus:border-yellow-500 transition-colors"
            />
          </div>
        </div>
        <p className="text-gray-500 text-xs mt-3">* 4등(11,115명), 5등(182,780명)은 평균 당첨자 수로 고정됩니다.</p>
      </div>

      {/* Prize pool overview */}
      <div className="bg-gradient-to-r from-yellow-900/20 to-orange-900/20 rounded-2xl border border-yellow-600/20 p-5">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p className="text-gray-400 text-sm">총 판매액</p>
            <p className="text-white text-xl font-black">{formatKRW(totalSales)}</p>
          </div>
          <div>
            <p className="text-gray-400 text-sm">총 당첨금 (50%)</p>
            <p className="text-yellow-400 text-xl font-black">{formatKRW(result.totalPrizePool)}</p>
          </div>
        </div>
      </div>

      {/* Results per rank */}
      <div className="space-y-3">
        {result.ranks.map((rank) => (
          <div key={rank.rank} className={`rounded-2xl border p-5 ${rank.bg}`}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-3">
                <span className={`text-2xl font-black ${rank.color}`}>{rank.label}</span>
                <span className="text-gray-400 text-sm">{rank.desc}</span>
              </div>
              <span className="text-gray-500 text-sm">배분 비율: {rank.share}</span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              <div className="bg-black/20 rounded-xl p-3">
                <p className="text-gray-500 text-xs mb-1">총 당첨금</p>
                <p className={`text-lg font-bold ${rank.color}`}>{formatKRW(rank.totalPool)}</p>
              </div>
              <div className="bg-black/20 rounded-xl p-3">
                <p className="text-gray-500 text-xs mb-1">당첨자 수</p>
                <p className="text-lg font-bold text-white">{formatNumber(rank.winners)}명</p>
              </div>
              <div className="bg-black/20 rounded-xl p-3">
                <p className="text-gray-500 text-xs mb-1">1인당 당첨금</p>
                <p className="text-lg font-bold text-white">{formatKRW(rank.perWinner)}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Prize structure info */}
      <div className="bg-white/5 rounded-2xl border border-white/10 p-5">
        <h3 className="text-white font-bold mb-3">당첨금 배분 구조</h3>
        <div className="space-y-2 text-sm text-gray-400">
          <p>💡 총 판매액의 <span className="text-yellow-400 font-bold">50%</span>가 당첨금으로 배분됩니다.</p>
          <p>💡 4등(50,000원), 5등(5,000원) 고정 당첨금을 먼저 제외합니다.</p>
          <p>💡 나머지 금액에서 1등 <span className="text-yellow-400">75%</span>, 2등 <span className="text-blue-400">12.5%</span>, 3등 <span className="text-green-400">12.5%</span>를 배분합니다.</p>
          <p>💡 해당 등위에 당첨자가 없으면 다음 회차로 이월됩니다.</p>
        </div>
      </div>
    </div>
  );
}
