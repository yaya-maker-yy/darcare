"use client";

import { useState } from "react";
import { useTranslation } from "@/lib/i18n/useTranslation";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";

const daysEn = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const daysAr = ["\u0627\u062B\u0646", "\u062B\u0644\u0627", "\u0623\u0631\u0628", "\u062E\u0645\u064A", "\u062C\u0645\u0639", "\u0633\u0628\u062A", "\u0623\u062D\u062F"];
const dateNumbers = ["3", "4", "5", "6", "7", "8", "9"];

const appointments = [
  {
    startTime: "9:00 AM",
    endTime: "9:45 AM",
    service: "IM Injection",
    patient: "Yaya E.",
    type: "on-call" as const,
  },
  {
    startTime: "10:30 AM",
    endTime: "11:15 AM",
    service: "Wound Dressing",
    patient: "Ahmed M.",
    type: "scheduled" as const,
  },
  {
    startTime: "1:00 PM",
    endTime: "1:30 PM",
    service: "Vitals Check",
    patient: "Layla K.",
    type: "on-call" as const,
  },
  {
    startTime: "3:00 PM",
    endTime: "4:00 PM",
    service: "IV Drip",
    patient: "Omar S.",
    type: "scheduled" as const,
  },
  {
    startTime: "5:00 PM",
    endTime: "5:30 PM",
    service: "Blood Draw",
    patient: "Hana R.",
    type: "on-call" as const,
  },
];

export default function SchedulePage() {
  const { t, locale } = useTranslation();
  const [selectedDay, setSelectedDay] = useState(0); // Monday = 0

  const days = locale === "ar" ? daysAr : daysEn;

  return (
    <div className="flex flex-col">
      {/* Header */}
      <div className="px-5 pt-5 pb-3">
        <h1 className="text-lg font-bold text-slate-900">
          {t("nav.schedule")}
        </h1>
        <p className="text-sm text-slate-500">
          {locale === "ar" ? "\u0645\u0627\u0631\u0633 \u0662\u0660\u0662\u0666" : "March 2026"}
        </p>
      </div>

      {/* Day Selector - Horizontal Scroll */}
      <div className="px-4 py-3">
        <div className="flex gap-2 overflow-x-auto hide-scrollbar">
          {days.map((day, idx) => (
            <button
              key={idx}
              onClick={() => setSelectedDay(idx)}
              className={`flex flex-col items-center min-w-[52px] rounded-xl py-2.5 px-3 transition-colors ${
                selectedDay === idx
                  ? "bg-brand-600 text-white"
                  : "bg-white border border-slate-100 text-slate-600 hover:bg-slate-50"
              }`}
            >
              <span className={`text-[10px] font-medium ${
                selectedDay === idx ? "text-white/80" : "text-slate-400"
              }`}>
                {day}
              </span>
              <span className="text-lg font-bold mt-0.5">{dateNumbers[idx]}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Appointments */}
      <div className="px-4 py-2 space-y-2">
        <h2 className="text-sm font-semibold text-slate-700 mb-2">
          {t("provider_app.todays_schedule")}
        </h2>
        {appointments.map((apt, idx) => (
          <Card
            key={idx}
            accentColor={apt.type === "on-call" ? "#3B82F6" : "#10B981"}
            className="py-3"
          >
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3 flex-1 min-w-0">
                {/* Time Range */}
                <div className="shrink-0">
                  <p className="text-xs font-semibold text-slate-900">{apt.startTime}</p>
                  <p className="text-[10px] text-slate-400">{apt.endTime}</p>
                </div>

                {/* Divider */}
                <div className="w-px h-8 bg-slate-200 shrink-0" />

                {/* Service + Patient */}
                <div className="min-w-0 flex-1">
                  <p className="text-sm font-medium text-slate-900 truncate">{apt.service}</p>
                  <p className="text-xs text-slate-500">{apt.patient}</p>
                </div>
              </div>

              {/* Badge */}
              <Badge
                variant={apt.type === "on-call" ? "info" : "success"}
                className="shrink-0"
              >
                {apt.type === "on-call"
                  ? t("provider_app.on_call")
                  : t("provider_app.scheduled")}
              </Badge>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
