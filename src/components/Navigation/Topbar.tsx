'use client';
import { Bell, User, Search, Menu } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

export default function Topbar() {
  const pathname = usePathname();
  
  // Format pathname as title
  const title = pathname === '/' ? 'Dashboard' : 
                pathname.substring(1).charAt(0).toUpperCase() + pathname.substring(2).split('/')[0];

  return (
    <header className="h-[60px] bg-background border-b border-border flex items-center justify-between px-6 shrink-0 z-10 w-full">
      <div className="flex items-center gap-4">
        <button className="md:hidden text-textSecondary hover:text-textPrimary transition-colors">
          <Menu className="w-6 h-6" />
        </button>
        <h1 className="text-lg font-semibold tracking-tight hidden sm:block">{title.replace(/-/g, ' ')}</h1>
      </div>

      <div className="flex items-center gap-6">
        <div className="relative hidden md:flex items-center">
          <Search className="w-4 h-4 text-textSecondary absolute left-3" />
          <input 
            type="text" 
            placeholder="Search coin, pair, fiat..."
            className="bg-panel border border-border rounded-md pl-9 pr-4 py-1.5 text-sm outline-none focus:border-accent/50 focus:ring-1 focus:ring-accent/50 transition-all font-mono w-64 placeholder:font-sans"
          />
        </div>

        <div className="flex items-center gap-4">
          <button className="text-textSecondary hover:text-textPrimary relative">
            <Bell className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-2 h-2 bg-sell rounded-full border-2 border-background"></span>
          </button>
          
          <div className="h-6 w-px bg-border"></div>

          <Link href="/wallet/deposit" className="bg-accent/10 text-accent hover:bg-accent/20 px-3 py-1.5 rounded text-sm font-semibold transition-colors">
            Deposit
          </Link>
          
          <Link href="/profile" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-full bg-panel border border-border flex items-center justify-center overflow-hidden">
               <User className="w-4 h-4 text-textSecondary" />
            </div>
          </Link>
        </div>
      </div>
    </header>
  );
}
