"use client";

import { cn } from "@/lib/utils/cn";

interface StepIndicatorProps {
  totalSteps: number;
  currentStep: number;
  className?: string;
}

export default function StepIndicator({
  totalSteps,
  currentStep,
  className,
}: StepIndicatorProps) {
  return (
    <div className={cn("flex gap-1.5", className)}>
      {Array.from({ length: totalSteps }, (_, i) => (
        <div
          key={i}
          className={cn(
            "h-1 flex-1 rounded-full transition-colors",
            i < currentStep ? "bg-brand-600" : "bg-slate-200",
          )}
        />
      ))}
    </div>
  );
}
