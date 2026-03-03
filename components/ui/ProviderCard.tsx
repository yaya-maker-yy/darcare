"use client";

import { cn } from "@/lib/utils/cn";
import { Star } from "lucide-react";
import type { Provider } from "@/lib/mock/providers";
import { formatEGP } from "@/lib/utils/formatCurrency";
import Avatar from "@/components/ui/Avatar";

interface ProviderCardProps {
  provider: Provider;
  locale: "en" | "ar";
  onClick?: () => void;
}

export default function ProviderCard({
  provider,
  locale,
  onClick,
}: ProviderCardProps) {
  const name = locale === "ar" ? provider.nameAr : provider.nameEn;
  const role = locale === "ar" ? provider.roleAr : provider.roleEn;

  return (
    <button
      type="button"
      onClick={onClick}
      className={cn(
        "flex w-full flex-row items-center gap-3 rounded-xl border border-slate-200 bg-white p-4 text-start transition-shadow hover:shadow-md active:scale-[0.98]",
      )}
    >
      {/* Avatar */}
      <Avatar
        initials={provider.initials}
        color={provider.avatarColor}
        size="md"
      />

      {/* Info */}
      <div className="flex-1 min-w-0">
        <p className="text-sm font-bold text-slate-900 truncate">{name}</p>
        <p className="text-xs text-slate-500 truncate">{role}</p>

        <div className="mt-1 flex items-center gap-2">
          {/* Rating */}
          <div className="flex items-center gap-0.5">
            <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" />
            <span className="text-xs font-medium text-slate-700">
              {provider.rating}
            </span>
            <span className="text-xs text-slate-400">
              ({provider.reviewCount})
            </span>
          </div>

          {/* ETA */}
          <span className="text-xs text-slate-400">
            {provider.etaMinutes}{" "}
            {locale === "ar" ? "د" : "min"}
          </span>
        </div>
      </div>

      {/* Price */}
      <div className="shrink-0 text-end">
        <p className="text-sm font-bold text-brand-600">
          {formatEGP(provider.priceFrom, locale)}
        </p>
        <p className="text-[10px] text-slate-400">
          {locale === "ar" ? "يبدأ من" : "from"}
        </p>
      </div>
    </button>
  );
}
