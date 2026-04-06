import React, { useState, useEffect } from 'react';

interface IOrder {
  id: number;
  price: number;
  amount: number;
  total: number;
}

const SellOrders: React.FC = () => {
  const [data, setData] = useState<IOrder[]>([]);

  useEffect(() => {
    const basePrice = 68432.10;
    // Generate mock asks
    const asks = Array.from({ length: 15 }, (_, i) => {
      const price = basePrice + (15 - i) * 0.5 + (Math.random() * 0.2);
      const amount = Math.random() * 0.4 + 0.01;
      return { id: i, price, amount, total: price * amount };
    }).reverse();
    
    setData(asks);

    const interval = setInterval(() => {
      setData(prev => prev.map(order => ({
        ...order,
        amount: Math.max(0.01, order.amount + (Math.random() - 0.5) * 0.04)
      })));
    }, 2500);

    return () => clearInterval(interval);
  }, []);

  return (
    <div style={{ padding: '4px 0' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: '0.75rem' }}>
        <tbody style={{ fontWeight: 600 }}>
          {data.map((item) => (
            <tr key={item.id} className='pointer' style={{ position: 'relative' }}>
              <td style={{ padding: '3px 12px', color: 'var(--danger)' }}>
                {item.price.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
              </td>
              <td style={{ padding: '3px 12px', textAlign: 'right' }}>
                {item.amount.toFixed(4)}
              </td>
              <td style={{ padding: '3px 12px', textAlign: 'right', color: 'var(--text-secondary)' }}>
                {item.total.toFixed(2)}
              </td>
              {/* Depth Visualizer */}
              <div style={{ 
                position: 'absolute', 
                top: 0, 
                right: 0, 
                bottom: 0, 
                width: `${Math.min(100, item.amount * 150)}%`, 
                background: 'rgba(246, 70, 93, 0.08)',
                zIndex: -1,
                pointerEvents: 'none'
              }} />
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default SellOrders;
