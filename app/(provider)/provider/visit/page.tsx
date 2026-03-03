"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useTranslation } from "@/lib/i18n/useTranslation";
import Card from "@/components/ui/Card";
import Button from "@/components/ui/Button";
import {
  MapPin,
  CheckCircle2,
  Camera,
  Clock,
  DollarSign,
  User,
  Stethoscope,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

const protocolItems = [
  { en: "Verify prescription / doctor's order", ar: "\u062A\u062D\u0642\u0642 \u0645\u0646 \u0627\u0644\u0648\u0635\u0641\u0629 / \u0623\u0645\u0631 \u0627\u0644\u0637\u0628\u064A\u0628" },
  { en: "Confirm injection site with patient", ar: "\u062A\u0623\u0643\u064A\u062F \u0645\u0648\u0642\u0639 \u0627\u0644\u062D\u0642\u0646 \u0645\u0639 \u0627\u0644\u0645\u0631\u064A\u0636" },
  { en: "Prepare medication and syringe", ar: "\u062A\u062D\u0636\u064A\u0631 \u0627\u0644\u062F\u0648\u0627\u0621 \u0648\u0627\u0644\u062D\u0642\u0646\u0629" },
  { en: "Administer injection", ar: "\u0625\u0639\u0637\u0627\u0621 \u0627\u0644\u062D\u0642\u0646\u0629" },
  { en: "Monitor for 10 minutes post-injection", ar: "\u0645\u0631\u0627\u0642\u0628\u0629 \u0644\u0645\u062F\u0629 \u0661\u0660 \u062F\u0642\u0627\u0626\u0642 \u0628\u0639\u062F \u0627\u0644\u062D\u0642\u0646" },
  { en: "Record vitals", ar: "\u062A\u0633\u062C\u064A\u0644 \u0627\u0644\u0645\u0624\u0634\u0631\u0627\u062A \u0627\u0644\u062D\u064A\u0648\u064A\u0629" },
];

function StepIndicator({ currentStep, totalSteps }: { currentStep: number; totalSteps: number }) {
  return (
    <div className="flex items-center gap-2 px-4 py-3">
      {Array.from({ length: totalSteps }).map((_, i) => (
        <div
          key={i}
          className={`h-1.5 flex-1 rounded-full transition-colors ${
            i <= currentStep ? "bg-indigo-600" : "bg-slate-200"
          }`}
        />
      ))}
    </div>
  );
}

export default function ActiveVisitPage() {
  const { t, locale, isRTL } = useTranslation();
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [checkedItems, setCheckedItems] = useState<boolean[]>(new Array(protocolItems.length).fill(false));
  const [visitNotes, setVisitNotes] = useState("");
  const [completed, setCompleted] = useState(false);
  const BackIcon = isRTL ? ChevronRight : ChevronLeft;

  const allChecked = checkedItems.every(Boolean);

  const toggleCheck = (index: number) => {
    setCheckedItems((prev) => {
      const next = [...prev];
      next[index] = !next[index];
      return next;
    });
  };

  const stepLabels = [
    { en: "Arrived", ar: "\u0627\u0644\u0648\u0635\u0648\u0644" },
    { en: "Verify", ar: "\u0627\u0644\u062A\u062D\u0642\u0642" },
    { en: "Service", ar: "\u0627\u0644\u062E\u062F\u0645\u0629" },
    { en: "Document", ar: "\u0627\u0644\u062A\u0648\u062B\u064A\u0642" },
  ];

  if (completed) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen px-6 bg-white">
        {/* Success Animation */}
        <div className="mb-6">
          <div className="relative">
            <div className="h-24 w-24 rounded-full bg-emerald-100 flex items-center justify-center animate-pulse_ring">
              <CheckCircle2 className="h-12 w-12 text-emerald-600" />
            </div>
          </div>
        </div>

        <h1 className="text-2xl font-bold text-slate-900 mb-2">
          {locale === "ar" ? "\u0627\u0643\u062A\u0645\u0644\u062A \u0627\u0644\u0632\u064A\u0627\u0631\u0629!" : "Visit Complete!"}
        </h1>
        <p className="text-slate-500 text-sm mb-8">
          {locale === "ar"
            ? "\u062A\u0645 \u062A\u0633\u062C\u064A\u0644 \u062C\u0645\u064A\u0639 \u0627\u0644\u062A\u0641\u0627\u0635\u064A\u0644 \u0628\u0646\u062C\u0627\u062D"
            : "All details have been recorded successfully"}
        </p>

        {/* Visit Summary */}
        <Card className="w-full mb-6">
          <h3 className="text-sm font-semibold text-slate-700 mb-3">
            {locale === "ar" ? "\u0645\u0644\u062E\u0635 \u0627\u0644\u0632\u064A\u0627\u0631\u0629" : "Visit Summary"}
          </h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 flex items-center gap-2">
                <Stethoscope className="h-4 w-4" />
                {locale === "ar" ? "\u0627\u0644\u062E\u062F\u0645\u0629" : "Service"}
              </span>
              <span className="font-medium text-slate-900">IM Injection</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 flex items-center gap-2">
                <User className="h-4 w-4" />
                {locale === "ar" ? "\u0627\u0644\u0645\u0631\u064A\u0636" : "Patient"}
              </span>
              <span className="font-medium text-slate-900">Yaya E.</span>
            </div>
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500 flex items-center gap-2">
                <Clock className="h-4 w-4" />
                {locale === "ar" ? "\u0627\u0644\u0645\u062F\u0629" : "Duration"}
              </span>
              <span className="font-medium text-slate-900">35 min</span>
            </div>
            <div className="border-t border-slate-100 pt-3 flex items-center justify-between">
              <span className="text-slate-500 flex items-center gap-2 text-sm">
                <DollarSign className="h-4 w-4" />
                {t("provider_app.payout")}
              </span>
              <span className="text-lg font-bold text-emerald-600">
                {locale === "ar" ? "\u0661\u0667\u0665 \u062C.\u0645" : "EGP 175"}
              </span>
            </div>
          </div>
        </Card>

        <Button
          variant="primary"
          size="lg"
          onClick={() => router.push("/provider")}
          className="bg-indigo-600 hover:bg-indigo-700"
        >
          {t("provider_app.back_to_dashboard")}
        </Button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-white">
      {/* Header */}
      <div className="flex items-center gap-3 px-4 py-3 border-b border-slate-100">
        <button
          onClick={() => {
            if (step > 0) setStep(step - 1);
            else router.back();
          }}
          className="flex h-8 w-8 items-center justify-center rounded-full text-slate-600 hover:bg-slate-100"
        >
          <BackIcon className="h-5 w-5" />
        </button>
        <h1 className="text-base font-semibold text-slate-900">
          {locale === "ar" ? stepLabels[step].ar : stepLabels[step].en}
        </h1>
        <span className="ms-auto text-xs text-slate-400">
          {step + 1}/4
        </span>
      </div>

      {/* Step Indicator */}
      <StepIndicator currentStep={step} totalSteps={4} />

      <div className="flex-1 px-4 py-4 space-y-4">
        {/* ==================== STEP 0: ARRIVED ==================== */}
        {step === 0 && (
          <>
            <Card className="border-indigo-100">
              <div className="flex items-start gap-3">
                <div className="h-10 w-10 rounded-full bg-indigo-100 flex items-center justify-center shrink-0">
                  <MapPin className="h-5 w-5 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-sm font-semibold text-slate-900 mb-1">
                    {locale === "ar" ? "\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0645\u0648\u0642\u0639" : "Confirm Location"}
                  </h3>
                  <p className="text-sm text-slate-600">
                    123 Maadi Street, Apt 4B, Maadi
                  </p>
                  <p className="text-xs text-slate-400 mt-1">
                    {locale === "ar"
                      ? "\u0627\u0644\u062F\u0648\u0631 \u0627\u0644\u062B\u0627\u0644\u062B\u060C \u0627\u0636\u063A\u0637 \u0627\u0644\u062C\u0631\u0633"
                      : "3rd floor, ring doorbell"}
                  </p>
                </div>
              </div>
            </Card>

            <div className="mt-auto pt-8">
              <Button
                size="lg"
                onClick={() => setStep(1)}
                className="bg-indigo-600 hover:bg-indigo-700"
              >
                {locale === "ar" ? "\u062A\u0623\u0643\u064A\u062F \u0627\u0644\u0648\u0635\u0648\u0644" : "Confirm Arrival"}
              </Button>
            </div>
          </>
        )}

        {/* ==================== STEP 1: VERIFY PATIENT ==================== */}
        {step === 1 && (
          <>
            <Card>
              <div className="flex items-center gap-3 mb-4">
                <div className="h-12 w-12 rounded-full bg-indigo-100 flex items-center justify-center">
                  <User className="h-6 w-6 text-indigo-600" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-slate-900">Yaya E.</h3>
                  <p className="text-sm text-slate-500">
                    {locale === "ar" ? "\u0645\u0639\u0644\u0648\u0645\u0627\u062A \u0627\u0644\u0645\u0631\u064A\u0636" : "Patient ID"}
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">
                    {locale === "ar" ? "\u0627\u0644\u062D\u0633\u0627\u0633\u064A\u0629" : "Allergies"}
                  </span>
                  <span className="text-slate-900 font-medium">
                    {locale === "ar" ? "\u0644\u0627 \u064A\u0648\u062C\u062F" : "None reported"}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-slate-500">
                    {locale === "ar" ? "\u0641\u0635\u064A\u0644\u0629 \u0627\u0644\u062F\u0645" : "Blood Type"}
                  </span>
                  <span className="text-slate-900 font-medium">A+</span>
                </div>
                <div className="border-t border-slate-100 pt-3">
                  <p className="text-xs text-slate-400 mb-1">
                    {locale === "ar" ? "\u0645\u0644\u0627\u062D\u0638\u0627\u062A \u062E\u0627\u0635\u0629" : "Special Notes"}
                  </p>
                  <p className="text-sm text-slate-600">
                    {locale === "ar"
                      ? "\u0627\u0644\u0645\u0631\u064A\u0636 \u064A\u0641\u0636\u0644 \u0627\u0644\u0630\u0631\u0627\u0639 \u0627\u0644\u0623\u064A\u0633\u0631 \u0644\u0644\u062D\u0642\u0646"
                      : "Patient prefers left arm for injections"}
                  </p>
                </div>
              </div>
            </Card>

            <div className="mt-auto pt-8">
              <Button
                size="lg"
                onClick={() => setStep(2)}
                className="bg-indigo-600 hover:bg-indigo-700"
              >
                {t("provider_app.verify_patient")}
              </Button>
            </div>
          </>
        )}

        {/* ==================== STEP 2: START SERVICE ==================== */}
        {step === 2 && (
          <>
            <Card>
              <h3 className="text-sm font-semibold text-slate-700 mb-4">
                {locale === "ar" ? "\u0628\u0631\u0648\u062A\u0648\u0643\u0648\u0644 \u0627\u0644\u062E\u062F\u0645\u0629" : "Service Protocol"}
              </h3>
              <div className="space-y-3">
                {protocolItems.map((item, idx) => (
                  <label
                    key={idx}
                    className="flex items-center gap-3 cursor-pointer group"
                  >
                    <div
                      onClick={() => toggleCheck(idx)}
                      className={`h-5 w-5 rounded border-2 flex items-center justify-center shrink-0 transition-colors ${
                        checkedItems[idx]
                          ? "bg-indigo-600 border-indigo-600"
                          : "border-slate-300 group-hover:border-indigo-400"
                      }`}
                    >
                      {checkedItems[idx] && (
                        <svg className="h-3 w-3 text-white" viewBox="0 0 12 12" fill="none">
                          <path
                            d="M2.5 6L5 8.5L9.5 3.5"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          />
                        </svg>
                      )}
                    </div>
                    <span
                      className={`text-sm transition-colors ${
                        checkedItems[idx]
                          ? "text-slate-400 line-through"
                          : "text-slate-700"
                      }`}
                    >
                      {locale === "ar" ? item.ar : item.en}
                    </span>
                  </label>
                ))}
              </div>
            </Card>

            <div className="mt-auto pt-8">
              <Button
                size="lg"
                onClick={() => setStep(3)}
                disabled={!allChecked}
                className="bg-indigo-600 hover:bg-indigo-700 disabled:bg-slate-300"
              >
                {locale === "ar" ? "\u0625\u0643\u0645\u0627\u0644 \u0627\u0644\u062E\u062F\u0645\u0629" : "Complete Service"}
              </Button>
            </div>
          </>
        )}

        {/* ==================== STEP 3: DOCUMENT ==================== */}
        {step === 3 && (
          <>
            <Card>
              <h3 className="text-sm font-semibold text-slate-700 mb-3">
                {t("provider_app.document_visit")}
              </h3>
              <textarea
                value={visitNotes}
                onChange={(e) => setVisitNotes(e.target.value)}
                placeholder={t("provider_app.visit_notes")}
                className="w-full h-32 rounded-lg border border-slate-200 bg-slate-50 px-3 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none"
              />
            </Card>

            <button className="flex items-center justify-center gap-2 w-full rounded-xl border-2 border-dashed border-slate-300 hover:border-indigo-400 py-4 text-sm font-medium text-slate-500 hover:text-indigo-600 transition-colors">
              <Camera className="h-5 w-5" />
              {locale === "ar" ? "\u0631\u0641\u0639 \u0635\u0648\u0631\u0629" : "Upload Photo"}
            </button>

            <div className="mt-auto pt-8">
              <Button
                size="lg"
                onClick={() => setCompleted(true)}
                className="bg-emerald-500 hover:bg-emerald-600"
              >
                {t("provider_app.complete_visit")}
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
