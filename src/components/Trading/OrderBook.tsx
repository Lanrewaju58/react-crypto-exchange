'use client';
import React, { useMemo } from 'react';
import { cn } from '@/lib/utils';

/**
 * High-precision Order Book for PayNa Spot Trading.
 * Features stacked Bids/Asks with depth bars.
 */
export default function OrderBook() {
  const bids = useMemo(() => Array.from({ length: 15 }, (_, i) => ({
    price: 68430.50 - i * 0.5,
    amount: Math.random() * 0.5 + 0.1,
    total: 0,
    depth: Math.random() * 100,
  })).map((b, i, arr) => {
    b.total = arr.slice(0, i + 1).reduce((sum, item) => sum + item.amount, 0);
    return b;
  }), []);

  const asks = useMemo(() => Array.from({ length: 15 }, (_, i) => ({
    price: 68431.00 + i * 0.5,
    amount: Math.random() * 0.5 + 0.1,
    total: 0,
    depth: Math.random() * 100,
  })).map((a, i, arr) => {
    a.total = arr.slice(0, i + 1).reduce((sum, item) => sum + item.amount, 0);
    return a;
  }), []);

  return (
    <div className="bg-panel border border-border h-full flex flex-col rounded-lg overflow-hidden">
      <div className="p-4 border-b border-border flex items-center justify-between">
         <h4 className="text-xs font-bold uppercase tracking-widest text-textSecondary">Order Book</h4>
         <div className="flex gap-2">
            <div className="w-4 h-4 bg-buy/20 rounded-sm border border-buy/40" />
            <div className="w-4 h-4 bg-sell/20 rounded-sm border border-sell/40" />
         </div>
      </div>

      <div className="flex-1 overflow-hidden flex flex-col font-mono text-[0.7rem]">
         {/* Asks (Sells) */}
         <div className="flex-1 flex flex-col-reverse overflow-hidden py-1">
            {asks.map((ask) => (
              <div key={ask.price} className="relative h-[20px] group hover:bg-panelHover flex items-center px-4 cursor-pointer">
                <div className="absolute right-0 top-0 bottom-0 bg-sell/10" style={{ width: `${ask.depth}%` }} />
                <div className="relative flex-1 text-sell font-bold truncate">{ask.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
                <div className="relative w-20 text-right text-textSecondary">{ask.amount.toFixed(4)}</div>
                <div className="relative w-24 text-right text-textSecondary group-hover:text-textPrimary">{ask.total.toFixed(4)}</div>
              </div>
            ))}
         </div>

         {/* Latest Price Spread */}
         <div className="h-10 bg-background/50 border-y border-border flex items-center justify-between px-4">
            <div className="flex items-center gap-2">
               <span className="text-lg font-black text-buy">68,430.75</span>
               <span className="text-[0.6rem] text-textSecondary font-bold">≈ $68,430.75</span>
            </div>
            <span className="text-[0.65rem] font-bold text-textSecondary">Spread: 0.50 (0.00%)</span>
         </div>

         {/* Bids (Buys) */}
         <div className="flex-1 flex flex-col overflow-hidden py-1">
            {bids.map((bid) => (
              <div key={bid.price} className="relative h-[20px] group hover:bg-panelHover flex items-center px-4 cursor-pointer">
                <div className="absolute right-0 top-0 bottom-0 bg-buy/10" style={{ width: `${bid.depth}%` }} />
                <div className="relative flex-1 text-buy font-bold truncate">{bid.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}</div>
                <div className="relative w-20 text-right text-textSecondary">{bid.amount.toFixed(4)}</div>
                <div className="relative w-24 text-right text-textSecondary group-hover:text-textPrimary">{bid.total.toFixed(4)}</div>
              </div>
            ))}
         </div>
      </div>
    </div>
  );
}
