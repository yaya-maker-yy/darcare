"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "@/lib/i18n/useTranslation";
import Card from "@/components/ui/Card";
import Badge from "@/components/ui/Badge";
import Avatar from "@/components/ui/Avatar";
import {
  MapPin,
  Clock,
  CheckCircle2,
  Navigation,
  Phone,
  MessageCircle,
  ChevronLeft,
  ChevronRight,
  Star,
} from "lucide-react";

export default function JobDetailPage() {
  const { t, locale, isRTL } = useTranslation();
  const router = useRouter();
  const [accepted, setAccepted] = useState(false);
  const BackIcon = isRTL ? ChevronRight : ChevronLeft;

  return (
    <div className="flex flex-col min-h-screen">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-100 bg-white">
        <button
          onClick={() => router.back()}
          className="flex h-8 w-8 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100"
        >
          <BackIcon className="h-5 w-5" />
        </button>
        <h1 className="text-base font-semibold text-slate-900">
          {t("provider_app.service_details")}
        </h1>
      </div>

      {!accepted ? (
        /* ==================== PRE-ACCEPT STATE ==================== */
        <div className="flex-1 flex flex-col">
          {/* Map Placeholder */}
          <div className="relative h-[200px] bg-gradient-to-b from-indigo-50 to-indigo-100 flex items-center justify-center">
            <div className="flex flex-col items-center gap-2 text-indigo-300">
              <MapPin className="h-10 w-10" />
              <span className="text-sm font-medium">
                {locale === "ar" ? "\u062E\u0631\u064A\u0637\u0629 \u0627\u0644\u0645\u0648\u0642\u0639" : "Location Map"}
              </span>
            </div>
          </div>

          <div className="px-4 py-5 space-y-4 flex-1">
            {/* Service Info Card */}
            <Card>
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-lg font-bold text-slate-900">IM Injection</h2>
                <Badge variant="info">Tier 1</Badge>
              </div>
              <div className="flex items-center gap-2 text-sm text-slate-500">
                <Clock className="h-4 w-4" />
                <span>ASAP</span>
              </div>
            </Card>

            {/* Patient Details Card */}
            <Card>
              <h3 className="text-sm font-semibold text-slate-700 mb-3">
                {t("provider_app.patient_info")}
              </h3>
              <div className="space-y-2.5">
                <div className="flex items-center gap-3">
                  <Avatar initials="YE" size="md" color="#6366F1" />
                  <div>
                    <p className="text-sm font-semibold text-slate-900">Yaya E.</p>
                  </div>
                </div>
                <div className="flex items-start gap-2 text-sm text-slate-600">
                  <MapPin className="h-4 w-4 mt-0.5 shrink-0 text-slate-400" />
                  <span>123 Maadi Street, Apt 4B, Maadi</span>
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-600">
                  <Clock className="h-4 w-4 shrink-0 text-slate-400" />
                  <span>30-45 min</span>
                </div>
                <div className="bg-slate-50 rounded-lg px-3 py-2 text-sm text-slate-600">
                  <span className="font-medium text-slate-700">
                    {locale === "ar" ? "\u0645\u0644\u0627\u062D\u0638\u0627\u062A:" : "Notes:"}
                  </span>{" "}
                  {locale === "ar"
                    ? "\u0627\u0644\u062F\u0648\u0631 \u0627\u0644\u062B\u0627\u0644\u062B\u060C \u0627\u0636\u063A\u0637 \u0627\u0644\u062C\u0631\u0633"
                    : "3rd floor, ring doorbell"}
                </div>
              </div>
            </Card>

            {/* Payout */}
            <Card className="text-center">
              <p className="text-sm text-slate-500 mb-1">{t("provider_app.payout")}</p>
              <p className="text-3xl font-bold text-emerald-600">
                {locale === "ar" ? "\u0661\u0667\u0665 \u062C.\u0645" : "EGP 175"}
              </p>
              <p className="text-xs text-slate-400 mt-1">
                {locale === "ar"
                  ? "\u062A\u0645 \u062E\u0635\u0645 \u0639\u0645\u0648\u0644\u0629 \u0663\u0660\u066A"
                  : "30% commission deducted"}
              </p>
            </Card>
          </div>

          {/* Accept / Decline Buttons */}
          <div className="px-4 pb-6 flex gap-2">
            <button
              onClick={() => setAccepted(true)}
              className="flex-[2] rounded-xl bg-emerald-500 hover:bg-emerald-600 active:bg-emerald-700 text-white font-semibold py-3.5 transition-colors"
            >
              {t("provider_app.accept")}
            </button>
            <button
              onClick={() => router.back()}
              className="flex-[1] rounded-xl bg-red-500 hover:bg-red-600 active:bg-red-700 text-white font-semibold py-3.5 transition-colors"
            >
              {t("provider_app.decline")}
            </button>
          </div>
        </div>
      ) : (
        /* ==================== POST-ACCEPT STATE ==================== */
        <div className="flex-1 flex flex-col px-4 py-5 space-y-5">
          {/* Success Header */}
          <div className="text-center py-4">
            <div className="inline-flex items-center justify-center h-16 w-16 rounded-full bg-emerald-100 mb-3">
              <CheckCircle2 className="h-8 w-8 text-emerald-600" />
            </div>
            <h2 className="text-xl font-bold text-slate-900">
              {locale === "ar" ? "\u062A\u0645 \u0642\u0628\u0648\u0644 \u0627\u0644\u0645\u0647\u0645\u0629!" : "Job Accepted!"}
            </h2>
          </div>

          {/* Provider Card */}
          <Card>
            <div className="flex items-center gap-3">
              <Avatar initials="YE" size="md" color="#6366F1" />
              <div className="flex-1">
                <p className="text-sm font-semibold text-slate-900">Yaya E.</p>
                <p className="text-xs text-slate-500">123 Maadi Street, Maadi</p>
              </div>
              <div className="text-end">
                <div className="flex items-center gap-1 text-sm text-slate-700">
                  <Clock className="h-3.5 w-3.5 text-slate-400" />
                  <span className="font-medium">18 min</span>
                </div>
                <div className="flex items-center gap-1 text-xs text-slate-400 mt-0.5">
                  <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                  <span>4.9</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Action Buttons */}
          <div className="grid grid-cols-3 gap-3">
            <button className="flex flex-col items-center gap-2 rounded-xl bg-blue-50 hover:bg-blue-100 py-4 transition-colors">
              <Navigation className="h-5 w-5 text-blue-600" />
              <span className="text-xs font-medium text-blue-700">
                {t("provider_app.navigate")}
              </span>
            </button>
            <button className="flex flex-col items-center gap-2 rounded-xl bg-emerald-50 hover:bg-emerald-100 py-4 transition-colors">
              <Phone className="h-5 w-5 text-emerald-600" />
              <span className="text-xs font-medium text-emerald-700">
                {t("provider_app.call")}
              </span>
            </button>
            <button className="flex flex-col items-center gap-2 rounded-xl bg-indigo-50 hover:bg-indigo-100 py-4 transition-colors">
              <MessageCircle className="h-5 w-5 text-indigo-600" />
              <span className="text-xs font-medium text-indigo-700">
                {t("provider_app.message")}
              </span>
            </button>
          </div>

          {/* I've Arrived Button */}
          <div className="mt-auto pt-4 pb-2">
            <button
              onClick={() => router.push("/provider/visit")}
              className="w-full rounded-xl bg-indigo-600 hover:bg-indigo-700 active:bg-indigo-800 text-white font-semibold py-3.5 transition-colors"
            >
              {t("provider_app.ive_arrived")}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
