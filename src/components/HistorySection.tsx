import React from 'react';
import { BetData } from '../types';

interface HistorySectionProps {
  history: BetData[];
  onClearHistory: () => void;
}

export const HistorySection: React.FC<HistorySectionProps> = ({ history, onClearHistory }) => {
  const handleClearClick = () => {
    if (window.confirm('Ви впевнені, що хочете очистити історію?')) {
      onClearHistory();
    }
  };

  return (
    <div className="history-section">
      <h2>📊 Історія останніх ставок</h2>
      <ul id="history-list">
        {history.length === 0 ? (
          <li style={{ textAlign: 'center', color: '#999' }}>Історія порожня</li>
        ) : (
          history.map((bet, index) => (
            <li key={index} className="history-item">
              <div>
                <strong>{index + 1}.</strong> {bet.gameType}
              </div>
              <div>
                Ставка: {bet.stake} ₴ × {bet.odds}
              </div>
              <div>
                Виграш: {bet.potentialWin} ₴ (прибуток: {bet.profit} ₴)
              </div>
              <div style={{ fontSize: '0.8em', color: '#666' }}>{bet.date}</div>
            </li>
          ))
        )}
      </ul>
      <button id="clear-history" onClick={handleClearClick}>
        Очистити історію
      </button>
    </div>
  );
};
