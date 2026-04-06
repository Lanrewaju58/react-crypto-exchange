'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { 
  BarChart3, Users, Store, ShieldAlert, 
  Settings, LogOut, Search, Bell, Menu, LayoutDashboard,
  CheckCircle2, CreditCard, MessageSquare
} from 'lucide-react';
import { cn } from '@/lib/utils';

const adminNav = [
  { name: 'Analytics', href: '/admin', icon: BarChart3 },
  { name: 'User Management', href: '/admin/users', icon: Users },
  { name: 'Merchant Requests', href: '/admin/merchants', icon: Store },
  { name: 'Order Disputes', href: '/admin/disputes', icon: ShieldAlert },
  { name: 'Platform Settings', href: '/admin/settings', icon: Settings },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const pathname = usePathname();

  return (
    <div className="flex h-screen overflow-hidden bg-[#0a0a0c] text-slate-200">
      {/* Admin Sidebar */}
      <aside className="w-64 bg-[#121216] border-r border-slate-800 h-screen flex flex-col hidden lg:flex shrink-0">
        <div className="h-[60px] flex items-center px-6 border-b border-slate-800 shrink-0">
           <Link href="/admin" className="flex items-center gap-2">
             <div className="w-8 h-8 bg-accent rounded flex items-center justify-center font-bold text-black text-xl shadow-xl shadow-accent/10">
               P
             </div>
             <span className="text-xl font-bold tracking-tight text-white uppercase italic">BackOffice</span>
           </Link>
        </div>
        
        <nav className="flex-1 py-6 px-4 space-y-1">
          {adminNav.map((item) => {
            const isActive = pathname === item.href;
            return (
              <Link 
                key={item.href} 
                href={item.href}
                className={cn(
                  "flex items-center gap-3 px-4 py-3 rounded-md transition-all text-xs font-bold uppercase tracking-widest",
                  isActive ? "bg-accent text-black shadow-lg shadow-accent/20" : "text-slate-400 hover:bg-slate-800/50 hover:text-white"
                )}
              >
                <item.icon className="w-4 h-4" />
                <span>{item.name}</span>
              </Link>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-800">
           <Link href="/" className="flex items-center gap-3 px-4 py-3 text-xs font-bold uppercase tracking-widest text-slate-400 hover:text-white transition-colors">
             <LogOut className="w-4 h-4" />
             Exit To Exchange
           </Link>
        </div>
      </aside>

      {/* Main Admin Content */}
      <div className="flex-1 flex flex-col min-w-0">
         <header className="h-[60px] bg-[#0a0a0c] border-b border-slate-800 flex items-center justify-between px-6 shrink-0 z-10 w-full relative">
            <div className="flex items-center gap-4">
               <button className="lg:hidden text-slate-400 hover:text-white">
                  <Menu className="w-6 h-6" />
               </button>
               <div className="hidden sm:flex items-center gap-2 text-xs font-bold uppercase tracking-[0.2em] text-slate-500">
                  <LayoutDashboard className="w-3 h-3" />
                  Terminal Admin / Dashboard
               </div>
            </div>

            <div className="flex items-center gap-6">
               <div className="relative hidden md:flex items-center">
                 <Search className="w-4 h-4 text-slate-500 absolute left-3" />
                 <input 
                   type="text" 
                   placeholder="Search transaction ID, user UID..."
                   className="bg-[#121216] border border-slate-800 rounded-md pl-9 pr-4 py-1.5 text-xs outline-none focus:border-accent/40 focus:ring-1 focus:ring-accent/40 transition-all font-mono w-64 placeholder:font-sans placeholder:italic"
                 />
               </div>
               <button className="text-slate-400 hover:text-white relative">
                  <Bell className="w-5 h-5" />
                  <span className="absolute top-0 right-0 w-2 h-2 bg-accent rounded-full border-2 border-[#0a0a0c]"></span>
               </button>
               <div className="h-6 w-px bg-slate-800"></div>
               <div className="flex items-center gap-3">
                  <div className="text-right hidden sm:block">
                     <div className="text-[0.6rem] font-bold text-white uppercase tracking-widest">Admin Control</div>
                     <div className="text-[0.6rem] font-medium text-slate-500 italic">sys_root_access</div>
                  </div>
                  <div className="w-8 h-8 rounded bg-slate-800 flex items-center justify-center font-bold text-slate-400 text-xs shadow-inner">
                     A
                  </div>
               </div>
            </div>
         </header>

         <main className="flex-1 overflow-auto p-8 relative">
            {/* Background Grain Accent */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')]" />
            {children}
         </main>
      </div>
    </div>
  );
}
