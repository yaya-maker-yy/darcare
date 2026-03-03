"use client";

import { cn } from "@/lib/utils/cn";

interface TimelineStep {
  label: string;
  sublabel?: string;
  isCompleted: boolean;
  isActive: boolean;
  isLive?: boolean;
}

interface TimelineProps {
  steps: TimelineStep[];
}

export default function Timeline({ steps }: TimelineProps) {
  return (
    <div className="flex flex-col gap-0">
      {steps.map((step, index) => {
        const isLast = index === steps.length - 1;

        return (
          <div key={index} className="flex flex-row gap-3">
            {/* Circle + line column */}
            <div className="flex flex-col items-center">
              {/* Circle */}
              <div className="relative flex items-center justify-center">
                <div
                  className={cn(
                    "h-4 w-4 rounded-full border-2 shrink-0",
                    step.isCompleted &&
                      "border-emerald-500 bg-emerald-500",
                    step.isActive &&
                      "border-brand-500 bg-brand-500 animate-pulse",
                    !step.isCompleted &&
                      !step.isActive &&
                      "border-slate-300 bg-white",
                  )}
                />
                {/* Checkmark for completed */}
                {step.isCompleted && (
                  <svg
                    className="absolute h-2.5 w-2.5 text-white"
                    viewBox="0 0 12 12"
                    fill="none"
                  >
                    <path
                      d="M2.5 6L5 8.5L9.5 3.5"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
              </div>

              {/* Connecting line */}
              {!isLast && (
                <div
                  className={cn(
                    "w-0.5 flex-1 min-h-[24px]",
                    step.isCompleted ? "bg-emerald-300" : "bg-slate-200",
                  )}
                />
              )}
            </div>

            {/* Labels column */}
            <div className={cn("pb-4", isLast && "pb-0")}>
              <div className="flex items-center gap-2">
                <p
                  className={cn(
                    "text-sm font-medium",
                    step.isCompleted && "text-emerald-700",
                    step.isActive && "text-brand-700 font-semibold",
                    !step.isCompleted && !step.isActive && "text-slate-400",
                  )}
                >
                  {step.label}
                </p>

                {/* LIVE badge */}
                {step.isLive && (
                  <span className="inline-flex items-center gap-1 rounded-full bg-red-100 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide text-red-600">
                    <span className="h-1.5 w-1.5 rounded-full bg-red-500 animate-pulse" />
                    LIVE
                  </span>
                )}
              </div>

              {step.sublabel && (
                <p className="mt-0.5 text-xs text-slate-400">
                  {step.sublabel}
                </p>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
}
