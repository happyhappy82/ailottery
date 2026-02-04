// --- 카드 시스템 ---

export type CardGrade = 'UR' | 'SSR' | 'SR' | 'R';

export type CardCategory = 'independence' | 'republic' | 'festival' | 'personal';

export interface HistoryCardData {
  id: string;
  name: string;
  date: string;
  grade: CardGrade;
  category: CardCategory;
  description: string;
  imagePath: string;
  seedWeight: number;
}

export interface PersonalCardData {
  id: string;
  name: string;
  date: string | null;
  grade: CardGrade;
  category: 'personal';
  description: string;
  imagePath: string;
  seedWeight: number;
}

export type CardData = HistoryCardData | PersonalCardData;

// --- 로또 ---

export type BallColor = 'yellow' | 'blue' | 'red' | 'gray' | 'green';

export interface LottoSet {
  id: string;
  numbers: number[];
  sourceCards: string[];
  timestamp: number;
}

export interface DrawResult {
  round: number;
  date: string;
  numbers: number[];
  bonusNumber: number;
  totalSales: number;
  firstPrizeAmount: number;
  firstPrizeWinners: number;
  firstPrizeTotal: number;
}

export interface NextDrawInfo {
  round: number;
  date: string;
  drawTime: string;
}

// --- API 응답 ---

export interface DhLotteryResponse {
  totSellamnt: number;
  returnValue: 'success' | 'fail';
  drwNoDate: string;
  firstWinamnt: number;
  drwNo: number;
  drwtNo1: number;
  drwtNo2: number;
  drwtNo3: number;
  drwtNo4: number;
  drwtNo5: number;
  drwtNo6: number;
  bnusNo: number;
  firstPrzwnerCo: number;
  firstAccumamnt: number;
}

export interface LatestDrawResponse {
  draw: DrawResult;
  nextDraw: NextDrawInfo;
}

export interface GenerateRequest {
  cards: CardData[];
  count: number;
}

export interface GenerateResponse {
  sets: LottoSet[];
  generatedAt: string;
}

// --- UI 상태 ---

export interface CardSelectionState {
  selectedCards: CardData[];
  maxCards: 5;
}

export interface GenerateState {
  isGenerating: boolean;
  animationPhase: 'idle' | 'gathering' | 'charging' | 'exploding' | 'revealing' | 'done';
  results: LottoSet[];
}

export interface CountdownState {
  days: number;
  hours: number;
  minutes: number;
  seconds: number;
  isDrawDay: boolean;
  nextRound: number;
}
