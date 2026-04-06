'use client';
import React, { useState } from 'react';
import { Card } from '@/components/UI/Card';
import { Badge } from '@/components/UI/Badge';
import { Button } from '@/components/UI/Button';
import { Bell, ShieldCheck, ArrowRightLeft, CreditCard, Info, Trash2, CheckSquare } from 'lucide-react';
import { cn } from '@/lib/utils';

// Mock Notifications
const mockNotifications = [
  {
    id: '1',
    type: 'security',
    title: 'New Login Detected',
    message: 'A successful login was detected from a new browser in Lagos, Nigeria. If this was not you, please secure your account immediately.',
    time: '2 mins ago',
    isRead: false,
    icon: ShieldCheck,
    color: 'text-accent',
    bgColor: 'bg-accent/10',
  },
  {
    id: '2',
    type: 'p2p',
    title: 'P2P Order Released',
    message: 'Merchant CryptoKing_NG has released 0.045 BTC to your spot wallet for order #PA-94821.',
    time: '45 mins ago',
    isRead: false,
    icon: ArrowRightLeft,
    color: 'text-buy',
    bgColor: 'bg-buy/10',
  },
  {
    id: '3',
    type: 'system',
    title: 'System Maintenance Notice',
    message: 'Scheduled maintenance will occur on April 12th, 02:00 - 04:00 UTC. Trading will be temporarily suspended.',
    time: '3 hours ago',
    isRead: true,
    icon: Info,
    color: 'text-blue-400',
    bgColor: 'bg-blue-400/10',
  },
  {
    id: '4',
    type: 'wallet',
    title: 'Deposit Successful',
    message: 'Your deposit of 500.00 USDT has been credited to your Fiat/Spot wallet.',
    time: '1 day ago',
    isRead: true,
    icon: CreditCard,
    color: 'text-accent',
    bgColor: 'bg-accent/10',
  },
];

export default function NotificationsPage() {
  const [activeTab, setActiveTab] = useState<'all' | 'unread' | 'system' | 'p2p' | 'security'>('all');

  return (
    <div className="p-6 max-w-4xl mx-auto w-full space-y-8">
      <div className="flex items-center justify-between">
         <div className="flex items-center gap-3">
            <Bell className="w-8 h-8 text-accent" />
            <h2 className="text-2xl font-bold tracking-tight">Center of Notifications</h2>
         </div>
         <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" className="gap-2 text-xs font-bold uppercase tracking-widest text-textSecondary hover:text-textPrimary">
               <CheckSquare className="w-4 h-4" />
               Mark all read
            </Button>
            <Button variant="ghost" size="sm" className="gap-2 text-xs font-bold uppercase tracking-widest text-sell">
               <Trash2 className="w-4 h-4" />
               Clear all
            </Button>
         </div>
      </div>

      <div className="flex border-b border-border gap-8">
         {['all', 'unread', 'system', 'p2p', 'security'].map((t) => (
           <button
             key={t}
             onClick={() => setActiveTab(t as 'all' | 'unread' | 'system' | 'p2p' | 'security')}
             className={cn(
               "pb-4 text-xs font-bold uppercase tracking-widest px-1 transition-all border-b-2",
               activeTab === t ? "text-accent border-accent" : "text-textSecondary border-transparent hover:text-textPrimary"
             )}
           >
             {t}
           </button>
         ))}
      </div>

      <div className="space-y-4">
         {mockNotifications.map((notif) => (
           <Card key={notif.id} noPadding className={cn(
             "hover:border-accent/20 transition-all cursor-pointer relative",
             !notif.isRead && "bg-accent/5"
           )}>
             {!notif.isRead && <div className="absolute top-0 left-0 bottom-0 w-1 bg-accent rounded-l-lg" />}
             <div className="flex p-6 gap-6">
                <div className={cn("w-12 h-12 rounded-full flex items-center justify-center shrink-0 border border-border/50 shadow-sm", notif.bgColor)}>
                   <notif.icon className={cn("w-6 h-6", notif.color)} />
                </div>
                <div className="flex-1 space-y-1">
                   <div className="flex items-center justify-between">
                      <h4 className="font-bold tracking-tight">{notif.title}</h4>
                      <span className="text-[0.65rem] font-bold text-textSecondary font-mono uppercase italic tracking-widest">{notif.time}</span>
                   </div>
                   <p className="text-sm text-textSecondary leading-relaxed">{notif.message}</p>
                   <div className="flex items-center gap-4 mt-4 pt-2">
                      <Badge variant="outline" className="text-[0.6rem] font-black uppercase text-textSecondary">{notif.type}</Badge>
                      <button className="text-[0.65rem] font-black text-accent uppercase hover:underline">View Details</button>
                   </div>
                </div>
             </div>
           </Card>
         ))}
      </div>

      <div className="text-center py-12">
         <p className="text-sm text-textSecondary italic font-medium">You have reached the end of your notification history.</p>
         <Button variant="secondary" size="sm" className="mt-4 uppercase tracking-widest font-black text-[0.6rem]">Load Archive</Button>
      </div>
    </div>
  );
}
