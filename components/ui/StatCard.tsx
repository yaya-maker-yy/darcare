"use client";

import { cn } from "@/lib/utils/cn";

interface StatCardProps {
  value: string | number;
  label: string;
  className?: string;
}

export default function StatCard({ value, label, className }: StatCardProps) {
  return (
    <div
      className={cn(
        "flex flex-col items-center justify-center rounded-2xl bg-white border border-slate-100 shadow-sm p-4",
        className,
      )}
    >
      <span className="text-2xl font-bold text-slate-900">{value}</span>
      <span className="text-sm text-slate-500 mt-1">{label}</span>
    </div>
  );
}
