'use client';
import React from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/UI/Card';
import { Badge } from '@/components/UI/Badge';
import { Button } from '@/components/UI/Button';
import { 
  BarChart3, Users, Store, ShieldAlert, 
  ArrowUpRight, ArrowDownRight, Activity, 
  Globe, AlertCircle, Clock, Zap, MessageSquare
} from 'lucide-react';
import { cn } from '@/lib/utils';

export default function AdminDashboard() {
  return (
    <div className="space-y-8 relative z-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
        <div className="space-y-1">
          <h2 className="text-3xl font-black tracking-tighter uppercase italic">Platform Overview</h2>
          <p className="text-sm text-slate-500 font-bold uppercase tracking-widest leading-none">System Analytics & Real-time Monitoring</p>
        </div>
        <div className="flex items-center gap-4">
           <div className="flex items-center gap-2 px-3 py-1.5 bg-slate-900 border border-slate-800 rounded text-[0.65rem] font-bold text-slate-400">
             <Clock className="w-3.5 h-3.5" />
             Last Update: Just Now
           </div>
           <Button variant="secondary" size="sm" className="font-bold uppercase tracking-widest text-[0.6rem] border-slate-800 hover:bg-slate-800">Export Report</Button>
        </div>
      </div>

      {/* Analytics Tickers */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
         {[
           { label: 'Total Volume (24h)', value: '$12,450,821', change: '+12.4%', icon: BarChart3, color: 'text-buy' },
           { label: 'New Registrations', value: '1,420', change: '+5.2%', icon: Users, color: 'text-buy' },
           { label: 'Active P2P Orders', value: '450', change: '-2.1%', icon: Store, color: 'text-sell' },
           { label: 'System Requests/sec', value: '1,850', change: '+0.8%', icon: Activity, color: 'text-blue-400' },
         ].map((stat) => (
           <Card key={stat.label} noPadding className="bg-[#121216] border-slate-800 transition-all hover:border-accent/40 group overflow-hidden">
             <div className="p-6 relative">
                <stat.icon className="w-12 h-12 absolute -right-2 -bottom-2 opacity-5 scale-125 group-hover:opacity-10 transition-all" />
                <span className="text-[0.65rem] font-bold text-slate-500 uppercase tracking-[0.2em]">{stat.label}</span>
                <div className="text-2xl font-black font-mono tracking-tighter mt-1">{stat.value}</div>
                <div className={cn("text-[0.6rem] font-black italic mt-2 flex items-center gap-1", stat.color)}>
                   {stat.change.startsWith('+') ? <ArrowUpRight className="w-3 h-3" /> : <ArrowDownRight className="w-3 h-3" />}
                   {stat.change} vs Yesterday
                </div>
             </div>
           </Card>
         ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
         {/* System Health */}
         <div className="lg:col-span-2 space-y-6">
            <h3 className="text-xl font-bold tracking-tight uppercase italic text-slate-300">Operational Log</h3>
            <Card noPadding className="bg-[#121216] border-slate-800">
               <div className="overflow-x-auto">
                 <table className="w-full text-left border-collapse text-[0.7rem] font-mono">
                    <thead className="bg-slate-900/50 border-b border-slate-800">
                       <tr className="text-slate-500 uppercase font-black tracking-widest">
                         <th className="px-6 py-4">Event Code</th>
                         <th className="px-6 py-4">Action Summary</th>
                         <th className="px-6 py-4">Operator</th>
                         <th className="px-6 py-4 text-right">Timestamp</th>
                         <th className="px-6 py-4 text-right">Status</th>
                       </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/50">
                       {[
                         { id: '#EV-942', action: 'Merchant Verification Approved', operator: 'admin_root', time: '14:20:05', status: 'SUCCESS' },
                         { id: '#EV-941', action: 'System Cache Flushed', operator: 'sys_auto', time: '14:15:12', status: 'SUCCESS' },
                         { id: '#EV-940', action: 'Dispute Resolved (#OK-482)', operator: 'mediation_02', time: '13:58:21', status: 'MANUAL' },
                         { id: '#EV-939', action: 'Price Oracle Re-synced', operator: 'sys_auto', time: '13:45:00', status: 'SUCCESS' },
                         { id: '#EV-938', action: 'Auth Token Revoked (UID-92)', operator: 'admin_sec', time: '13:12:45', status: 'CRITICAL' },
                       ].map((item) => (
                         <tr key={item.id} className="hover:bg-slate-800/30 transition-all font-medium">
                           <td className="px-6 py-4 text-accent font-bold tracking-widest">{item.id}</td>
                           <td className="px-6 py-4 text-slate-300 italic">{item.action}</td>
                           <td className="px-6 py-4 text-slate-400">@{item.operator}</td>
                           <td className="px-6 py-4 text-right text-slate-500">{item.time}</td>
                           <td className="px-6 py-4 text-right">
                              <Badge variant={item.status === 'CRITICAL' ? 'error' : item.status === 'SUCCESS' ? 'success' : 'info'} className="text-[0.6rem] font-black px-3">
                                {item.status}
                              </Badge>
                           </td>
                         </tr>
                       ))}
                    </tbody>
                 </table>
               </div>
            </Card>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <Card className="bg-[#121216] border-slate-800 p-6 flex flex-col justify-center items-center text-center gap-4 group cursor-pointer hover:border-accent/40 transition-all">
                   <AlertCircle className="w-10 h-10 text-accent/20 group-hover:scale-110 transition-transform" />
                   <div>
                      <h4 className="text-xs font-black uppercase tracking-widest text-slate-300 mb-1">Queue Management</h4>
                      <p className="text-[0.65rem] text-slate-500 font-bold leading-tight">12 Pending Merchant Requests Waiting for KYC validation.</p>
                   </div>
                   <Button variant="ghost" size="sm" className="w-full border border-slate-800 font-black uppercase tracking-widest text-[0.6rem] hover:bg-accent hover:text-black transition-colors">Start Review</Button>
                </Card>

                <Card className="bg-[#121216] border-slate-800 p-6 flex flex-col justify-center items-center text-center gap-4 group cursor-pointer hover:border-accent/40 transition-all">
                   <Zap className="w-10 h-10 text-blue-400/20 group-hover:scale-110 transition-transform" />
                   <div>
                      <h4 className="text-xs font-black uppercase tracking-widest text-slate-300 mb-1">Node Status</h4>
                      <p className="text-[0.65rem] text-slate-500 font-bold leading-tight">Oracle Latency: 42ms. All Price endpoints operational.</p>
                   </div>
                   <Button variant="ghost" size="sm" className="w-full border border-slate-800 font-black uppercase tracking-widest text-[0.6rem] hover:bg-blue-400 hover:text-black transition-colors">Network Map</Button>
                </Card>
            </div>
         </div>

         {/* Admin Side Overview */}
         <div className="space-y-6">
            <Card className="bg-slate-900 border-slate-800 p-8 shadow-2xl relative overflow-hidden group">
               <Globe className="w-24 h-24 absolute -right-6 -bottom-6 opacity-5 group-hover:rotate-12 transition-transform" />
               <h3 className="text-lg font-black uppercase italic tracking-tighter mb-4 text-white">Security Integrity</h3>
               <div className="space-y-4 relative z-10">
                  <div className="flex items-center justify-between text-xs font-black uppercase">
                     <span className="text-slate-500">MFA Adoption</span>
                     <span className="text-buy">85.4%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                     <div className="bg-buy h-full w-[85.4%]" />
                  </div>
                  <div className="flex items-center justify-between text-xs font-black uppercase pt-2">
                     <span className="text-slate-500">KYC Compliance</span>
                     <span className="text-accent">72.1%</span>
                  </div>
                  <div className="w-full bg-slate-800 h-2 rounded-full overflow-hidden">
                     <div className="bg-accent h-full w-[72.1%]" />
                  </div>
                  <p className="text-[0.65rem] text-slate-500 font-bold leading-relaxed italic mt-4 uppercase">Institutional grade security metrics monitor user safety across decentralized trading environments.</p>
               </div>
            </Card>

            <Card className="bg-[#121216] border-slate-800 p-6 space-y-6">
               <h3 className="text-lg font-black uppercase italic tracking-tighter text-white">Live Mediation</h3>
               <div className="space-y-4">
                  <div className="p-4 bg-slate-900/50 rounded border border-slate-800 flex items-start gap-4 hover:border-accent/40 transition-all cursor-pointer group">
                     <div className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center text-slate-400 shrink-0">
                        <MessageSquare className="w-5 h-5" />
                     </div>
                     <div className="space-y-1">
                        <div className="flex items-center justify-between">
                           <span className="text-[0.65rem] font-black text-accent uppercase tracking-widest">Dispute #PA-421</span>
                           <span className="text-[0.6rem] font-bold text-slate-600 italic">8m ago</span>
                        </div>
                        <p className="text-[0.7rem] text-slate-400 font-medium leading-tight">Buyer claims payment sent. Merchant claims no receipt. Evidence required.</p>
                     </div>
                  </div>

                  <div className="p-4 bg-slate-900/50 rounded border border-slate-800 flex items-start gap-4 hover:border-accent/40 transition-all cursor-pointer group">
                     <div className="w-10 h-10 bg-slate-800 rounded flex items-center justify-center text-slate-400 shrink-0">
                        <ShieldAlert className="w-5 h-5" />
                     </div>
                     <div className="space-y-1">
                        <div className="flex items-center justify-between">
                           <span className="text-[0.65rem] font-black text-sell uppercase tracking-widest font-mono">Fraud Alert #FL-92</span>
                           <span className="text-[0.6rem] font-bold text-slate-600 italic">45m ago</span>
                        </div>
                        <p className="text-[0.7rem] text-slate-400 font-medium leading-tight">Multiple failed MFA attempts from unauthorized IP location detected.</p>
                     </div>
                  </div>
                  
                  <Button variant="ghost" className="w-full border border-slate-800 text-[0.65rem] font-black uppercase tracking-widest text-slate-500 hover:text-white transition-colors py-4">Enter Operations Center</Button>
               </div>
            </Card>
         </div>
      </div>
    </div>
  );
}
