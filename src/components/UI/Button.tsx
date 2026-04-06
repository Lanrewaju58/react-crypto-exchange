'use client';
import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Common Button component for PayNa Exchange.
 * Follows the Binance-style data-dense look.
 */
interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'outline' | 'buy' | 'sell' | 'ghost';
  size?: 'sm' | 'md' | 'lg' | 'icon';
  isLoading?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant = 'primary', size = 'md', isLoading, children, ...props }, ref) => {
    const variants = {
      primary: "bg-accent text-black hover:bg-accentHover font-semibold shadow-sm",
      secondary: "bg-panel text-textPrimary hover:bg-panelHover border border-border",
      outline: "bg-transparent border border-border text-textPrimary hover:bg-panel/50",
      buy: "bg-buy text-white hover:opacity-90 font-semibold",
      sell: "bg-sell text-white hover:opacity-90 font-semibold",
      ghost: "bg-transparent text-textSecondary hover:text-textPrimary hover:bg-panel/30",
    };

    const sizes = {
      sm: "px-3 py-1.5 text-xs rounded",
      md: "px-4 py-2 text-sm rounded-md",
      lg: "px-6 py-3 text-base rounded-lg",
      icon: "p-2 rounded-full",
    };

    return (
      <button
        ref={ref}
        className={cn(
          "inline-flex items-center justify-center transition-all focus:outline-none disabled:opacity-50 disabled:pointer-events-none active:scale-[0.98]",
          variants[variant],
          sizes[size],
          className
        )}
        disabled={isLoading}
        {...props}
      >
        {isLoading ? (
          <div className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
        ) : null}
        {children}
      </button>
    );
  }
);
Button.displayName = "Button";

export { Button };
