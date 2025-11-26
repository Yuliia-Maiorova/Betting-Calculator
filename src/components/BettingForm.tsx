import React, { useState, useEffect } from 'react';
import { SportType } from '../types';
import { SPORT_OPTIONS, validateInput } from '../utils/calculations';

interface BettingFormProps {
  onSubmit: (stake: number, odds: number, sportType: SportType) => void;
  onRealTimeCalculate: (stake: number, odds: number, sportType: SportType) => void;
}

export const BettingForm: React.FC<BettingFormProps> = ({ onSubmit, onRealTimeCalculate }) => {
  const [stake, setStake] = useState<string>('');
  const [odds, setOdds] = useState<string>('');
  const [sportType, setSportType] = useState<SportType>('poker');
  const [errors, setErrors] = useState<string[]>([]);

  // Real-time calculation effect
  useEffect(() => {
    const stakeNum = parseFloat(stake);
    const oddsNum = parseFloat(odds);
    
    if (!isNaN(stakeNum) && !isNaN(oddsNum) && stakeNum > 0 && oddsNum >= 1.01) {
      onRealTimeCalculate(stakeNum, oddsNum, sportType);
    }
  }, [stake, odds, sportType, onRealTimeCalculate]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const stakeNum = parseFloat(stake);
    const oddsNum = parseFloat(odds);
    
    const validationErrors = validateInput(stakeNum, oddsNum);
    
    if (validationErrors.length > 0) {
      setErrors(validationErrors.map(err => err.message));
      return;
    }
    
    setErrors([]);
    onSubmit(stakeNum, oddsNum, sportType);
  };

  return (
    <form onSubmit={handleSubmit} className="betting-form">
      <label htmlFor="stake">Сумма ставки:</label>
      <input
        type="number"
        id="stake"
        name="stake"
        min="0.01"
        step="any"
        value={stake}
        onChange={(e) => setStake(e.target.value)}
        required
      />

      <label htmlFor="odds">Коефіцієнт:</label>
      <input
        type="number"
        id="odds"
        name="odds"
        step="any"
        min="1.01"
        value={odds}
        onChange={(e) => setOdds(e.target.value)}
        required
      />

      <label htmlFor="sport-type">Тип спорту:</label>
      <select
        id="sport-type"
        name="sport-type"
        value={sportType}
        onChange={(e) => setSportType(e.target.value as SportType)}
        required
      >
        {SPORT_OPTIONS.map(option => (
          <option key={option.value} value={option.value}>
            {option.emoji} {option.label}
          </option>
        ))}
      </select>

      {errors.length > 0 && (
        <div className="error-messages">
          {errors.map((error, index) => (
            <p key={index} style={{ color: '#f44336' }}>{error}</p>
          ))}
        </div>
      )}

      <button type="submit">Розрахувати</button>
    </form>
  );
};
