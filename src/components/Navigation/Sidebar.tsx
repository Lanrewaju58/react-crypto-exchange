'use client';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { LayoutDashboard, ArrowRightLeft, BarChart2, Wallet, Settings } from 'lucide-react';
import { cn } from '@/lib/utils';

const navItems = [
  { name: 'Dashboard', href: '/', icon: LayoutDashboard },
  { name: 'P2P Trading', href: '/p2p', icon: ArrowRightLeft },
  { name: 'Spot Exchange', href: '/spot', icon: BarChart2 },
  { name: 'Wallet', href: '/wallet', icon: Wallet },
];

export default function Sidebar() {
  const pathname = usePathname();

  return (
    <aside className="w-64 bg-panel border-r border-border h-screen flex flex-col hidden md:flex shrink-0">
      <div className="h-[60px] flex items-center px-6 border-b border-border shrink-0">
        <Link href="/" className="flex items-center gap-2">
          <div className="w-8 h-8 bg-accent rounded flex items-center justify-center font-bold text-black text-xl">
            P
          </div>
          <span className="text-xl font-bold tracking-tight">PayNa</span>
        </Link>
      </div>
      
      <nav className="flex-1 py-6 px-4 space-y-1">
        {navItems.map((item) => {
          const isActive = pathname === item.href || (pathname.startsWith(item.href) && item.href !== '/');
          return (
            <Link 
              key={item.href} 
              href={item.href}
              className={cn(
                "flex items-center gap-3 px-4 py-3 rounded-md transition-colors text-[0.95rem] font-medium",
                isActive ? "bg-accent/10 text-accent" : "text-textSecondary hover:bg-panelHover hover:text-textPrimary"
              )}
            >
              <item.icon className="w-5 h-5" />
              <span>{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="p-4 border-t border-border">
        <Link href="/settings" className={cn(
          "flex items-center gap-3 px-4 py-3 rounded-md transition-colors text-[0.95rem] font-medium",
          pathname.startsWith('/settings') ? "bg-accent/10 text-accent" : "text-textSecondary hover:bg-panelHover hover:text-textPrimary"
        )}>
          <Settings className="w-5 h-5" />
          <span>Settings</span>
        </Link>
      </div>
    </aside>
  );
}
