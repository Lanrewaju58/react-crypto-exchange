'use client';
import React, { useState } from 'react';
import { Button } from '@/components/UI/Button';
import { Card } from '@/components/UI/Card';
import { Badge } from '@/components/UI/Badge';
import { 
  Store, Plus,
  MessageSquare, UserCheck, BarChart3,
  Calendar, Layers, MoreVertical
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function MerchantPortal() {
  const [activeTab, setActiveTab] = useState<'ads' | 'orders' | 'settings' | 'analytics'>('ads');

  return (
    <div className="p-6 max-w-7xl mx-auto w-full space-y-8">
      {/* Merchant Header Status */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6 bg-panel p-8 rounded-xl border border-accent/20 relative overflow-hidden">
        <div className="absolute top-0 right-0 p-2">
           <Badge variant="accent" className="text-[0.6rem] font-black uppercase tracking-widest px-3 py-1 bg-accent/20">Verified Merchant</Badge>
        </div>
        
        <div className="flex items-center gap-6 relative z-10">
          <div className="w-16 h-16 bg-accent rounded-full flex items-center justify-center text-black font-black text-2xl shadow-lg shadow-accent/20">
            CK
          </div>
          <div>
            <h2 className="text-2xl font-bold tracking-tight">CryptoKing_NG <span className="text-sm font-medium text-textSecondary ml-2 italic">Individual Merchant</span></h2>
            <div className="flex items-center gap-4 mt-1">
               <div className="flex items-center gap-1.5 text-xs text-textSecondary font-bold">
                 <UserCheck className="w-3 h-3 text-buy" />
                 98.5% Completion
               </div>
               <div className="flex items-center gap-1.5 text-xs text-textSecondary font-bold">
                 <Layers className="w-3 h-3 text-accent" />
                 1,420 Total Trades
               </div>
               <div className="flex items-center gap-1.5 text-xs text-textSecondary font-bold">
                 <Calendar className="w-3 h-3 text-textSecondary" />
                 Joined 2024
               </div>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-3 relative z-10">
           <div className="text-right mr-4 border-r border-border pr-6 hidden lg:block">
              <span className="text-xs text-textSecondary font-bold uppercase tracking-widest block mb-1">Ad Limit</span>
              <span className="text-lg font-black font-mono">12 / 20</span>
           </div>
           <Button className="gap-2">
             <Plus className="w-4 h-4" />
             Create New Ad
           </Button>
        </div>
      </div>

      {/* Merchant Tabs Navigation */}
      <div className="flex border-b border-border gap-8">
        {[
          { id: 'ads', label: 'My Advertisements', icon: Store },
          { id: 'orders', label: 'Active Orders', icon: MessageSquare },
          { id: 'analytics', label: 'Analytics', icon: BarChart3 },
          { id: 'settings', label: 'Merchant Settings', icon: UserCheck },
        ].map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id as 'ads' | 'orders' | 'settings' | 'analytics')}
            className={cn(
              "flex items-center gap-2 pb-4 text-sm font-bold transition-all border-b-2",
              activeTab === tab.id ? "text-accent border-accent" : "text-textSecondary border-transparent hover:text-textPrimary"
            )}
          >
            <tab.icon className="w-4 h-4" />
            {tab.label}
          </button>
        ))}
      </div>

      {/* Ads Management Table */}
      <div className="space-y-6">
         <div className="flex items-center justify-between">
            <h3 className="text-xl font-bold tracking-tight">Active Listings</h3>
            <div className="flex items-center gap-3">
               <Badge variant="success" className="text-[0.6rem] font-bold">Online</Badge>
               <span className="text-xs text-textSecondary font-medium">Auto-reply active</span>
            </div>
         </div>

         <div className="grid grid-cols-1 gap-4">
            {[1, 2, 3].map((i) => (
              <Card key={i} noPadding className="hover:border-accent/20 transition-all">
                <div className="flex items-center p-6 justify-between">
                   <div className="flex items-center gap-6">
                      <div className="flex flex-col gap-1 items-center justify-center p-3 bg-background border border-border rounded min-w-[80px]">
                         <span className="text-[0.6rem] font-black text-textSecondary uppercase tracking-widest">Type</span>
                         <span className={cn(
                           "text-xs font-black uppercase",
                           i % 2 === 0 ? "text-buy" : "text-sell"
                         )}>{i % 2 === 0 ? 'Buy' : 'Sell'} BTC</span>
                      </div>
                      
                      <div className="space-y-1">
                         <div className="text-lg font-black font-mono">1,540.20 <span className="text-[0.65rem] text-textSecondary font-sans uppercase tracking-widest">NGN</span></div>
                         <div className="flex items-center gap-2 text-[0.65rem] text-textSecondary font-bold">
                            <span>Balance: 0.1245 BTC</span>
                            <span className="w-1 h-1 bg-border rounded-full" />
                            <span>Limits: 50,000 - 500,000 NGN</span>
                         </div>
                      </div>
                   </div>

                   <div className="flex items-center gap-8">
                      <div className="flex flex-wrap gap-2 max-w-[150px] justify-end">
                         <Badge variant="outline" className="text-[0.6rem] font-bold">Bank Transfer</Badge>
                         <Badge variant="outline" className="text-[0.6rem] font-bold">Kuda</Badge>
                      </div>
                      <div className="flex items-center gap-2">
                        <Button variant="secondary" size="sm">Edit</Button>
                        <Button variant="outline" size="sm" className="p-2 h-auto"><MoreVertical className="w-4 h-4" /></Button>
                      </div>
                   </div>
                </div>
              </Card>
            ))}
         </div>
      </div>
    </div>
  );
}
