"use client";

import { cn } from "@/lib/utils/cn";
import { RefreshCw } from "lucide-react";
import type { Booking } from "@/lib/mock/bookings";
import { formatEGP } from "@/lib/utils/formatCurrency";
import Avatar from "@/components/ui/Avatar";
import Badge from "@/components/ui/Badge";

type BadgeVariant = "success" | "warning" | "info" | "danger" | "neutral";

const statusVariantMap: Record<Booking["status"], BadgeVariant> = {
  active: "info",
  upcoming: "warning",
  completed: "success",
  cancelled: "danger",
};

const statusLabelEn: Record<Booking["status"], string> = {
  active: "Active",
  upcoming: "Upcoming",
  completed: "Completed",
  cancelled: "Cancelled",
};

const statusLabelAr: Record<Booking["status"], string> = {
  active: "نشط",
  upcoming: "قادم",
  completed: "مكتمل",
  cancelled: "ملغى",
};

interface BookingCardProps {
  booking: Booking;
  locale: "en" | "ar";
  onRebook?: () => void;
}

export default function BookingCard({
  booking,
  locale,
  onRebook,
}: BookingCardProps) {
  const serviceName =
    locale === "ar" ? booking.serviceNameAr : booking.serviceNameEn;
  const providerName =
    locale === "ar" ? booking.providerNameAr : booking.providerNameEn;
  const statusLabel =
    locale === "ar"
      ? statusLabelAr[booking.status]
      : statusLabelEn[booking.status];

  return (
    <div
      className={cn(
        "rounded-xl border border-slate-200 bg-white p-4 transition-shadow hover:shadow-sm",
      )}
    >
      {/* Top row: service + status badge */}
      <div className="flex items-start justify-between gap-2">
        <h3 className="text-sm font-bold text-slate-900">{serviceName}</h3>
        <Badge variant={statusVariantMap[booking.status]}>{statusLabel}</Badge>
      </div>

      {/* Provider row */}
      <div className="mt-3 flex items-center gap-2">
        <Avatar
          initials={booking.providerInitials}
          color={booking.providerColor}
          size="sm"
        />
        <span className="text-xs text-slate-600 truncate">{providerName}</span>
      </div>

      {/* Date + price row */}
      <div className="mt-3 flex items-center justify-between text-xs text-slate-500">
        <span>
          {booking.date} &middot; {booking.time}
        </span>
        <span className="font-semibold text-slate-900">
          {formatEGP(booking.price, locale)}
        </span>
      </div>

      {/* Rebook button (completed only) */}
      {booking.status === "completed" && onRebook && (
        <button
          type="button"
          onClick={onRebook}
          className="mt-3 flex w-full items-center justify-center gap-1.5 rounded-lg border border-brand-200 bg-brand-50 py-2 text-xs font-semibold text-brand-600 transition-colors hover:bg-brand-100 active:bg-brand-200"
        >
          <RefreshCw className="h-3.5 w-3.5" />
          {locale === "ar" ? "إعادة الحجز" : "Rebook"}
        </button>
      )}
    </div>
  );
}
