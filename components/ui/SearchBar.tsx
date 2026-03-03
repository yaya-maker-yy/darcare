"use client";

import { Search } from "lucide-react";
import { cn } from "@/lib/utils/cn";
import type { InputHTMLAttributes } from "react";

interface SearchBarProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "type"> {
  className?: string;
}

export default function SearchBar({
  placeholder = "Search...",
  className,
  ...props
}: SearchBarProps) {
  return (
    <div className={cn("relative w-full", className)}>
      <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
      <input
        type="search"
        placeholder={placeholder}
        className={cn(
          "w-full rounded-xl border border-slate-200 bg-white py-2.5 ps-10 pe-4 text-sm text-slate-900 placeholder:text-slate-400",
          "focus:outline-none focus:ring-2 focus:ring-brand-500 focus:border-brand-500",
        )}
        {...props}
      />
    </div>
  );
}
