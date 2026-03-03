"use client";

import { cn } from "@/lib/utils/cn";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { ReactNode } from "react";

interface HeaderProps {
  title: string;
  titleAr?: string;
  showBack?: boolean;
  onBack?: () => void;
  locale?: "en" | "ar";
  rightAction?: ReactNode;
}

export default function Header({
  title,
  titleAr,
  showBack = false,
  onBack,
  locale = "en",
  rightAction,
}: HeaderProps) {
  const isRtl = locale === "ar";
  const displayTitle = isRtl && titleAr ? titleAr : title;
  const BackIcon = isRtl ? ChevronRight : ChevronLeft;

  return (
    <header
      className={cn(
        "sticky top-0 z-10 flex h-14 items-center border-b border-slate-100 bg-white px-4",
      )}
      dir={isRtl ? "rtl" : "ltr"}
    >
      {/* Back button / spacer */}
      <div className="w-10 shrink-0">
        {showBack && (
          <button
            type="button"
            onClick={onBack}
            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 active:bg-slate-200"
            aria-label={isRtl ? "رجوع" : "Go back"}
          >
            <BackIcon className="h-5 w-5" />
          </button>
        )}
      </div>

      {/* Title (centered) */}
      <h1
        className={cn(
          "flex-1 text-center text-base font-semibold text-slate-900 truncate",
          isRtl && "font-arabic",
        )}
      >
        {displayTitle}
      </h1>

      {/* Right action / spacer */}
      <div className="flex w-10 shrink-0 items-center justify-end">
        {rightAction}
      </div>
    </header>
  );
}
