'use client';
import React from 'react';
import TradingChart from '@/components/Trading/TradingChart';
import OrderBook from '@/components/Trading/OrderBook';
import TradeHistory from '@/components/Trading/TradeHistory';
import OrderEntry from '@/components/Trading/OrderEntry';
import { ChevronDown, ArrowUpRight, ArrowDownRight, Activity } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function SpotTradingPage() {
  return (
    <div className="flex flex-col h-full bg-background overflow-hidden">
      {/* Ticker Bar */}
      <div className="h-14 border-b border-border bg-panel flex items-center px-4 gap-8 shrink-0">
         <div className="flex items-center gap-3 cursor-pointer group">
            <div className="flex items-center gap-2">
               <h2 className="text-lg font-bold tracking-tight">BTC/USDT</h2>
               <ChevronDown className="w-4 h-4 text-textSecondary group-hover:text-accent transition-colors" />
            </div>
            <span className="text-xs font-bold text-accent bg-accent/10 px-1.5 py-0.5 rounded uppercase tracking-widest">Bitcoin</span>
         </div>

         <div className="h-8 w-px bg-border"></div>

         <div className="flex items-center gap-8 py-1 overflow-x-auto no-scrollbar">
            <div className="flex flex-col gap-0.5">
               <span className="text-[0.65rem] font-bold text-textSecondary uppercase tracking-wider">Last Price</span>
               <div className="flex items-center gap-2">
                  <span className="text-sm font-black text-buy font-mono leading-none">68,432.10</span>
                  <span className="text-[0.6rem] text-textSecondary font-bold">≈ $68,432.10</span>
               </div>
            </div>

            <div className="flex flex-col gap-0.5">
               <span className="text-[0.65rem] font-bold text-textSecondary uppercase tracking-wider">24h Change</span>
               <div className="flex items-center gap-1">
                  <span className="text-sm font-black text-buy font-mono leading-none">+1,420.50</span>
                  <span className="text-[0.6rem] text-buy font-bold italic">+2.12%</span>
               </div>
            </div>

            <div className="flex flex-col gap-0.5 items-center">
               <span className="text-[0.65rem] font-bold text-textSecondary uppercase tracking-wider">24h High</span>
               <span className="text-sm font-black text-textPrimary font-mono leading-none">69,200.00</span>
            </div>

            <div className="flex flex-col gap-0.5 items-center">
               <span className="text-[0.65rem] font-bold text-textSecondary uppercase tracking-wider">24h Low</span>
               <span className="text-sm font-black text-textPrimary font-mono leading-none">66,850.40</span>
            </div>

            <div className="flex flex-col gap-0.5 items-center">
               <span className="text-[0.65rem] font-bold text-textSecondary uppercase tracking-wider">24h Volume (BTC)</span>
               <span className="text-sm font-black text-textPrimary font-mono leading-none">42,850.12</span>
            </div>
         </div>
      </div>

      {/* Main Terminal Grid */}
      <div className="flex-1 flex overflow-hidden p-2 gap-2">
         
         {/* Left Column: Order Book (20%) */}
         <div className="w-[300px] flex flex-col shrink-0">
            <OrderBook />
         </div>

         {/* Middle Column: Chart & Recent Trades (55%) */}
         <div className="flex-1 flex flex-col gap-2 min-w-0">
            <div className="flex-1 min-h-0 bg-panel border border-border rounded-lg overflow-hidden">
               <TradingChart />
            </div>
            <div className="h-[280px] flex gap-2">
               <div className="flex-1 min-w-0">
                  <TradeHistory />
               </div>
               <div className="w-[280px] bg-panel border border-border rounded-lg p-4 flex flex-col items-center justify-center text-center gap-4">
                  <Activity className="w-10 h-10 text-accent/20" />
                  <div>
                    <h4 className="text-xs font-bold text-textPrimary uppercase transition-all mb-1 tracking-widest">Market Depth</h4>
                    <p className="text-[0.65rem] text-textSecondary px-4 leading-relaxed font-medium capitalize">Visualizing order book intensity to identify liquidity clusters across the BTC/USDT spot market.</p>
                  </div>
                  <div className="w-full bg-background/50 border border-border h-24 rounded flex items-end justify-between p-2 gap-1 overflow-hidden">
                     {Array.from({ length: 40 }).map((_, i) => (
                       <div key={i} className="flex-1 bg-accent/20 rounded-t-sm" style={{ height: `${Math.random() * 80 + 20}%` }} />
                     ))}
                  </div>
               </div>
            </div>
         </div>

         {/* Right Column: Order Entry (25%) */}
         <div className="w-[340px] flex flex-col shrink-0">
            <OrderEntry />
         </div>

      </div>
    </div>
  );
}
