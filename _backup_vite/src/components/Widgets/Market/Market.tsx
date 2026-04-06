import React, { useState, useEffect } from 'react';

interface ICrypto {
  id: number;
  name: string;
  symbol: string;
  icon: string;
  amount: number;
  change: number;
  status: number;
}

const initialData: ICrypto[] = [
  { id: 1, name: 'Bitcoin', symbol: 'BTC', icon: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530a/128/color/btc.png', amount: 68432.10, change: 2.45, status: 1 },
  { id: 2, name: 'Ethereum', symbol: 'ETH', icon: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530a/128/color/eth.png', amount: 3542.80, change: -1.24, status: 2 },
  { id: 3, name: 'Solana', symbol: 'SOL', icon: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530a/128/color/sol.png', amount: 142.50, change: 5.67, status: 1 },
  { id: 4, name: 'Ripple', symbol: 'XRP', icon: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530a/128/color/xrp.png', amount: 0.62, change: 0.15, status: 1 },
  { id: 5, name: 'Cardano', symbol: 'ADA', icon: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530a/128/color/ada.png', amount: 0.45, change: -2.30, status: 2 },
  { id: 6, name: 'Polkadot', symbol: 'DOT', icon: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530a/128/color/dot.png', amount: 7.24, change: 1.12, status: 1 },
  { id: 7, name: 'Chainlink', symbol: 'LINK', icon: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530a/128/color/link.png', amount: 18.45, change: 3.21, status: 1 },
  { id: 8, name: 'Polygon', symbol: 'MATIC', icon: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530a/128/color/matic.png', amount: 0.89, change: -0.45, status: 2 },
];

const Market: React.FC = () => {
  const [markets, setMarkets] = useState<ICrypto[]>(initialData);
  const [search, setSearch] = useState('');
  const [activeTab, setActiveTab] = useState('All');

  useEffect(() => {
    const interval = setInterval(() => {
      setMarkets(prev => prev.map(coin => {
        const volatility = coin.amount * 0.0002;
        const change = (Math.random() - 0.5) * volatility;
        return {
          ...coin,
          amount: coin.amount + change,
          change: coin.change + (Math.random() - 0.5) * 0.05
        };
      }));
    }, 2000);
    return () => clearInterval(interval);
  }, []);

  const filteredMarkets = markets.filter(m => 
    m.symbol.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className='flex flex-column' style={{ height: '100%', background: 'transparent' }}>
      {/* Compact Header */}
      <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border-color)' }}>
        <div style={{ position: 'relative', marginBottom: '12px' }}>
          <i className='material-icons' style={{ 
            position: 'absolute', 
            left: '8px', 
            top: '50%', 
            transform: 'translateY(-50%)', 
            fontSize: '16px',
            color: 'var(--text-secondary)'
          }}>search</i>
          <input 
            type='text' 
            placeholder='Search' 
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={{ 
              padding: '6px 8px 6px 30px', 
              borderRadius: '4px', 
              border: 'none',
              background: 'var(--bg-tertiary)',
              color: 'var(--text-primary)',
              fontSize: '0.8rem',
              width: '100%',
              outline: 'none'
            }} 
          />
        </div>

        <div className='flex' style={{ gap: '12px' }}>
          {['All', 'USDT', 'BTC'].map(tab => (
            <button 
              key={tab}
              onClick={() => setActiveTab(tab)}
              style={{
                background: 'none',
                border: 'none',
                color: activeTab === tab ? 'var(--accent-primary)' : 'var(--text-secondary)',
                fontSize: '0.75rem',
                fontWeight: 600,
                cursor: 'pointer',
                padding: '0 2px 4px 2px',
                borderBottom: activeTab === tab ? '2px solid var(--accent-primary)' : '2px solid transparent'
              }}
            >
              {tab}
            </button>
          ))}
        </div>
      </div>

      {/* Table Header */}
      <div className='flex' style={{ 
        padding: '8px 16px', 
        fontSize: '0.65rem', 
        color: 'var(--text-secondary)', 
        fontWeight: 700, 
        textTransform: 'uppercase'
      }}>
        <div style={{ flex: 1.5 }}>Pair</div>
        <div style={{ flex: 1.2 }}>Price</div>
        <div style={{ flex: 1, textAlign: 'right' }}>Change</div>
      </div>

      {/* Scrollable list */}
      <div style={{ flex: 1, overflowY: 'auto' }}>
        {filteredMarkets.map(item => (
          <div key={item.id} className='flex pointer' style={{ 
            padding: '8px 16px', 
            fontSize: '0.8rem',
          }} onClick={() => {}}>
            <div className='flex flex-v-center' style={{ flex: 1.5, gap: '6px' }}>
              <span style={{ fontWeight: 600 }}>{item.symbol}</span>
              <span className='gray' style={{ fontSize: '0.7rem' }}>/USDT</span>
            </div>
            <div style={{ flex: 1.2, fontWeight: 600, color: item.change >= 0 ? 'var(--success)' : 'var(--danger)' }}>
              {item.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
            </div>
            <div style={{ flex: 1, textAlign: 'right', fontWeight: 600, color: item.change >= 0 ? 'var(--success)' : 'var(--danger)' }}>
              {item.change >= 0 ? '+' : ''}{item.change.toFixed(2)}%
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Market;
