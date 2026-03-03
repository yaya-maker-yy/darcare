"use client";

import { cn } from "@/lib/utils/cn";

interface BarChartProps {
  data: number[];
  labels: string[];
  color?: string;
  className?: string;
}

export default function BarChart({
  data,
  labels,
  color = "#3B82F6",
  className,
}: BarChartProps) {
  const maxValue = Math.max(...data, 1);

  return (
    <div className={cn("flex flex-col gap-2", className)}>
      {/* Bars container */}
      <div className="flex items-end gap-2" style={{ height: 120 }}>
        {data.map((value, index) => {
          const heightPercent = (value / maxValue) * 100;

          return (
            <div
              key={index}
              className="flex flex-1 flex-col items-center justify-end h-full"
            >
              {/* Value label */}
              <span className="mb-1 text-[10px] font-medium text-slate-500">
                {value}
              </span>

              {/* Bar */}
              <div
                className="w-full rounded-t-md transition-all duration-300"
                style={{
                  height: `${heightPercent}%`,
                  backgroundColor: color,
                  minHeight: value > 0 ? 4 : 0,
                }}
              />
            </div>
          );
        })}
      </div>

      {/* Labels row */}
      <div className="flex gap-2">
        {labels.map((label, index) => (
          <div key={index} className="flex-1 text-center">
            <span className="text-[10px] text-slate-400">{label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
