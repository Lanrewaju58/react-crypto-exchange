'use client';
import React, { useState } from 'react';
import { Button } from '@/components/UI/Button';
import { Input } from '@/components/UI/Input';
import { Badge } from '@/components/UI/Badge';
import { Card } from '@/components/UI/Card';
import { Search, Filter, ChevronDown, CheckCircle2, Zap, Clock } from 'lucide-react';
import { cn } from '@/lib/utils';

// Mock Data for P2P Ads
const mockAds = [
  {
    id: '1',
    merchant: {
      name: 'CryptoKing_NG',
      orders: 1420,
      completionRate: 98.5,
      isVerified: true,
      lastActive: '2 mins ago',
    },
    price: 1540.20,
    fiat: 'NGN',
    available: 0.45,
    asset: 'BTC',
    minLimit: 50000,
    maxLimit: 500000,
    paymentMethods: ['Bank Transfer', 'Kuda Bank'],
    avgReleaseTime: '5.2 min',
  },
  {
    id: '2',
    merchant: {
      name: 'SafeTrade_Global',
      orders: 850,
      completionRate: 99.1,
      isVerified: true,
      lastActive: 'Just now',
    },
    price: 1542.50,
    fiat: 'NGN',
    available: 1.2,
    asset: 'BTC',
    minLimit: 100000,
    maxLimit: 1500000,
    paymentMethods: ['Bank Transfer', 'Opay'],
    avgReleaseTime: '8.4 min',
  },
  {
    id: '3',
    merchant: {
      name: 'Oluwa_Crypto',
      orders: 320,
      completionRate: 95.4,
      isVerified: false,
      lastActive: '15 mins ago',
    },
    price: 1538.00,
    fiat: 'NGN',
    available: 0.15,
    asset: 'BTC',
    minLimit: 10000,
    maxLimit: 200000,
    paymentMethods: ['Bank Transfer'],
    avgReleaseTime: '12.1 min',
  },
];

