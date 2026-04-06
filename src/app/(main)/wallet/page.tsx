'use client';
import React, { useState } from 'react';
import { Button } from '@/components/UI/Button';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/UI/Card';
import { Badge } from '@/components/UI/Badge';
import { Input } from '@/components/UI/Input';
import { Wallet, ArrowDownToLine, ArrowUpFromLine, History, Search, Eye, EyeOff, ShieldCheck, PieChart } from 'lucide-react';
import { cn } from '@/lib/utils';

// Mock Data for Assets
const mockAssets = [
  { symbol: 'BTC', name: 'Bitcoin', icon: '₿', available: 0.4502, frozen: 0.005, valueUSD: 30810.15, change24h: 2.12 },
  { symbol: 'ETH', name: 'Ethereum', icon: 'Ξ', available: 4.8510, frozen: 0.000, valueUSD: 17185.20, change24h: -1.05 },
  { symbol: 'USDT', name: 'Tether', icon: '₮', available: 12500.50, frozen: 200.00, valueUSD: 12700.50, change24h: 0.01 },
  { symbol: 'SOL', name: 'Solana', icon: 'S', available: 142.25, frozen: 10.50, valueUSD: 20285.50, change24h: 8.45 },
  { symbol: 'BNB', name: 'Binance Coin', icon: 'B', available: 12.45, frozen: 0.00, valueUSD: 7280.12, change24h: 0.45 },
];

