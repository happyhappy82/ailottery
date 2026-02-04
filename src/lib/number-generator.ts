import type { CardData, LottoSet } from './types';

export function generateLottoSets(
  cards: CardData[],
  count: number = 5
): LottoSet[] {
  const validCards = cards.filter((c) => c.date !== null);
  if (validCards.length === 0) {
    return generatePureRandom(count, cards.map((c) => c.id));
  }

  const allCandidates = extractAllCandidates(validCards);
  const sets: LottoSet[] = [];

  for (let i = 0; i < count; i++) {
    const selected = new Set<number>();
    const hash = computeHash(validCards, i);

    const weighted = applyWeights(allCandidates);
    const shuffled = seededShuffle(weighted, hash);

    const maxFromSeed = Math.min(
      4,
      shuffled.length,
      Math.ceil(validCards.reduce((sum, c) => sum + c.seedWeight, 0))
    );

    for (let j = 0; j < maxFromSeed && selected.size < 6; j++) {
      const num = shuffled[j];
      if (num >= 1 && num <= 45) {
        selected.add(num);
      }
    }

    while (selected.size < 6) {
      selected.add(cryptoRandomInt(1, 45, selected));
    }

    sets.push({
      id: generateId(),
      numbers: [...selected].sort((a, b) => a - b),
      sourceCards: cards.map((c) => c.id),
      timestamp: Date.now(),
    });
  }

  return sets;
}

function extractCandidatesFromDate(dateStr: string): number[] {
  const [year, month, day] = dateStr.split('-').map(Number);
  const candidates: number[] = [];

  if (month >= 1 && month <= 45) candidates.push(month);
  if (day >= 1 && day <= 45) candidates.push(day);

  const yearLast2 = year % 100;
  if (yearLast2 >= 1 && yearLast2 <= 45) candidates.push(yearLast2);

  const digitSum =
    String(year)
      .split('')
      .reduce((s, d) => s + Number(d), 0) +
    String(month)
      .split('')
      .reduce((s, d) => s + Number(d), 0) +
    String(day)
      .split('')
      .reduce((s, d) => s + Number(d), 0);
  const modSum = ((digitSum - 1) % 45) + 1;
  candidates.push(modSum);

  const monthDay = month * day;
  if (monthDay >= 1 && monthDay <= 45) candidates.push(monthDay);

  const monthPlusDay = month + day;
  if (monthPlusDay >= 1 && monthPlusDay <= 45) candidates.push(monthPlusDay);

  const dayMonth = day * 10 + month;
  if (dayMonth >= 1 && dayMonth <= 45) candidates.push(dayMonth);

  const yearDigits = String(year).split('').map(Number);
  for (let i = 0; i < yearDigits.length - 1; i++) {
    const twoDigit = yearDigits[i] * 10 + yearDigits[i + 1];
    if (twoDigit >= 1 && twoDigit <= 45) candidates.push(twoDigit);
  }

  return [...new Set(candidates)];
}

function extractAllCandidates(cards: CardData[]): Map<number, number> {
  const candidateMap = new Map<number, number>();

  for (const card of cards) {
    if (!card.date) continue;
    const candidates = extractCandidatesFromDate(card.date);
    for (const num of candidates) {
      const current = candidateMap.get(num) || 0;
      candidateMap.set(num, current + card.seedWeight);
    }
  }

  return candidateMap;
}

function applyWeights(candidateMap: Map<number, number>): number[] {
  return [...candidateMap.entries()]
    .sort((a, b) => b[1] - a[1])
    .map(([num]) => num);
}

function computeHash(cards: CardData[], salt: number): number {
  const str =
    cards.map((c) => c.date || c.id).join('|') + '|' + salt + '|' + Date.now();
  let hash = 0;
  for (let i = 0; i < str.length; i++) {
    const char = str.charCodeAt(i);
    hash = (hash << 5) - hash + char;
    hash = hash & hash;
  }
  return Math.abs(hash);
}

function seededShuffle(arr: number[], seed: number): number[] {
  const result = [...arr];
  let s = seed;
  for (let i = result.length - 1; i > 0; i--) {
    s = (s * 1103515245 + 12345) & 0x7fffffff;
    const j = s % (i + 1);
    [result[i], result[j]] = [result[j], result[i]];
  }
  return result;
}

function cryptoRandomInt(min: number, max: number, exclude: Set<number>): number {
  const range = max - min + 1;
  let result: number;
  do {
    const array = new Uint32Array(1);
    crypto.getRandomValues(array);
    result = min + (array[0] % range);
  } while (exclude.has(result));
  return result;
}

function generatePureRandom(count: number, cardIds: string[]): LottoSet[] {
  const sets: LottoSet[] = [];
  for (let i = 0; i < count; i++) {
    const numbers = new Set<number>();
    while (numbers.size < 6) {
      const array = new Uint32Array(1);
      crypto.getRandomValues(array);
      numbers.add(1 + (array[0] % 45));
    }
    sets.push({
      id: generateId(),
      numbers: [...numbers].sort((a, b) => a - b),
      sourceCards: cardIds,
      timestamp: Date.now(),
    });
  }
  return sets;
}

function generateId(): string {
  return Math.random().toString(36).substring(2, 9) + Date.now().toString(36);
}
