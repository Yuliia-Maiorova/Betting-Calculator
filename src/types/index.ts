export type SportType = 'poker' | 'football' | 'basketball' | 'tennis' | 'hockey';

export interface SportOption {
  value: SportType;
  label: string;
  emoji: string;
}

export interface BetData {
  gameType: string;
  stake: number;
  odds: number;
  potentialWin: string;
  profit: string;
  date: string;
}

export interface BetResult {
  potentialWin: number;
  profit: number;
  gameType: string;
}

export interface ValidationError {
  field: string;
  message: string;
}
