"use client";

import { useRouter } from "next/navigation";
import { Phone, MessageCircle, Star, Navigation } from "lucide-react";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { useVisitStore } from "@/lib/store/visit";
import { getProviderById } from "@/lib/mock/providers";
import Avatar from "@/components/ui/Avatar";
import Card from "@/components/ui/Card";
import Timeline from "@/components/ui/Timeline";

export default function TrackingPage() {
  const router = useRouter();
  const { t, locale } = useTranslation();
  const { providerEta, providerDistance } = useVisitStore();

  const provider = getProviderById("prov-001")!;
  const providerName = locale === "ar" ? provider.nameAr : provider.nameEn;
  const providerRole = locale === "ar" ? provider.roleAr : provider.roleEn;

  const timelineSteps = [
    {
      label: t("tracking.timeline.confirmed"),
      sublabel: locale === "ar" ? "اليوم ٢:٣٠ م" : "Today 2:30 PM",
      isCompleted: true,
      isActive: false,
    },
    {
      label: t("tracking.timeline.assigned"),
      sublabel: providerName,
      isCompleted: true,
      isActive: false,
    },
    {
      label: t("tracking.timeline.on_way"),
      sublabel: t("tracking.minutes_away", { minutes: providerEta }),
      isCompleted: false,
      isActive: true,
      isLive: true,
    },
    {
      label: t("tracking.timeline.arrived"),
      isCompleted: false,
      isActive: false,
    },
    {
      label: t("tracking.timeline.in_progress"),
      isCompleted: false,
      isActive: false,
    },
    {
      label: t("tracking.timeline.completed"),
      isCompleted: false,
      isActive: false,
    },
  ];

  return (
    <div className="flex flex-col">
      {/* Map area */}
      <div className="relative h-52 bg-gradient-to-b from-blue-50 to-blue-100">
        {/* Provider dot */}
        <div className="absolute top-16 start-[30%] flex flex-col items-center">
          <div className="h-4 w-4 rounded-full border-2 border-white bg-brand-600 shadow-md" />
          <span className="mt-1 rounded-full bg-white px-2 py-0.5 text-[9px] font-semibold text-brand-600 shadow-sm">
            {providerName.split(" ")[0]}
          </span>
        </div>

        {/* Patient dot */}
        <div className="absolute bottom-12 end-[25%] flex flex-col items-center">
          <div className="h-4 w-4 rounded-full border-2 border-white bg-emerald-500 shadow-md" />
          <span className="mt-1 rounded-full bg-white px-2 py-0.5 text-[9px] font-semibold text-emerald-600 shadow-sm">
            {locale === "ar" ? "أنت" : "You"}
          </span>
        </div>

        {/* Dotted path */}
        <svg
          className="absolute inset-0 h-full w-full"
          viewBox="0 0 430 208"
          fill="none"
          preserveAspectRatio="none"
        >
          <path
            d="M130 80 Q 215 60 300 160"
            stroke="#3B82F6"
            strokeWidth="2"
            strokeDasharray="6 4"
            fill="none"
          />
        </svg>

        {/* Back button */}
        <button
          type="button"
          onClick={() => router.back()}
          className="absolute top-3 start-3 flex h-9 w-9 items-center justify-center rounded-full bg-white shadow-md text-slate-600"
          aria-label={t("common.back")}
        >
          <Navigation className="h-4 w-4" />
        </button>
      </div>

      {/* Provider info card */}
      <div className="-mt-6 px-4">
        <Card className="flex items-center gap-3">
          <Avatar
            initials={provider.initials}
            color={provider.avatarColor}
            size="md"
          />
          <div className="flex-1 min-w-0">
            <p className="text-sm font-bold text-slate-900">{providerName}</p>
            <p className="text-xs text-slate-500">{providerRole}</p>
          </div>
          <div className="flex items-center gap-2">
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-colors hover:bg-brand-100"
              aria-label={t("tracking.call")}
            >
              <Phone className="h-4.5 w-4.5" />
            </button>
            <button
              type="button"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-brand-50 text-brand-600 transition-colors hover:bg-brand-100"
              aria-label={t("tracking.chat")}
            >
              <MessageCircle className="h-4.5 w-4.5" />
            </button>
          </div>
        </Card>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-3 gap-3 px-4 py-4">
        <div className="flex flex-col items-center rounded-xl border border-slate-100 bg-white py-3">
          <p className="text-lg font-bold text-brand-600">{providerEta}</p>
          <p className="text-[10px] text-slate-500">
            {locale === "ar" ? "دقيقة" : "min ETA"}
          </p>
        </div>
        <div className="flex flex-col items-center rounded-xl border border-slate-100 bg-white py-3">
          <p className="text-lg font-bold text-brand-600">{providerDistance}</p>
          <p className="text-[10px] text-slate-500">
            {locale === "ar" ? "كم" : "km"}
          </p>
        </div>
        <div className="flex flex-col items-center rounded-xl border border-slate-100 bg-white py-3">
          <div className="flex items-center gap-0.5">
            <Star className="h-4 w-4 fill-amber-400 text-amber-400" />
            <p className="text-lg font-bold text-slate-900">
              {provider.rating}
            </p>
          </div>
          <p className="text-[10px] text-slate-500">
            {locale === "ar" ? "تقييم" : "rating"}
          </p>
        </div>
      </div>

      {/* Timeline */}
      <div className="px-4 pb-8">
        <h3 className="mb-4 text-sm font-bold text-slate-900">
          {locale === "ar" ? "تتبع الزيارة" : "Visit Progress"}
        </h3>
        <Timeline steps={timelineSteps} />
      </div>
    </div>
  );
}
