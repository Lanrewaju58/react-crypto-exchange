'use client';
import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Common Badge component for PayNa Exchange.
 */
interface BadgeProps extends React.HTMLAttributes<HTMLDivElement> {
  variant?: 'default' | 'success' | 'warning' | 'error' | 'info' | 'outline' | 'accent';
}

function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  const variants = {
    default: "bg-panel text-textSecondary border-border",
    accent: "bg-accent/10 text-accent border-accent/20",
    success: "bg-buy/10 text-buy border-buy/20",
    warning: "bg-yellow-500/10 text-yellow-500 border-yellow-500/20",
    error: "bg-sell/10 text-sell border-sell/20",
    info: "bg-blue-500/10 text-blue-500 border-blue-500/20",
    outline: "bg-transparent text-textPrimary border-border",
  };

  return (
    <div
      className={cn(
        "inline-flex items-center rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-colors focus:outline-none focus:ring-2 focus:ring-ring focus:ring-offset-2",
        variants[variant],
        className
      )}
      {...props}
    />
  );
}

export { Badge };