export default function P2PMarketplace() {
  const [activeTab, setActiveTab] = useState<'buy' | 'sell'>('buy');
  const [activeAsset, setActiveAsset] = useState('USDT');
  const [activeFiat, setActiveFiat] = useState('NGN');

  const assets = ['USDT', 'BTC', 'ETH', 'BNB', 'SOL'];

  return (
    <div className="flex flex-col min-h-full">
      {/* P2P Header Selector */}
      <div className="bg-panel border-b border-border sticky top-0 z-20">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex items-center h-16 gap-8">
            <div className="flex bg-background rounded-md p-1 border border-border">
              <button 
                onClick={() => setActiveTab('buy')}
                className={cn(
                  "px-6 py-1.5 rounded text-sm font-bold transition-all",
                  activeTab === 'buy' ? "bg-buy text-white" : "text-textSecondary hover:text-textPrimary"
                )}
              >
                Buy
              </button>
              <button 
                onClick={() => setActiveTab('sell')}
                className={cn(
                  "px-6 py-1.5 rounded text-sm font-bold transition-all",
                  activeTab === 'sell' ? "bg-sell text-white" : "text-textSecondary hover:text-textPrimary"
                )}
              >
                Sell
              </button>
            </div>

            <div className="flex items-center gap-6 overflow-x-auto no-scrollbar py-2">
              {assets.map((asset) => (
                <button
                  key={asset}
                  onClick={() => setActiveAsset(asset)}
                  className={cn(
                    "text-sm font-bold pb-4 border-b-2 transition-all whitespace-nowrap",
                    activeAsset === asset ? "text-accent border-accent" : "text-textSecondary border-transparent hover:text-textPrimary"
                  )}
                >
                  {asset}
                </button>
              ))}
            </div>

            <div className="ml-auto flex items-center gap-4">
               <div className="flex items-center gap-2 px-3 py-1.5 bg-background border border-border rounded cursor-pointer hover:border-accent/50 transition-colors">
                  <span className="text-sm font-bold">{activeFiat}</span>
                  <ChevronDown className="w-4 h-4 text-textSecondary" />
               </div>
               <Button variant="outline" size="sm" className="hidden lg:flex gap-2">
                 <Filter className="w-4 h-4" />
                 Filters
               </Button>
               <Button size="sm" className="hidden lg:flex">Post Ad</Button>
            </div>
          </div>
        </div>
      </div>

      <div className="p-6 max-w-7xl mx-auto w-full flex-1">
        {/* Quick Filter Bar */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
           <Input 
             placeholder="Amount to spend" 
             leftIcon={<span className="text-xs font-bold text-textSecondary">{activeFiat}</span>}
             isMono
           />
           <div className="relative group">
              <select className="appearance-none w-full h-10 bg-panel border border-border rounded-md px-4 text-sm outline-none focus:border-accent/50 transition-all cursor-pointer">
                <option>All Payments</option>
                <option>Bank Transfer</option>
                <option>Kuda Bank</option>
                <option>Opay</option>
              </select>
              <ChevronDown className="w-4 h-4 absolute right-3 top-1/2 -translate-y-1/2 text-textSecondary pointer-events-none" />
           </div>
           <div className="md:col-span-2 flex items-center gap-4">
              <Button variant="secondary" className="w-full">Search</Button>
              <Button variant="ghost" className="w-full text-xs underline">Reset</Button>
           </div>
        </div>

        {/* Merchant Listings */}
        <div className="space-y-4">
          <div className="hidden lg:grid grid-cols-12 px-6 text-xs font-semibold text-textSecondary uppercase tracking-wider mb-2">
             <div className="col-span-3">Advertiser (Merchant)</div>
             <div className="col-span-2">Price ({activeFiat})</div>
             <div className="col-span-3">Available / Limits</div>
             <div className="col-span-2">Payment Methods</div>
             <div className="col-span-2 text-right">Trade (0 Fee)</div>
          </div>

          {mockAds.map((ad) => (
            <Card key={ad.id} noPadding className="hover:border-accent/30 transition-all group">
              <div className="grid grid-cols-1 lg:grid-cols-12 p-6 gap-6 lg:gap-0 items-center">
                
                {/* Merchant Column */}
                <div className="col-span-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-accent text-lg hover:underline cursor-pointer tracking-tight">{ad.merchant.name}</span>
                    {ad.merchant.isVerified && <CheckCircle2 className="w-4 h-4 text-accent fill-accent/10" />}
                  </div>
                  <div className="flex items-center gap-2 text-xs font-medium text-textSecondary">
                    <span>{ad.merchant.orders} orders</span>
                    <span className="w-1 h-1 bg-border rounded-full" />
                    <span className="text-buy">{ad.merchant.completionRate}% completion</span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[0.65rem] text-textSecondary font-mono italic">
                    <Clock className="w-3 h-3" />
                    <span>Avg release: {ad.avgReleaseTime}</span>
                  </div>
                </div>

                {/* Price Column */}
                <div className="col-span-2">
                   <div className="text-2xl font-bold font-mono tracking-tighter">
                     {ad.price.toLocaleString(undefined, { minimumFractionDigits: 2 })}
                     <span className="text-xs text-textSecondary ml-1 font-sans">{activeFiat}</span>
                   </div>
                   <div className="flex items-center gap-1 mt-1">
                      <Zap className="w-3 h-3 text-buy fill-buy/20" />
                      <span className="text-[0.65rem] font-bold text-buy uppercase">Flash Release</span>
                   </div>
                </div>

                {/* Limits Column */}
                <div className="col-span-3 space-y-2">
                   <div className="flex items-center justify-between text-xs max-w-[200px]">
                      <span className="text-textSecondary">Available</span>
                      <span className="font-mono font-bold text-textPrimary">{ad.available} {ad.asset}</span>
                   </div>
                   <div className="flex items-center justify-between text-xs max-w-[200px]">
                      <span className="text-textSecondary">Limit</span>
                      <span className="font-mono font-bold text-textPrimary">
                        {ad.minLimit.toLocaleString()} - {ad.maxLimit.toLocaleString()} {activeFiat}
                      </span>
                   </div>
                </div>

                {/* Payment Methods Column */}
                <div className="col-span-2 flex flex-wrap gap-2">
                   {ad.paymentMethods.map((m) => (
                     <Badge key={m} variant="outline" className="text-[0.6rem] border-buy/30 text-buy/80 font-bold">
                       {m}
                     </Badge>
                   ))}
                </div>

                {/* Action Column */}
                <div className="col-span-2 text-right">
                   <Button 
                     variant={activeTab === 'buy' ? 'buy' : 'sell'} 
                     className="w-full lg:w-32 group-hover:scale-105 transition-transform"
                   >
                     {activeTab === 'buy' ? 'Buy' : 'Sell'} {ad.asset}
                   </Button>
                </div>

              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
  );
}
