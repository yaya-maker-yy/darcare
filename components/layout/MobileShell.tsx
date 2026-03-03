"use client";

import { cn } from "@/lib/utils/cn";
import type { ReactNode } from "react";

interface MobileShellProps {
  children: ReactNode;
  className?: string;
}

export default function MobileShell({ children, className }: MobileShellProps) {
  return (
    <div
      className={cn(
        "relative mx-auto min-h-screen max-w-[430px] bg-white",
        // Desktop: phone frame styling
        "md:my-8 md:overflow-hidden md:rounded-[40px] md:border md:border-slate-200 md:shadow-2xl md:min-h-[calc(100vh-64px)]",
        className,
      )}
    >
      {/* Status bar */}
      <div className="sticky top-0 z-50 flex items-center justify-between bg-white px-6 py-2">
        {/* Time */}
        <span className="text-xs font-semibold text-slate-900">
          {new Date().toLocaleTimeString("en-US", {
            hour: "numeric",
            minute: "2-digit",
            hour12: true,
          })}
        </span>

        {/* Status icons: signal, wifi, battery */}
        <div className="flex items-center gap-1.5">
          {/* Signal bars */}
          <svg
            className="h-3.5 w-3.5 text-slate-900"
            viewBox="0 0 16 16"
            fill="currentColor"
          >
            <rect x="1" y="11" width="2.5" height="4" rx="0.5" />
            <rect x="5" y="8" width="2.5" height="7" rx="0.5" />
            <rect x="9" y="5" width="2.5" height="10" rx="0.5" />
            <rect x="13" y="1" width="2.5" height="14" rx="0.5" />
          </svg>

          {/* WiFi */}
          <svg
            className="h-3.5 w-3.5 text-slate-900"
            viewBox="0 0 16 16"
            fill="currentColor"
          >
            <path d="M8 12a1.5 1.5 0 110 3 1.5 1.5 0 010-3zm-3.5-2.5a5 5 0 017 0 .75.75 0 01-1.06 1.06 3.5 3.5 0 00-4.88 0A.75.75 0 014.5 9.5zm-2.5-2.5a8 8 0 0112 0 .75.75 0 01-1.12 1A6.5 6.5 0 003.12 8 .75.75 0 012 7z" />
          </svg>

          {/* Battery */}
          <svg
            className="h-3.5 w-5 text-slate-900"
            viewBox="0 0 25 12"
            fill="none"
          >
            <rect
              x="0.5"
              y="0.5"
              width="21"
              height="11"
              rx="2"
              stroke="currentColor"
              strokeWidth="1"
            />
            <rect x="2" y="2" width="16" height="8" rx="1" fill="currentColor" />
            <path
              d="M23 4v4a2 2 0 000-4z"
              fill="currentColor"
              opacity="0.4"
            />
          </svg>
        </div>
      </div>

      {/* Content */}
      {children}
    </div>
  );
}
