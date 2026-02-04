import type { BallColor } from './types';

const LOTTO_EPOCH = new Date('2002-12-07T00:00:00+09:00');
const DRAW_DAY = 6; // Saturday
const DRAW_HOUR = 20;
const DRAW_MINUTE = 45;

function toKST(date: Date): Date {
  return new Date(date.toLocaleString('en-US', { timeZone: 'Asia/Seoul' }));
}

export function getCurrentRound(): number {
  const now = new Date();
  const kstNow = toKST(now);
  const diffMs = kstNow.getTime() - LOTTO_EPOCH.getTime();
  const diffWeeks = Math.floor(diffMs / (7 * 24 * 60 * 60 * 1000));
  return diffWeeks + 1;
}

export function getNextDrawDate(): Date {
  const now = new Date();
  const kst = toKST(now);
  const day = kst.getDay();

  let daysUntil = (6 - day + 7) % 7;
  if (daysUntil === 0) {
    if (
      kst.getHours() > DRAW_HOUR ||
      (kst.getHours() === DRAW_HOUR && kst.getMinutes() >= DRAW_MINUTE)
    ) {
      daysUntil = 7;
    }
  }

  const next = new Date(kst);
  next.setDate(next.getDate() + daysUntil);
  next.setHours(DRAW_HOUR, DRAW_MINUTE, 0, 0);
  return next;
}

export function getNextRound(): number {
  const kst = toKST(new Date());
  const day = kst.getDay();
  const currentRound = getCurrentRound();

  if (
    day === DRAW_DAY &&
    (kst.getHours() > DRAW_HOUR ||
      (kst.getHours() === DRAW_HOUR && kst.getMinutes() >= DRAW_MINUTE))
  ) {
    return currentRound + 1;
  }
  return currentRound;
}

export function getBallColor(num: number): BallColor {
  if (num >= 1 && num <= 10) return 'yellow';
  if (num >= 11 && num <= 20) return 'blue';
  if (num >= 21 && num <= 30) return 'red';
  if (num >= 31 && num <= 40) return 'gray';
  return 'green';
}

export function getBallColorClass(num: number): string {
  const colorMap: Record<BallColor, string> = {
    yellow: 'bg-yellow-400 text-yellow-900 shadow-yellow-400/50',
    blue: 'bg-blue-500 text-white shadow-blue-500/50',
    red: 'bg-red-500 text-white shadow-red-500/50',
    gray: 'bg-gray-500 text-white shadow-gray-500/50',
    green: 'bg-green-500 text-white shadow-green-500/50',
  };
  return colorMap[getBallColor(num)];
}

export function formatKRW(amount: number): string {
  if (amount >= 100000000) {
    const eok = Math.floor(amount / 100000000);
    const man = Math.floor((amount % 100000000) / 10000);
    if (man > 0) return `${eok}억 ${man.toLocaleString()}만원`;
    return `${eok}억원`;
  }
  if (amount >= 10000) {
    return `${Math.floor(amount / 10000).toLocaleString()}만원`;
  }
  return `${amount.toLocaleString()}원`;
}
