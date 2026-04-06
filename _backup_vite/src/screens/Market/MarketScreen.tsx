import { useState, useEffect } from 'react';

// components
import SiteLayout from '../../layouts/SiteLayout';
import Header from '../../components/Header/Header';
import Market from '../../components/Widgets/Market/Market';
import BuySell from '../../components/Widgets/BuySell/BuySell';
import BuyOrders from '../../components/Widgets/BuyOrders/BuyOrders';
import SellOrders from '../../components/Widgets/SellOrders/SellOrders';
import TradeHistory from '../../components/Widgets/TradeHistory/TradeHistory';
import CandleStick from '../../components/Widgets/CandleStick/CandleStick';

// interfaces
interface ICrypto {
  id: number;
  name: string;
  icon: string;
  symbol: string;
  amount: string;
  change: string;
}

const coinData: ICrypto = {
  id: 1,
  name: 'Bitcoin',
  symbol: 'BTC',
  change: '+2.45%',
  icon: 'https://cdn.jsdelivr.net/gh/atomiclabs/cryptocurrency-icons@1a63530a/128/color/btc.png',
  amount: '68,432.10',
};

const MarketScreen: React.FC = () => {
  const [coinInfo] = useState<ICrypto>(coinData);

  return (
    <SiteLayout fullWidth>
      <Header />
      
      <div className='flex flex-column' style={{ height: 'calc(100vh - 60px)', overflow: 'hidden' }}>
        {/* Top Ticker Bar (High Density) */}
        <div className='glass' style={{ 
          padding: '8px 20px', 
          borderBottom: '1px solid var(--border-color)',
          display: 'flex',
          alignItems: 'center',
          gap: '24px',
          background: 'var(--bg-secondary)',
          minHeight: '52px'
        }}>
          <div className='flex flex-v-center' style={{ gap: '10px', paddingRight: '12px', borderRight: '1px solid var(--border-color)' }}>
            <img src={coinInfo.icon} alt={coinInfo.symbol} style={{ width: '24px', height: '24px' }} />
            <h3 style={{ margin: 0, fontSize: '1rem', fontWeight: 700 }}>{coinInfo.symbol}/USDT</h3>
          </div>
          
          <div className='flex flex-column'>
            <span className='green' style={{ fontSize: '1rem', fontWeight: 700 }}>{coinInfo.amount}</span>
            <span className='gray' style={{ fontSize: '0.65rem' }}>$ {coinInfo.amount}</span>
          </div>

          <div className='flex flex-column'>
            <span className='gray' style={{ fontSize: '0.6rem', textTransform: 'uppercase', fontWeight: 700 }}>24h Change</span>
            <span className='green' style={{ fontSize: '0.8rem', fontWeight: 700 }}>{coinInfo.change}</span>
          </div>

          <div className='flex flex-column'>
            <span className='gray' style={{ fontSize: '0.6rem', textTransform: 'uppercase', fontWeight: 700 }}>24h High</span>
            <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>69,120.00</span>
          </div>

          <div className='flex flex-column'>
            <span className='gray' style={{ fontSize: '0.6rem', textTransform: 'uppercase', fontWeight: 700 }}>24h Low</span>
            <span style={{ fontSize: '0.8rem', fontWeight: 700 }}>67,840.45</span>
          </div>
        </div>

        <div className='flex-1 flex' style={{ overflow: 'hidden' }}>
          {/* Left Column: Order Book (approx 18%) */}
          <div style={{ width: '260px', borderRight: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'var(--bg-secondary)' }}>
             <div style={{ flex: 1, overflowY: 'auto' }}>
                <SellOrders />
                <div style={{ padding: '8px 12px', borderTop: '1px solid var(--border-color)', borderBottom: '1px solid var(--border-color)', background: 'rgba(255,255,255,0.01)' }}>
                  <span className='green' style={{ fontSize: '1.1rem', fontWeight: 800 }}>68,432.10</span>
                  <span className='gray' style={{ fontSize: '0.75rem', marginLeft: '6px' }}>Index: 68,431.95</span>
                </div>
                <BuyOrders />
             </div>
          </div>

          {/* Middle Column: Chart & History (approx 57%) */}
          <div className='flex-1 flex flex-column' style={{ overflow: 'hidden', background: '#080a0c' }}>
             <div style={{ flex: 1, borderBottom: '1px solid var(--border-color)', position: 'relative' }}>
                <div style={{ position: 'absolute', top: '12px', left: '16px', zIndex: 10, display: 'flex', gap: '16px', fontSize: '0.75rem' }}>
                    <span style={{ color: 'var(--accent-primary)', fontWeight: 700, borderBottom: '2px solid var(--accent-primary)', paddingBottom: '4px', cursor: 'pointer' }}>Time</span>
                    <span className='gray pointer'>15m</span>
                    <span className='gray pointer'>1h</span>
                    <span className='gray pointer'>4h</span>
                    <span className='gray pointer'>1D</span>
                </div>
                <CandleStick />
             </div>
             <div style={{ height: '300px', borderTop: '1px solid var(--border-color)', background: 'var(--bg-secondary)', padding: '12px' }}>
                <TradeHistory />
             </div>
          </div>

          {/* Right Column: Markets & Trade (approx 25%) */}
          <div style={{ width: '320px', borderLeft: '1px solid var(--border-color)', display: 'flex', flexDirection: 'column', overflow: 'hidden', background: 'var(--bg-secondary)' }}>
             <div style={{ flex: 1, borderBottom: '1px solid var(--border-color)', overflowY: 'auto' }}>
                <Market />
             </div>
             <div style={{ padding: '16px', borderTop: '1px solid var(--border-color)' }}>
                <BuySell />
             </div>
          </div>
        </div>
      </div>
    </SiteLayout>
  );
};

export default MarketScreen;
