import React from 'react';
import { Sparklines, SparklinesLine } from 'react-sparklines';
import { motion } from 'framer-motion';

interface IProps {
  item: {
    id: number;
    name: string;
    icon: string;
    symbol: string;
    amount: number;
    change: number;
    status: number;
    lineChartData: number[];
  };
}

const MarketRow: React.FC<IProps> = ({ item }) => {
  const isPositive = item.change >= 0;

  return (
    <motion.div 
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.01, backgroundColor: 'rgba(255, 255, 255, 0.03)' }}
      className='flex flex-v-center' 
      style={{ 
        padding: '16px', 
        borderRadius: '10px',
        marginBottom: '4px',
        cursor: 'pointer',
        borderBottom: '1px solid var(--border-color)'
      }}
    >
      <div className='flex flex-v-center' style={{ flex: 2, gap: '12px' }}>
        <img src={item.icon} alt={item.name} style={{ width: '32px', height: '32px' }} />
        <div className='flex flex-column'>
          <span style={{ fontWeight: 600, fontSize: '0.95rem' }}>{item.symbol}</span>
          <span className='gray' style={{ fontSize: '0.75rem' }}>{item.name}</span>
        </div>
      </div>
      
      <div style={{ flex: 1, fontWeight: 600, fontSize: '0.95rem' }}>
        ${item.amount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
      </div>
      
      <div className={isPositive ? 'green' : 'red'} style={{ flex: 1, textAlign: 'right', fontWeight: 600, fontSize: '0.9rem' }}>
        {isPositive ? '+' : ''}{item.change.toFixed(2)}%
      </div>
      
      <div style={{ flex: 2, height: '40px', padding: '0 20px' }}>
        <Sparklines data={item.lineChartData} limit={20}>
          <SparklinesLine color={isPositive ? '#0ecb81' : '#f6465d'} style={{ strokeWidth: 2, fill: 'none' }} />
        </Sparklines>
      </div>
    </motion.div>
  );
};

export default MarketRow;
