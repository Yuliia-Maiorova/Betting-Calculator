import { SportType, SportOption, ValidationError } from '../types';

export const SPORT_OPTIONS: SportOption[] = [
  { value: 'poker', label: 'Покер', emoji: '🃏' },
  { value: 'football', label: 'Футбол', emoji: '⚽' },
  { value: 'basketball', label: 'Баскетбол', emoji: '🏀' },
  { value: 'tennis', label: 'Теніс', emoji: '🎾' },
  { value: 'hockey', label: 'Хокей', emoji: '🏒' },
];

export function calculatePotentialWinnings(stake: number, odds: number): number {
  if (stake <= 0 || odds <= 1) {
    throw new Error('Невірна ставка або коефіцієнт');
  }
  return stake * odds;
}

export function calculateProfit(stake: number, odds: number): number {
  const potentialWinnings = calculatePotentialWinnings(stake, odds);
  return potentialWinnings - stake;
}

export function validateInput(stake: number, odds: number): ValidationError[] {
  const errors: ValidationError[] = [];
  
  if (isNaN(stake) || stake <= 0) {
    errors.push({
      field: 'stake',
      message: 'Ставка повинна бути додатним числом.',
    });
  }

  if (isNaN(odds) || odds < 1.01) {
    errors.push({
      field: 'odds',
      message: 'Коефіцієнт повинен бути не менше 1.01.',
    });
  }

  return errors;
}

export function getSportOptionLabel(sportType: SportType): string {
  const option = SPORT_OPTIONS.find(opt => opt.value === sportType);
  return option ? `${option.emoji} ${option.label}` : sportType;
}

export function formatCurrency(value: number): string {
  return value.toFixed(2);
}

export function formatDate(date: Date): string {
  return date.toLocaleString('uk-UA');
}