export default function WalletPage() {
  const [showBalance, setShowBalance] = useState(true);

  return (
    <div className="p-6 max-w-7xl mx-auto w-full space-y-8">
      {/* Wallet Overview Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2 text-textSecondary font-semibold uppercase tracking-widest text-xs">
            <Wallet className="w-4 h-4" />
            <span>Total Estimated Balance</span>
            <button onClick={() => setShowBalance(!showBalance)} className="hover:text-accent transition-colors">
              {showBalance ? <Eye className="w-4 h-4" /> : <EyeOff className="w-4 h-4" />}
            </button>
          </div>
          <div className="flex items-baseline gap-3">
             <h2 className={cn(
               "text-4xl font-black font-mono tracking-tighter",
               !showBalance && "blur-md select-none"
             )}>
               0.98504210 <span className="text-xl text-textSecondary font-sans tracking-normal">BTC</span>
             </h2>
          </div>
          <p className={cn(
            "text-lg font-bold text-textSecondary font-mono",
            !showBalance && "blur-sm select-none"
          )}>
            ≈ $67,421.50
          </p>
        </div>

        <div className="flex items-center gap-3">
           <Button className="gap-2 px-6">
             <ArrowDownToLine className="w-4 h-4" />
             Deposit
           </Button>
           <Button variant="secondary" className="gap-2 px-6">
             <ArrowUpFromLine className="w-4 h-4" />
             Withdraw
           </Button>
           <Button variant="outline" className="gap-2 px-6">
             <ArrowDownToLine className="w-4 h-4 rotate-180" />
             Transfer
           </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* Portfolio Chart / Stats */}
         <div className="lg:col-span-2 space-y-6">
            <Card className="h-80 flex flex-col items-center justify-center relative overflow-hidden group">
               <div className="absolute inset-0 bg-accent/5 opacity-0 group-hover:opacity-100 transition-opacity" />
               <PieChart className="w-16 h-16 text-accent/20 mb-4" />
               <h3 className="text-lg font-bold mb-2 tracking-tight">Portfolio Allocation</h3>
               <p className="text-sm text-textSecondary px-12 text-center leading-relaxed">The distribution of assets within your PayNa terminal vault across centralized spot and P2P decentralized liquidity. Connect deeper analytics to view realized PnL performance metrics over time across different chains.</p>
               
               <div className="flex gap-4 mt-8">
                  {['BTC 45%', 'ETH 25%', 'USDT 20%', 'Other 10%'].map(item => (
                    <Badge key={item} variant="outline" className="text-[0.65rem] border-accent/20 text-textSecondary font-black tracking-widest">{item}</Badge>
                  ))}
               </div>
            </Card>

            <div className="flex items-center justify-between">
               <h3 className="text-xl font-bold tracking-tight">Assets</h3>
               <div className="flex items-center gap-4">
                  <div className="flex items-center gap-2 text-xs text-textSecondary">
                    <input type="checkbox" id="hide-zero" className="rounded border-border bg-panel text-accent focus:ring-accent" />
                    <label htmlFor="hide-zero" className="cursor-pointer font-medium italic">Hide small balances</label>
                  </div>
                  <Input 
                    placeholder="Search asset..." 
                    className="w-48 h-8 rounded-full"
                    leftIcon={<Search className="w-3 h-3" />}
                  />
               </div>
            </div>

            <Card noPadding className="overflow-visible">
               <div className="overflow-x-auto">
                 <table className="w-full text-sm text-left border-collapse">
                    <thead className="bg-background/40">
                       <tr className="text-textSecondary uppercase text-[0.65rem] font-bold tracking-widest">
                         <th className="px-6 py-4">Asset</th>
                         <th className="px-6 py-4">Total Balance</th>
                         <th className="px-6 py-4">Available</th>
                         <th className="px-6 py-4 text-right">Value (USD)</th>
                         <th className="px-6 py-4 text-right">Action</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-border/50">
                       {mockAssets.map((asset) => (
                         <tr key={asset.symbol} className="hover:bg-panelHover transition-all group">
                           <td className="px-6 py-5">
                             <div className="flex items-center gap-3">
                               <div className="w-8 h-8 rounded-full bg-accent/10 border border-accent/20 flex items-center justify-center font-bold text-accent text-sm">
                                 {asset.icon}
                               </div>
                               <div>
                                 <div className="font-bold tracking-tight">{asset.symbol}</div>
                                 <div className="text-xs text-textSecondary uppercase font-medium">{asset.name}</div>
                               </div>
                             </div>
                           </td>
                           <td className="px-6 py-5 font-mono font-bold text-textPrimary">
                              {asset.available + asset.frozen}
                           </td>
                           <td className="px-6 py-5 font-mono text-textSecondary">
                              {asset.available}
                           </td>
                           <td className="px-6 py-5 text-right font-mono">
                              <div className="font-bold tracking-tighter">${asset.valueUSD.toLocaleString()}</div>
                              <div className={cn(
                                "text-[0.65rem] font-black italic",
                                asset.change24h >= 0 ? "text-buy" : "text-sell"
                              )}>
                                {asset.change24h >= 0 ? '+' : ''}{asset.change24h}%
                              </div>
                           </td>
                           <td className="px-6 py-5 text-right">
                              <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                 <button className="text-xs font-bold text-accent hover:underline">Trade</button>
                                 <button className="text-xs font-bold text-textSecondary hover:text-textPrimary transition-colors">History</button>
                              </div>
                           </td>
                         </tr>
                       ))}
                    </tbody>
                 </table>
               </div>
            </Card>
         </div>

         {/* Sidebar Stats / Security */}
         <div className="space-y-6">
            <Card className="bg-accent/5 border-accent/20 relative overflow-hidden group">
               <ShieldCheck className="w-12 h-12 text-accent/20 absolute -right-2 -top-2 rotate-12 group-hover:scale-110 transition-transform" />
               <h3 className="text-lg font-bold mb-3 tracking-tight">Security Status</h3>
               <div className="space-y-3">
                  <div className="flex items-center justify-between text-xs font-medium">
                     <span className="text-textSecondary">2FA Verification</span>
                     <Badge variant="success" className="text-[0.6rem] font-black uppercase">Active</Badge>
                  </div>
                  <div className="flex items-center justify-between text-xs font-medium">
                     <span className="text-textSecondary">KYC Status</span>
                     <Badge variant="accent" className="text-[0.6rem] font-black uppercase">Level 1</Badge>
                  </div>
                  <div className="w-full bg-border/40 h-1.5 rounded-full mt-4 overflow-hidden">
                     <div className="bg-accent h-full w-2/3" />
                  </div>
                  <p className="text-[0.65rem] text-textSecondary italic text-center mt-2">Improve security to increase withdrawal limits.</p>
               </div>
            </Card>

            <Card border-border p-6>
               <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-bold tracking-tight">Recent Activity</h3>
                  <History className="w-4 h-4 text-textSecondary" />
               </div>
               <div className="space-y-4">
                  <div className="flex items-center justify-between group cursor-pointer">
                     <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-buy" />
                        <div>
                           <div className="text-xs font-bold text-textPrimary tracking-tight">Internal Transfer</div>
                           <div className="text-[0.6rem] text-textSecondary uppercase font-medium">Fiat → Spot</div>
                        </div>
                     </div>
                     <div className="text-right">
                        <div className="text-xs font-mono font-bold text-textPrimary">+500.00 USDT</div>
                        <div className="text-[0.6rem] text-textSecondary font-medium">2026.04.05 14:20</div>
                     </div>
                  </div>

                  <div className="flex items-center justify-between group cursor-pointer">
                     <div className="flex items-center gap-3">
                        <div className="w-2 h-2 rounded-full bg-sell" />
                        <div>
                           <div className="text-xs font-bold text-textPrimary tracking-tight">Withdrawal</div>
                           <div className="text-[0.6rem] text-textSecondary uppercase font-medium">External Wallet</div>
                        </div>
                     </div>
                     <div className="text-right">
                        <div className="text-xs font-mono font-bold text-textPrimary">0.0240 BTC</div>
                        <div className="text-[0.6rem] text-textSecondary font-medium">2026.04.03 09:12</div>
                     </div>
                  </div>
                  
                  <Button variant="ghost" size="sm" className="w-full mt-4 text-xs font-bold uppercase tracking-widest border border-dashed border-border hover:bg-panelHover">Full History</Button>
               </div>
            </Card>
         </div>
      </div>
    </div>
  );
}
