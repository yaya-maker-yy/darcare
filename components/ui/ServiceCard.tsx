"use client";

import { cn } from "@/lib/utils/cn";
import {
  Heart,
  Stethoscope,
  Pill,
  Activity,
  Users,
  TestTube,
  type LucideIcon,
} from "lucide-react";

const iconMap: Record<string, LucideIcon> = {
  Heart,
  Stethoscope,
  Pill,
  Activity,
  Users,
  TestTube,
};

interface ServiceCardProps {
  icon: string;
  nameEn: string;
  nameAr: string;
  descEn: string;
  descAr: string;
  color: string;
  isAvailable: boolean;
  onClick?: () => void;
  locale: "en" | "ar";
}

export default function ServiceCard({
  icon,
  nameEn,
  nameAr,
  descEn,
  descAr,
  color,
  isAvailable,
  onClick,
  locale,
}: ServiceCardProps) {
  const IconComponent = iconMap[icon] ?? Heart;
  const name = locale === "ar" ? nameAr : nameEn;
  const desc = locale === "ar" ? descAr : descEn;

  return (
    <button
      type="button"
      onClick={isAvailable ? onClick : undefined}
      className={cn(
        "relative flex flex-col items-start gap-3 rounded-xl border border-slate-200 bg-white p-4 text-start transition-shadow hover:shadow-md",
        !isAvailable && "opacity-50 cursor-not-allowed",
        isAvailable && "cursor-pointer active:scale-[0.98]",
      )}
      disabled={!isAvailable}
    >
      {/* Icon circle */}
      <div
        className="flex h-10 w-10 items-center justify-center rounded-full"
        style={{ backgroundColor: `${color}1A` }}
      >
        <IconComponent className="h-5 w-5" style={{ color }} />
      </div>

      {/* Text */}
      <div>
        <p className="text-sm font-bold text-slate-900">{name}</p>
        <p className="mt-0.5 text-xs text-slate-500">{desc}</p>
      </div>

      {/* Coming Soon badge */}
      {!isAvailable && (
        <span className="absolute top-2 end-2 rounded-full bg-slate-100 px-2 py-0.5 text-[10px] font-semibold text-slate-500">
          {locale === "ar" ? "قريباً" : "Coming Soon"}
        </span>
      )}
    </button>
  );
}
