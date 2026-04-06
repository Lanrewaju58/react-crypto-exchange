import React, { useState, useEffect } from 'react';

interface ITrade {
  id: number;
  price: number;
  amount: number;
  time: string;
  type: 'buy' | 'sell';
}

const TradeHistory: React.FC = () => {
  const [history, setHistory] = useState<ITrade[]>([]);

  useEffect(() => {
    const basePrice = 68432.10;
    const initialTrades = Array.from({ length: 20 }, (_, i) => ({
      id: i,
      price: basePrice + (Math.random() - 0.5) * 20,
      amount: Math.random() * 0.5 + 0.01,
      time: new Date(Date.now() - i * 5000).toLocaleTimeString([], { hour12: false }),
      type: (Math.random() > 0.5 ? 'buy' : 'sell') as 'buy' | 'sell'
    }));
    setHistory(initialTrades);

    const interval = setInterval(() => {
      setHistory(prev => {
        const newTrade: ITrade = {
          id: Date.now(),
          price: parseFloat(prev[0].price.toFixed(2)) + (Math.random() - 0.5) * 5,
          amount: Math.random() * 0.2 + 0.001,
          time: new Date().toLocaleTimeString([], { hour12: false }),
          type: Math.random() > 0.5 ? 'buy' : 'sell'
        };
        return [newTrade, ...prev.slice(0, 19)];
      });
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ height: '100%', display: 'flex', flexDirection: 'column' }}>
      <div className='flex flex-space-between' style={{ padding: '0 8px 12px 0', borderBottom: '1px solid var(--border-color)', marginBottom: '12px' }}>
        <h4 style={{ fontSize: '0.9rem', color: 'var(--text-primary)' }}>Market Trades</h4>
        <div className='flex' style={{ gap: '12px' }}>
          <span className='gray' style={{ fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer', color: 'var(--accent-primary)' }}>Market</span>
          <span className='gray' style={{ fontSize: '0.75rem', fontWeight: 600, cursor: 'pointer' }}>Yours</span>
        </div>
      </div>

      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.75rem' }}>
        <thead>
          <tr style={{ color: 'var(--text-secondary)', fontWeight: 600, textAlign: 'left', textTransform: 'uppercase', fontSize: '0.65rem' }}>
            <th style={{ padding: '4px 0' }}>Price</th>
            <th style={{ padding: '4px 0', textAlign: 'right' }}>Amount</th>
            <th style={{ padding: '4px 0', textAlign: 'right' }}>Time</th>
          </tr>
        </thead>
        <tbody style={{ fontWeight: 600 }}>
          {history.map((trade) => (
            <tr key={trade.id}>
              <td style={{ padding: '4px 0', color: trade.type === 'buy' ? 'var(--success)' : 'var(--danger)' }}>
                {trade.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </td>
              <td style={{ padding: '4px 0', textAlign: 'right' }}>
                {trade.amount.toFixed(4)}
              </td>
              <td style={{ padding: '4px 0', textAlign: 'right', color: 'var(--text-secondary)' }}>
                {trade.time}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default TradeHistory;
