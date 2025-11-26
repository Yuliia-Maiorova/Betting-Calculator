import React from 'react';
import { BetResult } from '../types';
import { formatCurrency } from '../utils/calculations';

interface ResultDisplayProps {
  result: BetResult | null;
}

export const ResultDisplay: React.FC<ResultDisplayProps> = ({ result }) => {
  if (!result) {
    return null;
  }

  return (
    <div id="result" className="result-display">
      <h3>Результат розрахунку:</h3>
      <p>
        <strong>Потенційний виграш:</strong>{' '}
        <span id="potential-win">{formatCurrency(result.potentialWin)}</span> ₴
      </p>
      <p>
        <strong>Чистий прибуток:</strong>{' '}
        <span id="profit">{formatCurrency(result.profit)}</span> ₴
      </p>
      <p>
        <strong>Тип гри:</strong>{' '}
        <span id="game-type-result">{result.gameType}</span>
      </p>
    </div>
  );
};
