'use client';

import { useState, useMemo } from 'react';

const TAX_FREE_LIMIT = 50_000; // 5만원 이하 비과세
const LOW_TAX_LIMIT = 300_000_000; // 3억원
const LOW_TAX_RATE = 0.22; // 22% (소득세 20% + 주민세 2%)
const HIGH_TAX_RATE = 0.33; // 33% (소득세 30% + 주민세 3%)

function formatKRW(amount: number): string {
  if (amount >= 100_000_000) {
    const eok = Math.floor(amount / 100_000_000);
    const remainder = amount % 100_000_000;
    const man = Math.floor(remainder / 10_000);
    if (man > 0) return `${eok}억 ${man.toLocaleString()}만원`;
    return `${eok}억원`;
  }
  if (amount >= 10_000) {
    return `${Math.floor(amount / 10_000).toLocaleString()}만원`;
  }
  return `${amount.toLocaleString()}원`;
}

function formatExact(amount: number): string {
  return `${amount.toLocaleString('ko-KR')}원`;
}

const PRIZE_PRESETS = [
  { label: '10억', value: 1_000_000_000 },
  { label: '20억', value: 2_000_000_000 },
  { label: '30억', value: 3_000_000_000 },
  { label: '50억', value: 5_000_000_000 },
  { label: '100억', value: 10_000_000_000 },
];

