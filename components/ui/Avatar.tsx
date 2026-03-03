"use client";

import { cn } from "@/lib/utils/cn";

type Size = "sm" | "md" | "lg";

interface AvatarProps {
  initials: string;
  size?: Size;
  color?: string;
  className?: string;
}

const sizeStyles: Record<Size, string> = {
  sm: "h-8 w-8 text-xs",
  md: "h-10 w-10 text-sm",
  lg: "h-14 w-14 text-lg",
};

export default function Avatar({
  initials,
  size = "md",
  color = "#2563EB",
  className,
}: AvatarProps) {
  return (
    <div
      className={cn(
        "inline-flex items-center justify-center rounded-full text-white font-bold shrink-0",
        sizeStyles[size],
        className,
      )}
      style={{ backgroundColor: color }}
    >
      {initials}
    </div>
  );
}
