"use client";

import { useRouter } from "next/navigation";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { useProviderAppStore } from "@/lib/store/provider";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Toggle from "@/components/ui/Toggle";
import StatCard from "@/components/ui/StatCard";
import Avatar from "@/components/ui/Avatar";
import { Star, MapPin, Clock, ChevronRight, ChevronLeft } from "lucide-react";

const schedule = [
  { id: "job-001", time: "9:00 AM", service: "IM Injection", patient: "Yaya E.", type: "on-call" as const },
  { id: "job-002", time: "10:30 AM", service: "Wound Dressing", patient: "Ahmed M.", type: "scheduled" as const },
  { id: "job-003", time: "1:00 PM", service: "Vitals Check", patient: "Layla K.", type: "on-call" as const },
  { id: "job-004", time: "3:00 PM", service: "IV Drip", patient: "Omar S.", type: "scheduled" as const },
  { id: "job-005", time: "5:00 PM", service: "Blood Draw", patient: "Hana R.", type: "on-call" as const },
];

export default function ProviderDashboard() {
  const { t, locale, isRTL } = useTranslation();
  const router = useRouter();
  const { isOnline, toggleOnline } = useProviderAppStore();

  const providerName = locale === "ar" ? "\u0633\u0627\u0631\u0629 \u0623\u062D\u0645\u062F" : "Sarah Ahmed";
  const ChevronIcon = isRTL ? ChevronLeft : ChevronRight;

  return (
    <div className="flex flex-col">
      {/* Indigo Header */}
      <div className="bg-gradient-to-br from-indigo-600 to-indigo-700 px-5 pt-6 pb-8 text-white">
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-indigo-200 text-sm">{t("provider_app.welcome_back")}</p>
            <h1 className="text-xl font-bold mt-0.5">{providerName}</h1>
          </div>
          <Avatar initials="SA" size="lg" color="#818CF8" />
        </div>

        <div className="flex items-center justify-between">
          <Toggle
            isOn={isOnline}
            onToggle={toggleOnline}
            labelOn={t("provider_app.online")}
            labelOff={t("provider_app.offline")}
            className="[&_span]:text-white/90"
          />
          <div className="flex items-center gap-1 text-sm text-indigo-200">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <span>4.9</span>
          </div>
        </div>
      </div>

      {/* Offline Banner */}
      {!isOnline && (
        <div className="bg-slate-500 text-white text-center py-2.5 text-sm font-medium">
          {locale === "ar"
            ? "\u0623\u0646\u062A \u063A\u064A\u0631 \u0645\u062A\u0635\u0644 \u2014 \u0644\u0646 \u062A\u062A\u0644\u0642\u0649 \u0637\u0644\u0628\u0627\u062A \u062C\u062F\u064A\u062F\u0629"
            : "You are offline \u2014 you won\u2019t receive new requests"}
        </div>
      )}

      <div className="px-4 py-5 space-y-5">
        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-3">
          <StatCard value="4" label={t("provider_app.todays_visits")} />
          <StatCard
            value={locale === "ar" ? "\u0664,\u0662\u0662\u0665" : "4,225"}
            label={t("provider_app.weekly_earnings")}
            className="text-lg"
          />
          <StatCard value="4.9" label={t("provider_app.rating")} />
        </div>

        {/* Incoming Request Card */}
        {isOnline && (
          <Card glow className="border-amber-200">
            <div className="flex items-center justify-between mb-3">
              <Badge variant="warning">{t("provider_app.new_request")}</Badge>
              <span className="text-xs text-slate-400">
                {locale === "ar" ? "\u0627\u0644\u0622\u0646" : "Just now"}
              </span>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center justify-between">
                <span className="font-semibold text-slate-900">IM Injection</span>
                <Badge variant="info">Tier 1</Badge>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <span>Yaya E.</span>
                <span>&middot;</span>
                <span className="flex items-center gap-1">
                  <MapPin className="h-3.5 w-3.5" />
                  Maadi
                </span>
                <span>&middot;</span>
                <span className="flex items-center gap-1">
                  <Clock className="h-3.5 w-3.5" />
                  18 min
                </span>
              </div>
            </div>

            <div className="flex gap-2">
              <button
                onClick={() => router.push("/provider/job/job-001")}
                className="flex-[2] rounded-xl bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white font-semibold py-2.5 transition-colors"
              >
                {t("provider_app.accept")}
              </button>
              <button className="flex-[1] rounded-xl bg-red-500 hover:bg-red-600 active:bg-red-700 text-white font-semibold py-2.5 transition-colors">
                {t("provider_app.decline")}
              </button>
            </div>
          </Card>
        )}

        {/* Today's Schedule */}
        <div>
          <h2 className="text-base font-semibold text-slate-900 mb-3">
            {t("provider_app.todays_schedule")}
          </h2>
          <div className="space-y-2">
            {schedule.map((item) => (
              <Card
                key={item.id}
                accentColor={item.type === "on-call" ? "#3B82F6" : "#10B981"}
                className="flex items-center justify-between py-3 cursor-pointer"
                onClick={() => router.push(`/provider/job/${item.id}`)}
              >
                <div className="flex items-center gap-3 flex-1 min-w-0">
                  <span className="text-xs font-medium text-slate-400 w-16 shrink-0">
                    {item.time}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium text-slate-900 truncate">
                      {item.service}
                    </p>
                    <p className="text-xs text-slate-500">{item.patient}</p>
                  </div>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <Badge variant={item.type === "on-call" ? "info" : "success"}>
                    {item.type === "on-call"
                      ? t("provider_app.on_call")
                      : t("provider_app.scheduled")}
                  </Badge>
                  <ChevronIcon className="h-4 w-4 text-slate-300" />
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
