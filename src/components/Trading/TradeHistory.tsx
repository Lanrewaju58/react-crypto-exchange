'use client';
import React, { useMemo } from 'react';
import { cn } from '@/lib/utils';

/**
 * Real-time Market Trade History for PayNa Spot Trading.
 * Features buy/sell history with precision timestamps.
 */
export default function TradeHistory() {
  const trades = useMemo(() => Array.from({ length: 25 }, (_, i) => ({
    id: i,
    price: 68430.75 + (Math.random() - 0.5) * 10,
    amount: Math.random() * 0.2 + 0.001,
    time: new Date(Date.now() - i * 5000).toLocaleTimeString([], { hour12: false }),
    type: Math.random() > 0.5 ? 'buy' : 'sell',
  })), []);

  return (
    <div className="bg-panel border border-border h-full flex flex-col rounded-lg overflow-hidden">
      <div className="p-4 border-b border-border flex items-center justify-between">
         <h4 className="text-xs font-bold uppercase tracking-widest text-textSecondary">Market Trades</h4>
         <div className="flex bg-background rounded p-0.5 border border-border">
            <button className="px-3 py-1 rounded text-[0.65rem] font-bold bg-panelHover text-accent">Market</button>
            <button className="px-3 py-1 rounded text-[0.65rem] font-bold text-textSecondary hover:text-textPrimary transition-colors">Yours</button>
         </div>
      </div>

      <div className="flex-1 overflow-auto no-scrollbar py-2">
         <table className="w-full text-[0.7rem] font-mono border-separate border-spacing-y-0.5">
            <thead className="sticky top-0 bg-panel z-10">
               <tr className="text-left text-textSecondary uppercase tracking-wider font-bold">
                  <th className="pl-4 pb-2">Price</th>
                  <th className="text-right pb-2">Amount</th>
                  <th className="pr-4 text-right pb-2">Time</th>
               </tr>
            </thead>
            <tbody>
               {trades.map((trade) => (
                 <tr key={trade.id} className="hover:bg-panelHover transition-colors cursor-pointer group">
                   <td className={cn(
                     "pl-4 py-1 font-bold",
                     trade.type === 'buy' ? "text-buy" : "text-sell"
                   )}>
                     {trade.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                   </td>
                   <td className="text-right py-1 text-textPrimary group-hover:text-accent transition-colors font-semibold">
                     {trade.amount.toFixed(4)}
                   </td>
                   <td className="pr-4 text-right py-1 text-textSecondary font-medium">
                     {trade.time}
                   </td>
                 </tr>
               ))}
            </tbody>
         </table>
      </div>
    </div>
  );
}
