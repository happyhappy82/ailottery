export const MAX_SELECTED_CARDS = 5;
export const DEFAULT_GENERATE_COUNT = 5;
export const MAX_GENERATE_COUNT = 10;
export const MAX_SAVED_NUMBERS = 20;

export const LOTTO_API_URL = '/api/lotto';

export const GRADE_COLORS = {
  UR: {
    border: 'border-purple-500',
    glow: 'shadow-[0_0_20px_rgba(139,92,246,0.5),0_0_40px_rgba(236,72,153,0.3)]',
    bg: 'bg-gradient-to-br from-purple-600 to-pink-500',
    text: 'text-purple-300',
    badge: 'bg-gradient-to-r from-purple-500 to-pink-500',
  },
  SSR: {
    border: 'border-yellow-500',
    glow: 'shadow-[0_0_15px_rgba(255,215,0,0.4),0_0_30px_rgba(255,215,0,0.2)]',
    bg: 'bg-gradient-to-br from-yellow-500 to-orange-500',
    text: 'text-yellow-300',
    badge: 'bg-gradient-to-r from-yellow-500 to-orange-500',
  },
  SR: {
    border: 'border-gray-400',
    glow: 'shadow-[0_0_12px_rgba(192,192,192,0.4),0_0_24px_rgba(192,192,192,0.2)]',
    bg: 'bg-gradient-to-br from-gray-300 to-gray-400',
    text: 'text-gray-300',
    badge: 'bg-gradient-to-r from-gray-400 to-gray-300',
  },
  R: {
    border: 'border-orange-700',
    glow: 'shadow-[0_0_8px_rgba(205,127,50,0.3)]',
    bg: 'bg-gradient-to-br from-orange-700 to-orange-600',
    text: 'text-orange-400',
    badge: 'bg-orange-700',
  },
} as const;

export const GRADE_STARS: Record<string, number> = {
  UR: 5,
  SSR: 4,
  SR: 3,
  R: 2,
};
