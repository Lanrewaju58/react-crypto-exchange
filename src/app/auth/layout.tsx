'use client';
import Link from 'next/link';

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center p-6 relative overflow-hidden">
      {/* Background Decorative Accents */}
      <div className="absolute top-0 left-0 w-full h-full pointer-events-none overflow-hidden">
         <div className="absolute -top-1/4 -left-1/4 w-1/2 h-1/2 bg-accent/5 rounded-full blur-[120px]" />
         <div className="absolute -bottom-1/4 -right-1/4 w-1/2 h-1/2 bg-accent/5 rounded-full blur-[120px]" />
      </div>

      <div className="max-w-md w-full relative z-10 space-y-8">
        <div className="text-center">
          <Link href="/" className="inline-flex items-center gap-2 mb-6">
            <div className="w-10 h-10 bg-accent rounded flex items-center justify-center font-bold text-black text-2xl">
              P
            </div>
            <span className="text-3xl font-bold tracking-tight">PayNa</span>
          </Link>
          <div className="h-px bg-border max-w-[120px] mx-auto mb-8" />
        </div>

        {children}

        <div className="text-center text-xs text-textSecondary font-medium">
          © 2026 PayNa Exchange Global. All rights reserved.
        </div>
      </div>
    </div>
  );
}
