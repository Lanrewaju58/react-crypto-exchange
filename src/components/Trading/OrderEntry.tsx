'use client';
import React, { useState } from 'react';
import { Button } from '@/components/UI/Button';
import { Input } from '@/components/UI/Input';
import { GraduationCap, Wallet2, Info } from 'lucide-react';
import { cn } from '@/lib/utils';

/**
 * Advanced Order Entry for PayNa Spot Trading.
 * Features Price/Amount controls, balance sliders, and fee previews.
 */
export default function OrderEntry() {
  const [activeTab, setActiveTab] = useState<'buy' | 'sell'>('buy');
  const [orderType, setOrderType] = useState<'market' | 'limit'>('limit');
  const [amountPercent, setAmountPercent] = useState(0);

  const percents = [25, 50, 75, 100];

  return (
    <div className="bg-panel border border-border h-full flex flex-col rounded-lg overflow-hidden">
      <div className="h-12 border-b border-border flex items-center px-4 gap-4">
         <button 
           onClick={() => setActiveTab('buy')}
           className={cn(
             "text-xs font-bold uppercase transition-all pb-1 border-b-2",
             activeTab === 'buy' ? "text-buy border-buy" : "text-textSecondary border-transparent hover:text-textPrimary"
           )}
         >
           Buy
         </button>
         <button 
           onClick={() => setActiveTab('sell')}
           className={cn(
             "text-xs font-bold uppercase transition-all pb-1 border-b-2",
             activeTab === 'sell' ? "text-sell border-sell" : "text-textSecondary border-transparent hover:text-textPrimary"
           )}
         >
           Sell
         </button>
      </div>

      <div className="p-4 flex-1 flex flex-col gap-5 overflow-auto no-scrollbar">
         <div className="flex gap-4">
            <button 
              onClick={() => setOrderType('limit')}
              className={cn("text-[0.65rem] font-bold uppercase transition-colors px-2 py-0.5 rounded", 
                orderType === 'limit' ? "bg-accent/10 text-accent" : "text-textSecondary hover:text-textPrimary")}
            >
              Limit
            </button>
            <button 
              onClick={() => setOrderType('market')}
              className={cn("text-[0.65rem] font-bold uppercase transition-colors px-2 py-0.5 rounded", 
                orderType === 'market' ? "bg-accent/10 text-accent" : "text-textSecondary hover:text-textPrimary")}
            >
              Market
            </button>
            <button className="text-[0.65rem] font-bold uppercase text-textSecondary hover:text-textPrimary transition-colors ml-auto flex items-center gap-1">
               Stop Limit <Info className="w-3 h-3" />
            </button>
         </div>

         <div className="space-y-4">
            <div className="flex items-center justify-between text-[0.65rem]">
               <span className="text-textSecondary flex items-center gap-1"><Wallet2 className="w-3 h-3" /> Avbl</span>
               <span className="font-mono text-textPrimary">5,250.00 USDT</span>
            </div>

            <Input 
              label={orderType === 'limit' ? "Price" : ""}
              defaultValue={orderType === 'limit' ? "68430.75" : "Market Price"}
              disabled={orderType === 'market'}
              rightIcon={<span className="text-xs font-bold text-textSecondary pr-2">USDT</span>}
              isMono
            />

            <Input 
              label="Amount"
              placeholder="0.00"
              rightIcon={<span className="text-xs font-bold text-textSecondary pr-2">BTC</span>}
              isMono
            />

            <div className="flex items-center justify-between gap-1">
               {percents.map((p) => (
                 <button 
                   key={p}
                   onClick={() => setAmountPercent(p)}
                   className={cn(
                     "flex-1 py-1 rounded text-[0.6rem] font-black border transition-all",
                     amountPercent === p ? "bg-accent/20 border-accent/50 text-accent" : "bg-background/40 border-border text-textSecondary hover:border-border/80"
                   )}
                 >
                   {p}%
                 </button>
               ))}
            </div>

            <Input 
              label="Total"
              placeholder="0.00"
              rightIcon={<span className="text-xs font-bold text-textSecondary pr-2">USDT</span>}
              isMono
            />
         </div>

         <div className="mt-auto pt-6 space-y-4">
            <div className="flex items-center justify-between text-[0.65rem] font-bold">
               <span className="text-textSecondary">Fee (0.1%)</span>
               <span className="text-textPrimary uppercase">0.00 USDT</span>
            </div>
            <Button 
              variant={activeTab === 'buy' ? 'buy' : 'sell'} 
              className="w-full font-bold py-5 text-sm uppercase tracking-widest shadow-xl shadow-background/20"
            >
              {activeTab === 'buy' ? 'Buy BTC' : 'Sell BTC'}
            </Button>
         </div>
      </div>
    </div>
  );
}