export default function TaxCalculator() {
  const [prizeAmount, setPrizeAmount] = useState(2_000_000_000); // 20억

  const result = useMemo(() => {
    if (prizeAmount <= TAX_FREE_LIMIT) {
      return {
        grossPrize: prizeAmount,
        taxFree: true,
        lowBracketAmount: 0,
        lowBracketTax: 0,
        highBracketAmount: 0,
        highBracketTax: 0,
        totalTax: 0,
        netPrize: prizeAmount,
        effectiveRate: 0,
      };
    }

    const taxableAmount = prizeAmount; // 전체 금액에 대해 과세
    let lowBracketAmount: number;
    let lowBracketTax: number;
    let highBracketAmount: number;
    let highBracketTax: number;

    if (taxableAmount <= LOW_TAX_LIMIT) {
      lowBracketAmount = taxableAmount;
      lowBracketTax = Math.floor(lowBracketAmount * LOW_TAX_RATE);
      highBracketAmount = 0;
      highBracketTax = 0;
    } else {
      lowBracketAmount = LOW_TAX_LIMIT;
      lowBracketTax = Math.floor(lowBracketAmount * LOW_TAX_RATE);
      highBracketAmount = taxableAmount - LOW_TAX_LIMIT;
      highBracketTax = Math.floor(highBracketAmount * HIGH_TAX_RATE);
    }

    const totalTax = lowBracketTax + highBracketTax;
    const netPrize = prizeAmount - totalTax;
    const effectiveRate = (totalTax / prizeAmount) * 100;

    return {
      grossPrize: prizeAmount,
      taxFree: false,
      lowBracketAmount,
      lowBracketTax,
      highBracketAmount,
      highBracketTax,
      totalTax,
      netPrize,
      effectiveRate,
    };
  }, [prizeAmount]);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const value = e.target.value.replace(/[^0-9]/g, '');
    setPrizeAmount(Number(value) || 0);
  };

  return (
    <div className="space-y-6">
      {/* Input section */}
      <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
        <h3 className="text-lg font-bold text-white mb-4">당첨금 입력</h3>
        <div className="flex flex-col gap-4">
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={prizeAmount.toLocaleString('ko-KR')}
              onChange={handleInputChange}
              className="w-56 px-4 py-3 bg-slate-800 border border-white/20 rounded-xl text-white text-right text-lg font-bold focus:outline-none focus:border-yellow-500 transition-colors"
            />
            <span className="text-gray-400">원</span>
          </div>
          <p className="text-gray-500 text-sm">{formatKRW(prizeAmount)}</p>
          <div className="flex flex-wrap gap-2">
            {PRIZE_PRESETS.map((preset) => (
              <button
                key={preset.value}
                onClick={() => setPrizeAmount(preset.value)}
                className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-all ${
                  prizeAmount === preset.value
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

      {/* Tax brackets info */}
      <div className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 rounded-2xl border border-blue-600/20 p-5">
        <h3 className="text-white font-bold mb-3">세금 구간</h3>
        <div className="space-y-3">
          <div className="flex items-center justify-between p-3 bg-black/20 rounded-xl">
            <div>
              <p className="text-gray-300 text-sm font-medium">5만원 이하</p>
              <p className="text-gray-500 text-xs">비과세</p>
            </div>
            <span className="text-green-400 font-bold">0%</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-black/20 rounded-xl">
            <div>
              <p className="text-gray-300 text-sm font-medium">3억원 이하</p>
              <p className="text-gray-500 text-xs">소득세 20% + 주민세 2%</p>
            </div>
            <span className="text-yellow-400 font-bold">22%</span>
          </div>
          <div className="flex items-center justify-between p-3 bg-black/20 rounded-xl">
            <div>
              <p className="text-gray-300 text-sm font-medium">3억원 초과분</p>
              <p className="text-gray-500 text-xs">소득세 30% + 주민세 3%</p>
            </div>
            <span className="text-red-400 font-bold">33%</span>
          </div>
        </div>
      </div>

      {/* Calculation result */}
      {result.taxFree ? (
        <div className="bg-green-500/10 rounded-2xl border border-green-500/30 p-6 text-center">
          <p className="text-green-400 text-xl font-bold">비과세 대상</p>
          <p className="text-gray-400 text-sm mt-2">5만원 이하 당첨금은 세금이 부과되지 않습니다.</p>
          <p className="text-white text-3xl font-black mt-3">{formatKRW(result.netPrize)}</p>
        </div>
      ) : (
        <div className="space-y-4">
          {/* Breakdown */}
          <div className="bg-white/5 rounded-2xl border border-white/10 p-6">
            <h3 className="text-lg font-bold text-white mb-4">세금 계산 내역</h3>

            <div className="space-y-4">
              {/* Low bracket */}
              <div className="flex items-center justify-between p-3 bg-yellow-500/5 rounded-xl border border-yellow-500/10">
                <div>
                  <p className="text-yellow-400 text-sm font-medium">3억원 이하 구간 (22%)</p>
                  <p className="text-gray-500 text-xs">과세 대상: {formatKRW(result.lowBracketAmount)}</p>
                </div>
                <span className="text-yellow-400 font-bold text-lg">-{formatKRW(result.lowBracketTax)}</span>
              </div>

              {/* High bracket */}
              {result.highBracketAmount > 0 && (
                <div className="flex items-center justify-between p-3 bg-red-500/5 rounded-xl border border-red-500/10">
                  <div>
                    <p className="text-red-400 text-sm font-medium">3억원 초과 구간 (33%)</p>
                    <p className="text-gray-500 text-xs">과세 대상: {formatKRW(result.highBracketAmount)}</p>
                  </div>
                  <span className="text-red-400 font-bold text-lg">-{formatKRW(result.highBracketTax)}</span>
                </div>
              )}

              {/* Divider */}
              <div className="border-t border-white/10 my-2" />

              {/* Total tax */}
              <div className="flex items-center justify-between p-3">
                <div>
                  <p className="text-white font-bold">총 세금</p>
                  <p className="text-gray-500 text-xs">실효 세율: {result.effectiveRate.toFixed(1)}%</p>
                </div>
                <span className="text-red-400 font-black text-xl">-{formatKRW(result.totalTax)}</span>
              </div>
            </div>
          </div>

          {/* Final result */}
          <div className="bg-gradient-to-r from-green-900/30 to-emerald-900/30 rounded-2xl border border-green-500/30 p-6">
            <div className="text-center">
              <p className="text-gray-400 text-sm mb-1">세후 실수령액</p>
              <p className="text-green-400 text-4xl font-black">{formatKRW(result.netPrize)}</p>
              <p className="text-gray-500 text-xs mt-2">{formatExact(result.netPrize)}</p>
            </div>

            <div className="grid grid-cols-3 gap-3 mt-6">
              <div className="text-center bg-black/20 rounded-xl p-3">
                <p className="text-gray-500 text-xs mb-1">당첨금</p>
                <p className="text-white font-bold text-sm">{formatKRW(result.grossPrize)}</p>
              </div>
              <div className="text-center bg-black/20 rounded-xl p-3">
                <p className="text-gray-500 text-xs mb-1">세금</p>
                <p className="text-red-400 font-bold text-sm">{formatKRW(result.totalTax)}</p>
              </div>
              <div className="text-center bg-black/20 rounded-xl p-3">
                <p className="text-gray-500 text-xs mb-1">실효세율</p>
                <p className="text-yellow-400 font-bold text-sm">{result.effectiveRate.toFixed(1)}%</p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Info box */}
      <div className="bg-white/5 rounded-2xl border border-white/10 p-5">
        <h3 className="text-white font-bold mb-3">알아두세요</h3>
        <div className="space-y-2 text-sm text-gray-400">
          <p>📌 로또 당첨금은 <span className="text-yellow-400 font-bold">기타소득</span>으로 분류됩니다.</p>
          <p>📌 세금은 당첨금 수령 시 <span className="text-yellow-400 font-bold">원천징수</span>되어 별도 신고 불필요합니다.</p>
          <p>📌 3억원 초과분에 대해서만 33% 세율이 적용됩니다 (누진세).</p>
          <p>📌 당첨금 수령 기한은 지급 개시일로부터 <span className="text-yellow-400 font-bold">1년</span>입니다.</p>
        </div>
      </div>
    </div>
  );
}
