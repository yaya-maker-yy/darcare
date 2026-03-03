"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { mockBookings } from "@/lib/mock/bookings";
import Header from "@/components/layout/Header";
import BookingCard from "@/components/ui/BookingCard";
import { cn } from "@/lib/utils/cn";

type TabId = "active" | "upcoming" | "past";

export default function BookingsPage() {
  const { t, locale } = useTranslation();
  const [activeTab, setActiveTab] = useState<TabId>("active");

  const tabs: { id: TabId; label: string }[] = [
    { id: "active", label: t("bookings_page.active") },
    { id: "upcoming", label: t("bookings_page.upcoming") },
    { id: "past", label: t("bookings_page.past") },
  ];

  const filteredBookings = mockBookings.filter((b) => {
    switch (activeTab) {
      case "active":
        return b.status === "active";
      case "upcoming":
        return b.status === "upcoming";
      case "past":
        return b.status === "completed" || b.status === "cancelled";
    }
  });

  return (
    <div className="flex flex-col">
      <Header title="My Bookings" titleAr="حجوزاتي" locale={locale} />

      {/* Tab pills */}
      <div className="flex gap-2 px-4 py-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              "flex-1 rounded-full py-2 text-xs font-semibold transition-colors",
              activeTab === tab.id
                ? "bg-brand-600 text-white"
                : "bg-slate-100 text-slate-600 hover:bg-slate-200"
            )}
          >
            {tab.label}
          </button>
        ))}
      </div>

      {/* Booking list */}
      <div className="flex flex-col gap-3 px-4 py-2">
        {filteredBookings.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-16">
            <div className="flex h-16 w-16 items-center justify-center rounded-full bg-slate-100">
              <svg
                className="h-8 w-8 text-slate-300"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth={1.5}
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
            </div>
            <p className="mt-3 text-sm text-slate-400">
              {t("bookings_page.no_bookings")}
            </p>
          </div>
        ) : (
          filteredBookings.map((booking) => (
            <BookingCard
              key={booking.id}
              booking={booking}
              locale={locale}
              onRebook={
                booking.status === "completed"
                  ? () => {
                      /* TODO: handle rebook */
                    }
                  : undefined
              }
            />
          ))
        )}
      </div>
    </div>
  );
}
