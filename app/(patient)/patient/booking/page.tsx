"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  MapPin,
  Clock,
  Zap,
  Calendar,
  CreditCard,
  Wallet,
  Banknote,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import { useTranslation } from "@/lib/i18n/useTranslation";
import { useBookingStore } from "@/lib/store/booking";
import { useAuthStore } from "@/lib/store/auth";
import { nursingTiers } from "@/lib/mock/services";
import { providers } from "@/lib/mock/providers";
import StepIndicator from "@/components/ui/StepIndicator";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import { formatEGP } from "@/lib/utils/formatCurrency";

export default function BookingPage() {
  const router = useRouter();
  const { t, locale, isRTL } = useTranslation();
  const { user } = useAuthStore();
  const booking = useBookingStore();

  const [schedDate, setSchedDate] = useState("");
  const [schedTime, setSchedTime] = useState("");

  // Get services for the selected tier/category
  const selectedTier = nursingTiers.find((tier) => tier.tier === booking.tier);
  const services = selectedTier?.services ?? [];

  // Count nearby nurses for ASAP
  const nearbyCount = providers.filter(
    (p) => p.category === "nursing" && p.isAvailable
  ).length;

  const BackIcon = isRTL ? ChevronRight : ChevronLeft;

  const handleBack = () => {
    if (booking.step === 0) {
      router.back();
    } else {
      booking.prevStep();
    }
  };

  const handleConfirm = () => {
    router.push("/patient/matching");
  };

  return (
    <div className="flex flex-col min-h-[calc(100vh-44px)]">
      {/* Header */}
      <div className="sticky top-0 z-10 border-b border-slate-100 bg-white px-4 py-3">
        <div className="flex items-center gap-3 mb-3">
          <button
            type="button"
            onClick={handleBack}
            className="flex h-8 w-8 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100"
            aria-label={t("common.back")}
          >
            <BackIcon className="h-5 w-5" />
          </button>
          <h1 className="flex-1 text-base font-semibold text-slate-900">
            {booking.step === 0
              ? t("booking.select_service")
              : booking.step === 1
                ? t("booking.select_timing")
                : booking.step === 2
                  ? t("booking.confirm_address")
                  : t("booking.review_booking")}
          </h1>
        </div>
        <StepIndicator totalSteps={4} currentStep={booking.step + 1} />
      </div>

      {/* Step Content */}
      <div className="flex-1 px-4 py-4">
        {/* Step 0: Service Selection */}
        {booking.step === 0 && (
          <div className="flex flex-col gap-3">
            {services.map((svc) => {
              const svcName = locale === "ar" ? svc.nameAr : svc.nameEn;
              const dur = locale === "ar" ? svc.durationAr : svc.durationEn;
              const isSelected = booking.selectedService === svc.id;

              return (
                <button
                  key={svc.id}
                  type="button"
                  onClick={() =>
                    booking.setService(svc.id, svc.nameEn, svc.nameAr, svc.price)
                  }
                  className="w-full text-start"
                >
                  <Card active={isSelected}>
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div
                          className={`h-5 w-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                            isSelected
                              ? "border-brand-600 bg-brand-600"
                              : "border-slate-300"
                          }`}
                        >
                          {isSelected && (
                            <div className="h-2 w-2 rounded-full bg-white" />
                          )}
                        </div>
                        <div>
                          <p className="text-sm font-semibold text-slate-900">
                            {svcName}
                          </p>
                          <p className="text-xs text-slate-400">{dur}</p>
                        </div>
                      </div>
                      <p className="text-sm font-bold text-brand-600">
                        {formatEGP(svc.price, locale)}
                      </p>
                    </div>
                  </Card>
                </button>
              );
            })}

            <div className="mt-4">
              <Button
                size="lg"
                onClick={() => booking.nextStep()}
                disabled={!booking.selectedService}
              >
                {t("common.continue")}
              </Button>
            </div>
          </div>
        )}

        {/* Step 1: Timing */}
        {booking.step === 1 && (
          <div className="flex flex-col gap-4">
            {/* ASAP Option */}
            <button
              type="button"
              onClick={() => booking.setTiming("asap")}
              className="w-full text-start"
            >
              <Card active={booking.timing === "asap"}>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-amber-50">
                    <Zap className="h-6 w-6 text-amber-500" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-900">
                      {t("booking.asap")}
                    </p>
                    <p className="text-xs text-slate-500">
                      {t("booking.asap_desc")}
                    </p>
                    <p className="mt-1 text-xs font-semibold text-brand-600">
                      {t("booking.nurses_nearby", { count: nearbyCount })}
                    </p>
                  </div>
                </div>
              </Card>
            </button>

            {/* Schedule Option */}
            <button
              type="button"
              onClick={() => booking.setTiming("scheduled")}
              className="w-full text-start"
            >
              <Card active={booking.timing === "scheduled"}>
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-brand-50">
                    <Calendar className="h-6 w-6 text-brand-500" />
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold text-slate-900">
                      {t("booking.schedule")}
                    </p>
                    <p className="text-xs text-slate-500">
                      {t("booking.schedule_desc")}
                    </p>
                  </div>
                </div>
              </Card>
            </button>

            {/* Date/Time picker for scheduled */}
            {booking.timing === "scheduled" && (
              <div className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-slate-50 p-4">
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">
                    {locale === "ar" ? "التاريخ" : "Date"}
                  </label>
                  <input
                    type="date"
                    value={schedDate}
                    onChange={(e) => {
                      setSchedDate(e.target.value);
                      booking.setSchedule(e.target.value, schedTime);
                    }}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
                  />
                </div>
                <div>
                  <label className="mb-1 block text-xs font-medium text-slate-600">
                    {locale === "ar" ? "الوقت" : "Time"}
                  </label>
                  <input
                    type="time"
                    value={schedTime}
                    onChange={(e) => {
                      setSchedTime(e.target.value);
                      booking.setSchedule(schedDate, e.target.value);
                    }}
                    className="w-full rounded-lg border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200"
                  />
                </div>
              </div>
            )}

            <div className="mt-4">
              <Button
                size="lg"
                onClick={() => booking.nextStep()}
                disabled={!booking.timing}
              >
                {t("common.continue")}
              </Button>
            </div>
          </div>
        )}

        {/* Step 2: Address */}
        {booking.step === 2 && (
          <div className="flex flex-col gap-4">
            {/* Map placeholder */}
            <div className="relative flex h-44 items-center justify-center overflow-hidden rounded-2xl bg-gradient-to-br from-slate-100 to-slate-200">
              <MapPin className="h-10 w-10 text-brand-500" />
              <p className="absolute bottom-3 text-xs text-slate-400">
                {locale === "ar" ? "خريطة تفاعلية" : "Interactive Map"}
              </p>
            </div>

            {/* Address */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                {t("booking.address")}
              </label>
              <div className="flex items-start gap-2 rounded-xl border border-slate-200 bg-white p-3">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-brand-500" />
                <input
                  type="text"
                  value={booking.address}
                  onChange={(e) => booking.setAddress(e.target.value)}
                  className="flex-1 text-sm text-slate-900 bg-transparent focus:outline-none"
                />
              </div>
            </div>

            {/* Notes */}
            <div>
              <label className="mb-1.5 block text-sm font-medium text-slate-700">
                {t("booking.patient_notes")}
              </label>
              <textarea
                value={booking.notes}
                onChange={(e) => booking.setNotes(e.target.value)}
                placeholder={t("booking.notes_placeholder")}
                rows={3}
                className="w-full rounded-xl border border-slate-200 bg-white px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-200 resize-none"
              />
            </div>

            <div className="mt-4">
              <Button size="lg" onClick={() => booking.nextStep()}>
                {t("common.continue")}
              </Button>
            </div>
          </div>
        )}

        {/* Step 3: Review & Pay */}
        {booking.step === 3 && (
          <div className="flex flex-col gap-4">
            {/* Summary card */}
            <Card>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                {locale === "ar" ? "ملخص الحجز" : "Booking Summary"}
              </h3>

              <div className="flex flex-col gap-2.5">
                <div className="flex justify-between">
                  <span className="text-sm text-slate-600">
                    {locale === "ar" ? "الخدمة" : "Service"}
                  </span>
                  <span className="text-sm font-semibold text-slate-900">
                    {locale === "ar" ? booking.serviceNameAr : booking.serviceName}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-slate-600">
                    {locale === "ar" ? "التوقيت" : "Timing"}
                  </span>
                  <span className="text-sm font-semibold text-slate-900">
                    {booking.timing === "asap"
                      ? t("booking.asap")
                      : `${booking.scheduledDate} ${booking.scheduledTime}`}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-slate-600">
                    {t("booking.address")}
                  </span>
                  <span className="text-sm font-semibold text-slate-900 text-end max-w-[200px]">
                    {booking.address}
                  </span>
                </div>
              </div>
            </Card>

            {/* Payment method */}
            <Card>
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-400 mb-3">
                {t("booking.payment_method")}
              </h3>
              <div className="flex flex-col gap-2">
                {(
                  [
                    {
                      id: "cash" as const,
                      label: t("booking.cash"),
                      icon: Banknote,
                    },
                    {
                      id: "card" as const,
                      label: t("booking.card"),
                      icon: CreditCard,
                    },
                    {
                      id: "wallet" as const,
                      label: t("booking.wallet"),
                      icon: Wallet,
                    },
                  ] as const
                ).map((method) => (
                  <button
                    key={method.id}
                    type="button"
                    onClick={() => booking.setPaymentMethod(method.id)}
                    className={`flex items-center gap-3 rounded-xl border p-3 transition-colors ${
                      booking.paymentMethod === method.id
                        ? "border-brand-500 bg-brand-50"
                        : "border-slate-200 bg-white"
                    }`}
                  >
                    <div
                      className={`h-5 w-5 rounded-full border-2 flex items-center justify-center shrink-0 ${
                        booking.paymentMethod === method.id
                          ? "border-brand-600 bg-brand-600"
                          : "border-slate-300"
                      }`}
                    >
                      {booking.paymentMethod === method.id && (
                        <div className="h-2 w-2 rounded-full bg-white" />
                      )}
                    </div>
                    <method.icon className="h-4 w-4 text-slate-500" />
                    <span className="text-sm font-medium text-slate-900">
                      {method.label}
                    </span>
                  </button>
                ))}
              </div>
            </Card>

            {/* Total */}
            <div className="flex items-center justify-between rounded-xl bg-slate-50 px-4 py-3">
              <span className="text-sm font-semibold text-slate-700">
                {t("booking.total")}
              </span>
              <span className="text-lg font-bold text-brand-600">
                {formatEGP(booking.totalPrice, locale)}
              </span>
            </div>

            <Button size="lg" onClick={handleConfirm}>
              {t("booking.confirm_booking")}
            </Button>
          </div>
        )}
      </div>
    </div>
  );
}
