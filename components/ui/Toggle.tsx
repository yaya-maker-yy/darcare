"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils/cn";

interface ToggleProps {
  isOn: boolean;
  onToggle: () => void;
  labelOn?: string;
  labelOff?: string;
  className?: string;
}

export default function Toggle({
  isOn,
  onToggle,
  labelOn,
  labelOff,
  className,
}: ToggleProps) {
  const label = isOn ? labelOn : labelOff;

  return (
    <div className={cn("flex items-center gap-3", className)}>
      <button
        type="button"
        role="switch"
        aria-checked={isOn}
        onClick={onToggle}
        className={cn(
          "relative inline-flex h-7 w-12 shrink-0 cursor-pointer items-center rounded-full transition-colors",
          isOn ? "bg-emerald-500" : "bg-slate-300",
        )}
      >
        <motion.span
          layout
          transition={{ type: "spring", stiffness: 500, damping: 30 }}
          className="block h-5 w-5 rounded-full bg-white shadow-sm"
          style={{ marginLeft: isOn ? "auto" : 4, marginRight: isOn ? 4 : "auto" }}
        />
      </button>
      {label && (
        <span className="text-sm text-slate-600">{label}</span>
      )}
    </div>
  );
}
