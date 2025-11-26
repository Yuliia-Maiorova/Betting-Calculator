import { useState, useCallback } from 'react';
import { BettingForm } from './components/BettingForm';
import { ResultDisplay } from './components/ResultDisplay';
import { HistorySection } from './components/HistorySection';
import { BetData, BetResult, SportType } from './types';
import { useLocalStorage } from './hooks/useLocalStorage';
import {
  calculatePotentialWinnings,
  calculateProfit,
  getSportOptionLabel,
  formatCurrency,
  formatDate,
} from './utils/calculations';
import './App.css';

const MAX_HISTORY_ITEMS = 5;

function App() {
  const [result, setResult] = useState<BetResult | null>(null);
  const [history, setHistory] = useLocalStorage<BetData[]>('bettingHistory', []);

  const handleRealTimeCalculate = useCallback(
    (stake: number, odds: number, sportType: SportType) => {
      try {
        const potentialWin = calculatePotentialWinnings(stake, odds);
        const profit = calculateProfit(stake, odds);
        const gameType = getSportOptionLabel(sportType);

        setResult({
          potentialWin,
          profit,
          gameType,
        });
      } catch (error) {
        console.error('Помилка розрахунку:', error);
        setResult(null);
      }
    },
    []
  );

  const handleSubmit = useCallback(
    (stake: number, odds: number, sportType: SportType) => {
      try {
        const potentialWin = calculatePotentialWinnings(stake, odds);
        const profit = calculateProfit(stake, odds);
        const gameType = getSportOptionLabel(sportType);

        setResult({
          potentialWin,
          profit,
          gameType,
        });

        const betData: BetData = {
          gameType,
          stake,
          odds,
          potentialWin: formatCurrency(potentialWin),
          profit: formatCurrency(profit),
          date: formatDate(new Date()),
        };

        setHistory((prevHistory) => {
          const newHistory = [betData, ...prevHistory];
          return newHistory.slice(0, MAX_HISTORY_ITEMS);
        });
      } catch (error) {
        console.error('Помилка розрахунку:', error);
      }
    },
    [setHistory]
  );

  const handleClearHistory = useCallback(() => {
    setHistory([]);
  }, [setHistory]);

  return (
    <div className="betting-calculator">
      <h1>Betting Calculator</h1>
      <BettingForm onSubmit={handleSubmit} onRealTimeCalculate={handleRealTimeCalculate} />
      <ResultDisplay result={result} />
      <HistorySection history={history} onClearHistory={handleClearHistory} />
    </div>
  );
}

export default App;
