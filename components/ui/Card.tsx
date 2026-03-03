"use client";

import { cn } from "@/lib/utils/cn";
import type { ReactNode } from "react";

interface CardProps {
  children: ReactNode;
  accentColor?: string;
  active?: boolean;
  glow?: boolean;
  className?: string;
}

export default function Card({
  children,
  accentColor,
  active = false,
  glow = false,
  className,
}: CardProps) {
  return (
    <div
      className={cn(
        "rounded-2xl bg-white border border-slate-100 shadow-sm p-4",
        active && "border-2 border-brand-600",
        glow && "animate-glow",
        className,
      )}
      style={
        accentColor
          ? { borderLeft: `4px solid ${accentColor}` }
          : undefined
      }
    >
      {children}
    </div>
  );
}
