import React, { useState } from 'react';
import { useStore } from '../../../store/useStore';
import { Link } from 'react-router-dom';

const BuySell: React.FC = () => {
  const { user, wallet } = useStore();
  const [primaryTab, setPrimaryTab] = useState<number>(0);
  const [secondaryTab, setSecondaryTab] = useState<number>(0);
  const [amount, setAmount] = useState<string>('');

  const handlePrimaryTab = (tabNum: number): void => {
    setPrimaryTab(tabNum);
    setSecondaryTab(0);
  };

  const handleSecondaryTab = (tabNum: number): void => setSecondaryTab(tabNum);

  return (
    <div className='no-select' style={{ background: 'transparent' }}>
      <div className='flex' style={{ 
        background: 'var(--bg-tertiary)', 
        borderRadius: '8px', 
        padding: '2px',
        gap: '2px',
        marginBottom: '20px'
      }}>
        <button
          type='button'
          onClick={() => handlePrimaryTab(0)}
          style={{ 
            flex: 1,
            padding: '8px 0', 
            borderRadius: '6px', 
            border: 'none', 
            cursor: 'pointer',
            fontSize: '0.85rem',
            fontWeight: 700,
            background: primaryTab === 0 ? 'var(--success)' : 'transparent',
            color: primaryTab === 0 ? 'white' : 'var(--text-secondary)',
            transition: 'all 0.2s'
          }}
        >
          BUY
        </button>
        <button
          type='button'
          onClick={() => handlePrimaryTab(1)}
          style={{ 
            flex: 1,
            padding: '8px 0', 
            borderRadius: '6px', 
            border: 'none', 
            cursor: 'pointer',
            fontSize: '0.85rem',
            fontWeight: 700,
            background: primaryTab === 1 ? 'var(--danger)' : 'transparent',
            color: primaryTab === 1 ? 'white' : 'var(--text-secondary)',
            transition: 'all 0.2s'
          }}
        >
          SELL
        </button>
      </div>

      <div className='flex' style={{ gap: '16px', marginBottom: '20px' }}>
        {['Market', 'Limit', 'Stop'].map((label, idx) => (
          <button
            key={label}
            type='button'
            onClick={() => handleSecondaryTab(idx)}
            style={{
              background: 'none',
              border: 'none',
              color: secondaryTab === idx ? 'var(--accent-primary)' : 'var(--text-secondary)',
              fontSize: '0.8rem',
              fontWeight: 600,
              cursor: 'pointer',
              padding: '0 0 4px 0',
              borderBottom: secondaryTab === idx ? '2px solid var(--accent-primary)' : '2px solid transparent'
            }}
          >
            {label}
          </button>
        ))}
      </div>

      <div className='flex flex-column' style={{ gap: '16px' }}>
        <div className='flex flex-column' style={{ gap: '6px' }}>
          <div className='flex flex-space-between' style={{ fontSize: '0.75rem' }}>
            <span className='gray'>Price</span>
          </div>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            padding: '10px 12px', 
            borderRadius: '6px', 
            background: 'var(--bg-tertiary)',
            border: '1px solid var(--border-color)' 
          }}>
            <input 
              type='text' 
              value='68,432.10' 
              disabled={secondaryTab === 0}
              style={{ background: 'none', border: 'none', color: secondaryTab === 0 ? 'var(--text-secondary)' : 'var(--text-primary)', flex: 1, fontSize: '0.9rem', fontWeight: 600, outline: 'none' }} 
            />
            <span className='gray' style={{ fontWeight: 700, fontSize: '0.75rem' }}>USDT</span>
          </div>
        </div>

        <div className='flex flex-column' style={{ gap: '6px' }}>
          <div className='flex flex-space-between' style={{ fontSize: '0.75rem' }}>
            <span className='gray'>Amount</span>
            {user && (
              <span className='gray'>Avail: <span style={{ color: 'var(--text-primary)' }}>{primaryTab === 0 ? '15,420.50' : '0.0000'} {primaryTab === 0 ? 'USDT' : 'BTC'}</span></span>
            )}
          </div>
          <div style={{ 
            display: 'flex', 
            alignItems: 'center', 
            padding: '10px 12px', 
            borderRadius: '6px', 
            background: 'var(--bg-tertiary)',
            border: '1px solid var(--border-color)' 
          }}>
            <input 
              type='text' 
              placeholder='0.00' 
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              style={{ background: 'none', border: 'none', color: 'var(--text-primary)', flex: 1, fontSize: '0.9rem', fontWeight: 600, outline: 'none' }} 
            />
            <span className='gray' style={{ fontWeight: 700, fontSize: '0.75rem' }}>BTC</span>
          </div>
        </div>

        <div className='flex flex-space-between' style={{ gap: '6px' }}>
          {[25, 50, 75, 100].map(pct => (
            <button 
              key={pct} 
              onClick={() => setAmount(((15420.50 / 68432.10) * (pct/100)).toFixed(6))}
              style={{ 
                flex: 1, 
                padding: '4px', 
                borderRadius: '4px', 
                background: 'var(--bg-tertiary)',
                border: '1px solid var(--border-color)', 
                fontSize: '0.7rem', 
                color: 'var(--text-secondary)',
                cursor: 'pointer',
                fontWeight: 600
              }}
            >
              {pct}%
            </button>
          ))}
        </div>

        {user ? (
          <button 
            className={`button ${primaryTab === 0 ? 'button-green' : 'button-red'}`} 
            style={{ padding: '12px', fontSize: '1rem', marginTop: '4px', borderRadius: '6px' }}
          >
            {primaryTab === 0 ? 'Buy BTC' : 'Sell BTC'}
          </button>
        ) : (
          <Link to='/login' style={{ textDecoration: 'none', marginTop: '4px' }}>
            <button 
              className='button button-brand full-width' 
              style={{ padding: '12px', fontSize: '1rem', borderRadius: '6px' }}
            >
              Log In to Trade
            </button>
          </Link>
        )}
      </div>
    </div>
  );
};

export default BuySell;
