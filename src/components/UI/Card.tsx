'use client';
import * as React from "react";
import { cn } from "@/lib/utils";

/**
 * Common Card component for PayNa Exchange.
 */
interface CardProps extends React.HTMLAttributes<HTMLDivElement> {
  isGlass?: boolean;
  noPadding?: boolean;
}

function Card({ className, isGlass, noPadding, ...props }: CardProps) {
  return (
    <div
      className={cn(
        "bg-panel border border-border rounded-lg overflow-hidden",
        isGlass && "bg-panel/80 backdrop-blur-md",
        !noPadding && "p-6",
        className
      )}
      {...props}
    />
  );
}

function CardHeader({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return (
    <div
      className={cn("flex flex-col space-y-1.5 p-6 border-b border-border mb-4", className)}
      {...props}
    />
  );
}

function CardTitle({ className, ...props }: React.HTMLAttributes<HTMLHeadingElement>) {
  return (
    <h3
      className={cn("text-lg font-bold leading-none tracking-tight", className)}
      {...props}
    />
  );
}

function CardContent({ className, ...props }: React.HTMLAttributes<HTMLDivElement>) {
  return <div className={cn("px-6 pb-6", className)} {...props} />;
}

export { Card, CardHeader, CardTitle, CardContent };
